'use client';

import { useAuth } from '@/context/AuthContext';

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: string;
  color: string;
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <span
          aria-hidden="true"
          className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${color}`}
        >
          {icon}
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome banner */}
      <div className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white shadow-md">
        <h1 className="text-xl font-bold">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="mt-0.5 text-sm text-blue-100">
          Here&apos;s what&apos;s happening in your workspace today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Employees" value="24" icon="👥" color="bg-blue-50" />
        <StatCard label="Pending Requests" value="5" icon="⏳" color="bg-yellow-50" />
        <StatCard label="Equipment Items" value="48" icon="💻" color="bg-green-50" />
        <StatCard label="Open Vacations" value="3" icon="🏖️" color="bg-purple-50" />
      </div>

      {/* Recent activity placeholder */}
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h2 className="mb-4 text-base font-semibold text-gray-900">
          Recent Activity
        </h2>
        <ul className="flex flex-col gap-3">
          {[
            { text: 'New vacation request from Jane Smith', time: '2 min ago', dot: 'bg-yellow-400' },
            { text: 'Equipment laptop assigned to John Doe', time: '1 hr ago', dot: 'bg-green-400' },
            { text: 'Vacation approved for Maria García', time: '3 hr ago', dot: 'bg-blue-400' },
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${item.dot}`}
              />
              <div className="flex flex-1 items-center justify-between gap-4">
                <p className="text-sm text-gray-700">{item.text}</p>
                <span className="flex-shrink-0 text-xs text-gray-400">
                  {item.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
