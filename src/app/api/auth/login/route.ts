import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, verifyPassword } from '@/lib/auth/seed';
import { signToken } from '@/lib/auth/jwt';
import {
  AUTH_COOKIE_NAME,
  AUTH_COOKIE_MAX_AGE,
  DEFAULT_REDIRECT_AFTER_LOGIN,
} from '@/lib/auth/config';

export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface LoginResponseBody {
  success: boolean;
  message: string;
  redirectTo?: string;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: LoginRequestBody;

  try {
    body = (await req.json()) as LoginRequestBody;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request body' } satisfies LoginResponseBody,
      { status: 400 }
    );
  }

  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { success: false, message: 'Email and password are required' } satisfies LoginResponseBody,
      { status: 400 }
    );
  }

  const user = await findUserByEmail(email);

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    // Use a generic message to avoid user enumeration
    return NextResponse.json(
      { success: false, message: 'Invalid email or password' } satisfies LoginResponseBody,
      { status: 401 }
    );
  }

  const token = await signToken({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  const response = NextResponse.json(
    {
      success: true,
      message: 'Logged in successfully',
      redirectTo: DEFAULT_REDIRECT_AFTER_LOGIN,
    } satisfies LoginResponseBody,
    { status: 200 }
  );

  // Set the token as an httpOnly cookie
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: AUTH_COOKIE_MAX_AGE,
    path: '/',
  });

  return response;
}
