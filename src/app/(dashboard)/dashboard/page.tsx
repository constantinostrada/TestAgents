'use client';

import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back,{' '}
          <span className="font-medium text-gray-700">{user?.email}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Session info card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-2xl">🔐</span>
            <h2 className="font-semibold text-gray-900">Session</h2>
          </div>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Role</dt>
              <dd className="font-medium text-gray-900">{user?.role}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">User ID</dt>
              <dd className="font-mono text-xs text-gray-700 truncate max-w-[120px]">
                {user?.id}
              </dd>
            </div>
          </dl>
        </div>

        {/* Auth method card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <h2 className="font-semibold text-gray-900">Auth method</h2>
          </div>
          <ul className="space-y-1 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span> JWT (HS256)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span> httpOnly cookie
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span> Edge middleware guard
            </li>
          </ul>
        </div>

        {/* Protected route card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <h2 className="font-semibold text-gray-900">Protected</h2>
          </div>
          <p className="text-sm text-gray-600">
            This page is only accessible to authenticated users. Attempting to
            visit <code className="font-mono text-xs bg-gray-100 px-1 rounded">/dashboard</code>{' '}
            without a valid session will redirect to{' '}
            <code className="font-mono text-xs bg-gray-100 px-1 rounded">/login</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
