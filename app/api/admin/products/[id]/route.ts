import { NextResponse } from "next/server"
import { getProductById, updateProduct, deleteProduct } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const product = await getProductById(id)

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error("Error getting product:", error)
    return NextResponse.json({ message: "An error occurred while getting the product" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const updates = await request.json()

    const product = await getProductById(id)
    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    const success = await updateProduct(id, updates)

    if (success) {
      const updatedProduct = await getProductById(id)
      return NextResponse.json(updatedProduct)
    } else {
      return NextResponse.json({ message: "Failed to update product" }, { status: 500 })
    }
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ message: "An error occurred while updating the product" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    const product = await getProductById(id)
    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }

    const success = await deleteProduct(id)

    if (success) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json({ message: "Failed to delete product" }, { status: 500 })
    }
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ message: "An error occurred while deleting the product" }, { status: 500 })
  }
}
