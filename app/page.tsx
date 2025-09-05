import Link from "next/link"
import Image from "next/image"
import { getProducts } from "@/lib/db"

export default async function Home() {
  const products = await getProducts()

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Clothing Store</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link key={product.id} href={`/product/${product.id}`} className="group">
            <div className="border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="relative h-64 w-full bg-gray-100">
                <Image
                  src={product.image || "/placeholder.svg?height=400&width=300"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">{product.name}</h2>
                <p className="text-gray-600 mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
