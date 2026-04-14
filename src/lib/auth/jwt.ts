/**
 * JWT utilities using `jose` — fully edge-compatible.
 * Sub-path imports avoid pulling in JWE (encryption) code, which
 * references `CompressionStream`/`DecompressionStream` not available
 * in the Next.js Edge Runtime.
 */

import { SignJWT } from 'jose/jwt/sign';
import { jwtVerify } from 'jose/jwt/verify';
import type { JWTPayload } from 'jose';
import { JWT_ALGORITHM, AUTH_COOKIE_MAX_AGE } from './config';

export interface AuthTokenPayload extends JWTPayload {
  sub: string; // user id
  email: string;
  role: string;
}

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set');
  }
  return new TextEncoder().encode(secret);
}

/**
 * Sign a JWT token for the given user payload.
 */
export async function signToken(
  payload: Omit<AuthTokenPayload, 'iat' | 'exp'>
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: JWT_ALGORITHM })
    .setIssuedAt()
    .setExpirationTime(`${AUTH_COOKIE_MAX_AGE}s`)
    .sign(getSecret());
}

/**
 * Verify and decode a JWT token.
 * Returns null if the token is invalid or expired.
 */
export async function verifyToken(
  token: string
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: [JWT_ALGORITHM],
    });
    return payload as AuthTokenPayload;
  } catch {
    return null;
  }
}
