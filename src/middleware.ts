/**
 * Next.js Edge Middleware — Route Protection
 *
 * Runs on every request that matches the `config.matcher`.
 * - Unauthenticated users hitting protected routes → redirect to /login
 * - Authenticated users hitting auth-only routes (e.g. /login) → redirect to /dashboard
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';
import {
  AUTH_COOKIE_NAME,
  PROTECTED_ROUTES,
  AUTH_ROUTES,
  DEFAULT_REDIRECT_AFTER_LOGIN,
  DEFAULT_REDIRECT_TO_LOGIN,
} from '@/lib/auth/config';

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some(
    route => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    route => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export async function middleware(req: NextRequest): Promise<NextResponse> {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;

  const user = token ? await verifyToken(token) : null;

  // Authenticated user trying to access login → redirect to dashboard
  if (user && isAuthRoute(pathname)) {
    return NextResponse.redirect(
      new URL(DEFAULT_REDIRECT_AFTER_LOGIN, req.url)
    );
  }

  // Unauthenticated user trying to access a protected route → redirect to login
  if (!user && isProtectedRoute(pathname)) {
    const loginUrl = new URL(DEFAULT_REDIRECT_TO_LOGIN, req.url);
    // Preserve the original destination so we can redirect back after login
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  /*
   * Match all routes EXCEPT:
   * - _next/static  (static assets)
   * - _next/image   (image optimisation)
   * - favicon.ico
   * - api routes (handled by their own auth logic)
   */
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
};
