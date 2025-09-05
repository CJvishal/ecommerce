import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getProducts } from "@/lib/db"
import { Button } from "@/components/ui/button"
import AdminProductList from "@/components/admin-product-list"

export default async function AdminDashboardPage() {
  // Check if admin is logged in
  const adminSession = cookies().get("admin_session")
  if (!adminSession || adminSession.value !== "true") {
    redirect("/admin")
  }

  const products = await getProducts()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-4">
          <Link href="/admin/dashboard/products/new">
            <Button>Add New Product</Button>
          </Link>
          <Link href="/api/admin/logout">
            <Button variant="outline">Logout</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Products</h2>
          <AdminProductList products={products} />
        </div>
      </div>
    </div>
  )
}
