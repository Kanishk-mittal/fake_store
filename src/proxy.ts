import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Decodes the base64url-encoded JSON Web Token payload.
 * Compatible with Edge Runtime.
 */
function parseJwt(token: string) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const tokenCookie = request.cookies.get("token");
  const token = tokenCookie?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname === "/" || pathname === "/register";
  const isProtectedRoute = 
    pathname.startsWith("/dashboard") || 
    pathname.startsWith("/about") || 
    pathname.startsWith("/cart") ||
    pathname.startsWith("/product");

  let isValid = false;
  if (token) {
    const payload = parseJwt(token);
    if (payload) {
      if (payload.exp) {
        isValid = payload.exp * 1000 > Date.now();
      } else {
        isValid = true; // Fallback if no exp claim exists
      }
    }
  }

  // Redirect guests trying to access protected routes to /
  if (isProtectedRoute && !isValid) {
    const loginUrl = new URL("/", request.url);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.set("token", "", { maxAge: 0 }); // Clear the cookie
    return response;
  }

  // Redirect logged-in users trying to access login/register to /dashboard
  if (isAuthRoute && isValid) {
    const dashboardUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/register", "/dashboard/:path*", "/about/:path*", "/cart/:path*", "/product/:path*"],
};
