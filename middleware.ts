// import { NextResponse } from "next/server"
// import type { NextRequest } from "next/server"

// export function middleware(request: NextRequest) {
//   // Check if the request is for the admin dashboard
//   if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
//   // Check if the request is for the admin dashboard
//   if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
//     // Check if the user is authenticated
//     const adminSession = request.cookies.get('admin_session')
    
//     if (!adminSession || adminSession.value !== 'true') {
//       // Redirect to the admin login page
//       return NextResponse.redirect(new URL('/admin', request.url))
//     }
//   }
  
//   return NextResponse.next()
// }

// export const config = {
//   matcher: ['/admin/dashboard/:path*'],
// }


import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Check if the request is for the admin dashboard
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
    // Check if the user is authenticated
    const adminSession = request.cookies.get('admin_session')

    if (!adminSession || adminSession.value !== 'true') {
      // Redirect to the admin login page
      return NextResponse.redirect(new URL('/admin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/dashboard/:path*'],
}

