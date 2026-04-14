'use client';

/**
 * AuthContext — client-side auth state.
 *
 * The source of truth is the httpOnly cookie verified by the middleware.
 * This context holds the decoded user info exposed via /api/auth/me so that
 * client components can read the current user without touching cookies directly.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { DEFAULT_REDIRECT_TO_LOGIN } from '@/lib/auth/config';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  /** True while the initial session check is in flight */
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /** Fetch the current session from the server on mount. */
  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/me')
      .then(res => (res.ok ? res.json() : null))
      .then((data: { user: AuthUser } | null) => {
        if (!cancelled) setUser(data?.user ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ error?: string }> => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const data = (await res.json()) as {
          success: boolean;
          message: string;
          redirectTo?: string;
        };

        if (!res.ok || !data.success) {
          return { error: data.message ?? 'Login failed' };
        }

        // Refresh user state from the server
        const meRes = await fetch('/api/auth/me');
        if (meRes.ok) {
          const meData = (await meRes.json()) as { user: AuthUser };
          setUser(meData.user);
        }

        router.push((data.redirectTo ?? '/dashboard') as '/dashboard');
        router.refresh();
        return {};
      } catch {
        return { error: 'Network error. Please try again.' };
      }
    },
    [router]
  );

  const logout = useCallback(async (): Promise<void> => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      router.push(DEFAULT_REDIRECT_TO_LOGIN as '/login');
      router.refresh();
    }
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
