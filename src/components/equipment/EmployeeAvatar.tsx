import type { Employee } from '@/types/equipment';

const AVATAR_COLORS = [
  'bg-violet-500',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-cyan-500',
  'bg-rose-500',
  'bg-teal-500',
];

function getAvatarColor(id: string): string {
  const index =
    id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

interface EmployeeAvatarProps {
  employee: Employee;
  size?: 'sm' | 'md';
  showName?: boolean;
}

export function EmployeeAvatar({
  employee,
  size = 'md',
  showName = false,
}: EmployeeAvatarProps) {
  const colorClass = getAvatarColor(employee.id);
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';

  return (
    <div className="flex items-center gap-2">
      <div
        className={`${sizeClass} ${colorClass} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}
        title={employee.name}
      >
        {employee.avatarInitials}
      </div>
      {showName && (
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {employee.name}
          </p>
          <p className="text-xs text-gray-500 truncate">{employee.department}</p>
        </div>
      )}
    </div>
  );
}
