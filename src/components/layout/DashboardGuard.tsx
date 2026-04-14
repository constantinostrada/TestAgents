'use client';

/**
 * DashboardGuard — client-side auth check.
 *
 * The middleware already handles server-side redirection; this component
 * provides a loading state while the AuthContext resolves the session,
 * preventing a flash of unauthenticated content.
 */

import { useAuth } from '@/context/AuthContext';
import { type ReactNode } from 'react';

interface DashboardGuardProps {
  children: ReactNode;
}

export function DashboardGuard({ children }: DashboardGuardProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  // Middleware should prevent this, but guard defensively on the client too
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
