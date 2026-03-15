import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPublicRoute, DEFAULT_LOGIN_REDIRECT } from "./config/routes";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const refreshToken = req.cookies.get("refreshToken")?.value;
  const userId = req.cookies.get("userId")?.value;

  // Allow public routes and API routes
  if (isPublicRoute(pathname) || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  // If no refresh token, redirect to login
  // The axios interceptor will handle access token refresh when API calls are made
  if (!refreshToken || !userId) {
    const loginUrl = new URL(DEFAULT_LOGIN_REDIRECT, req.url);
    // Preserve the original URL to redirect back after login
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // User has refresh token → allow access
  // Access token will be refreshed automatically by axios interceptor when needed
  return NextResponse.next();
}

// Protect all routes except public ones
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
