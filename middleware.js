import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // This function only runs if the user is authenticated
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        const { pathname } = req.nextUrl;
        
        // Always allow access to login page and auth API routes
        if (pathname === "/admin/login" || pathname.startsWith("/api/auth/")) {
          return true;
        }
        
        // For all other /admin routes, require authentication
        if (pathname.startsWith("/admin")) {
          return !!token;
        }
        
        // Allow all other routes
        return true;
      },
    },
    pages: {
      signIn: "/admin/login",
    },
  }
);

// Configure which routes to run middleware on
export const config = {
  matcher: [
    // Match all admin routes
    "/admin/:path*",
    // Match auth API routes
    "/api/auth/:path*",
  ],
};
