/**
 * Route configuration for the application
 */

/**
 * Public routes that don't require authentication
 * These routes are accessible without a valid refresh token
 */
export const publicRoutes = [
  "/login",
  "/signup",
  "/onboarding-wizard",
] as const;

/**
 * Check if a pathname is a public route
 * @param pathname - The pathname to check
 * @returns true if the pathname is a public route
 */
export function isPublicRoute(pathname: string): boolean {
  return publicRoutes.some((route) => pathname.startsWith(route));
}

/**
 * Default redirect path for unauthenticated users
 */
export const DEFAULT_LOGIN_REDIRECT = "/login";
