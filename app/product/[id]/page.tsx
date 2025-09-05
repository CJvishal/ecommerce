import Image from "next/image"
import { notFound } from "next/navigation"
import { getProductById } from "@/lib/db"
import AddToCartButton from "@/components/add-to-cart-button"

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(Number.parseInt(params.id))

  if (!product) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative h-96 md:h-[500px] bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg?height=500&width=500"}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-semibold mt-2">${product.price.toFixed(2)}</p>
          <div className="mt-4 prose">
            <p>{product.description}</p>
          </div>
          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}
