import { NextResponse } from 'next/server';
import type { ApiError, ApiSuccess } from '@/types/equipment';

export function ok<T>(data: T, message?: string, status = 200): NextResponse {
  const body: ApiSuccess<T> = message ? { data, message } : { data };
  return NextResponse.json(body, { status });
}

export function created<T>(data: T, message?: string): NextResponse {
  return ok(data, message, 201);
}

export function noContent(): NextResponse {
  return new NextResponse(null, { status: 204 });
}

export function badRequest(
  error: string,
  details?: Record<string, string[]>
): NextResponse {
  const body: ApiError = details ? { error, details } : { error };
  return NextResponse.json(body, { status: 400 });
}

export function notFound(error = 'Resource not found'): NextResponse {
  const body: ApiError = { error };
  return NextResponse.json(body, { status: 404 });
}

export function conflict(error: string): NextResponse {
  const body: ApiError = { error };
  return NextResponse.json(body, { status: 409 });
}

export function unprocessable(
  error: string,
  details?: Record<string, string[]>
): NextResponse {
  const body: ApiError = details ? { error, details } : { error };
  return NextResponse.json(body, { status: 422 });
}

export function serverError(error = 'Internal server error'): NextResponse {
  const body: ApiError = { error };
  return NextResponse.json(body, { status: 500 });
}
