import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle className="h-16 w-16 text-green-500" />
      </div>
      <h1 className="text-3xl font-bold mb-4">Order Successful!</h1>
      <p className="text-lg mb-8 max-w-md mx-auto">
        Thank you for your purchase. Your order has been received and is being processed.
      </p>
      <Link href="/">
        <Button>Continue Shopping</Button>
      </Link>
    </div>
  )
}
