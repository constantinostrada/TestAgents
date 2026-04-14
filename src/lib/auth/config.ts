/**
 * Auth configuration constants.
 * Keep all auth-related constants in one place.
 */

export const AUTH_COOKIE_NAME = 'auth_token';
export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours in seconds
export const JWT_ALGORITHM = 'HS256' as const;

/** Routes that require authentication */
export const PROTECTED_ROUTES = ['/dashboard'];

/** Routes accessible only when NOT authenticated */
export const AUTH_ROUTES = ['/login'];

/** Default redirect after successful login */
export const DEFAULT_REDIRECT_AFTER_LOGIN = '/dashboard';

/** Default redirect when not authenticated */
export const DEFAULT_REDIRECT_TO_LOGIN = '/login';
