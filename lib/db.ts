import Database from "better-sqlite3"
import type { Product } from "./types"
import path from "path"
import fs from "fs"

// Ensure the data directory exists
const dataDir = path.join(process.cwd(), "data")
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const dbPath = path.join(dataDir, "store.db")
const db = new Database(dbPath)

// Initialize the database with tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );
`)

// Check if admin exists, if not create a default one
const adminCount = db.prepare("SELECT COUNT(*) as count FROM admins").get() as { count: number }
if (adminCount.count === 0) {
  // Default admin: username: admin, password: admin123
  db.prepare("INSERT INTO admins (username, password) VALUES (?, ?)").run("admin", "admin123")
}

// Check if there are any products, if not add some sample ones
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number }
if (productCount.count === 0) {
  const sampleProducts = [
    {
      name: "Classic T-Shirt",
      description: "A comfortable and versatile t-shirt made from 100% cotton.",
      price: 19.99,
      image: "/placeholder.svg?height=400&width=300",
    },
    {
      name: "Slim Fit Jeans",
      description: "Modern slim fit jeans with a touch of stretch for comfort.",
      price: 49.99,
      image: "/placeholder.svg?height=400&width=300",
    },
    {
      name: "Casual Hoodie",
      description: "A warm and cozy hoodie perfect for casual wear.",
      price: 39.99,
      image: "/placeholder.svg?height=400&width=300",
    },
    {
      name: "Summer Shorts",
      description: "Lightweight shorts ideal for warm weather.",
      price: 29.99,
      image: "/placeholder.svg?height=400&width=300",
    },
  ]

  const insertProduct = db.prepare("INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)")
  for (const product of sampleProducts) {
    insertProduct.run(product.name, product.description, product.price, product.image)
  }
}

// Product functions
export async function getProducts(): Promise<Product[]> {
  return db.prepare("SELECT * FROM products ORDER BY id DESC").all() as Product[]
}

export async function getProductById(id: number): Promise<Product | undefined> {
  return db.prepare("SELECT * FROM products WHERE id = ?").get(id) as Product | undefined
}

export async function createProduct(product: Omit<Product, "id" | "createdAt">): Promise<number> {
  const result = db
    .prepare("INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)")
    .run(product.name, product.description, product.price, product.image)

  return result.lastInsertRowid as number
}

export async function updateProduct(id: number, product: Partial<Omit<Product, "id" | "createdAt">>): Promise<boolean> {
  const fields = Object.keys(product)
    .map((key) => `${key} = ?`)
    .join(", ")
  const values = Object.values(product)

  if (fields.length === 0) return false

  const result = db.prepare(`UPDATE products SET ${fields} WHERE id = ?`).run(...values, id)

  return result.changes > 0
}

export async function deleteProduct(id: number): Promise<boolean> {
  const result = db.prepare("DELETE FROM products WHERE id = ?").run(id)
  return result.changes > 0
}

// Admin authentication
export async function verifyAdmin(username: string, password: string): Promise<boolean> {
  const admin = db.prepare("SELECT * FROM admins WHERE username = ? AND password = ?").get(username, password)
  return !!admin
}
