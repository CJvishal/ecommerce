import { NextResponse } from "next/server"
import { createProduct } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const product = await request.json()

    if (!product.name || !product.price) {
      return NextResponse.json({ message: "Name and price are required" }, { status: 400 })
    }

    const id = await createProduct(product)

    return NextResponse.json({ id, ...product }, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ message: "An error occurred while creating the product" }, { status: 500 })
  }
}
