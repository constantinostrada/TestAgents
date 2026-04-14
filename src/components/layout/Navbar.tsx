'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

export function Navbar() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    await logout();
    // logout() redirects, so no need to reset state
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
      <span className="text-sm font-semibold text-gray-700">
        TestAgents Dashboard
      </span>

      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">
              {user.email}
            </span>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
              {user.role}
            </span>
            <Button
              variant="ghost"
              onClick={handleLogout}
              isLoading={isLoggingOut}
              className="text-xs px-3 py-1.5"
            >
              Sign out
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
