import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, DEFAULT_REDIRECT_TO_LOGIN } from '@/lib/auth/config';

export interface LogoutResponseBody {
  success: boolean;
  message: string;
  redirectTo: string;
}

export async function POST(): Promise<NextResponse> {
  const response = NextResponse.json(
    {
      success: true,
      message: 'Logged out successfully',
      redirectTo: DEFAULT_REDIRECT_TO_LOGIN,
    } satisfies LogoutResponseBody,
    { status: 200 }
  );

  // Clear the auth cookie by setting maxAge to 0
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });

  return response;
}
