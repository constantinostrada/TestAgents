'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Route } from 'next';
import { useAuth } from '@/context/AuthContext';

interface NavItem {
  label: string;
  href: Route;
  icon: string;
  roles?: Array<'ADMIN' | 'MANAGER' | 'EMPLOYEE'>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard' as Route, icon: '🏠' },
  {
    label: 'Employees',
    href: '/dashboard/employees' as Route,
    icon: '👥',
    roles: ['ADMIN', 'MANAGER'],
  },
  { label: 'Vacations', href: '/dashboard/vacations' as Route, icon: '🏖️' },
  {
    label: 'Equipment',
    href: '/dashboard/equipment' as Route,
    icon: '💻',
    roles: ['ADMIN', 'MANAGER'],
  },
  { label: 'Profile', href: '/dashboard/profile' as Route, icon: '👤' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  );

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2.5 border-b border-gray-200 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
          T
        </div>
        <span className="text-lg font-bold text-gray-900">TestAgents</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
        <ul className="flex flex-col gap-1">
          {visibleItems.map((item) => {
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                  ].join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User info at bottom */}
      {user && (
        <div className="border-t border-gray-200 px-4 py-3">
          <p className="truncate text-sm font-medium text-gray-900">{user.name}</p>
          <p className="truncate text-xs text-gray-500">{user.email}</p>
          <span className="mt-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {user.role}
          </span>
        </div>
      )}
    </aside>
  );
}
