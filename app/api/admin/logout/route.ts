import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export function GET() {
  cookies().delete("admin_session")
  return NextResponse.redirect(new URL("/admin", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"))
}
