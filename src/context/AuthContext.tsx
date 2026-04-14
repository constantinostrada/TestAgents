'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_KEY = 'auth_user';

// ---------------------------------------------------------------------------
// Demo credentials — replace with a real API call when the backend is ready
// ---------------------------------------------------------------------------
const DEMO_USERS: Array<AuthUser & { password: string }> = [
  {
    id: '1',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'ADMIN',
    name: 'Admin User',
  },
  {
    id: '2',
    email: 'manager@example.com',
    password: 'manager123',
    role: 'MANAGER',
    name: 'Manager User',
  },
  {
    id: '3',
    email: 'employee@example.com',
    password: 'employee123',
    role: 'EMPLOYEE',
    name: 'Employee User',
  },
];

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthError';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate session from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        setUser(JSON.parse(stored) as AuthUser);
      }
    } catch {
      // Ignore parse errors — treat as no session
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 600));

    const match = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!match) {
      throw new AuthError('Invalid email or password.');
    }

    const { password: _pwd, ...authUser } = match;
    void _pwd;

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(authUser));
    setUser(authUser);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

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
