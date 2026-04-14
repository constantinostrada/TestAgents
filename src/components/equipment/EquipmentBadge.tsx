import type { EquipmentStatus, EquipmentCategory } from '@/types/equipment';

const STATUS_CONFIG: Record<
  EquipmentStatus,
  { label: string; className: string; dot: string }
> = {
  disponible: {
    label: 'Disponible',
    className: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    dot: 'bg-emerald-500',
  },
  asignado: {
    label: 'Asignado',
    className: 'bg-blue-100 text-blue-700 border border-blue-200',
    dot: 'bg-blue-500',
  },
  en_mantenimiento: {
    label: 'Mantenimiento',
    className: 'bg-amber-100 text-amber-700 border border-amber-200',
    dot: 'bg-amber-500',
  },
};

export const CATEGORY_CONFIG: Record<
  EquipmentCategory,
  { label: string; icon: string }
> = {
  laptop: { label: 'Laptop', icon: '💻' },
  monitor: { label: 'Monitor', icon: '🖥️' },
  teclado: { label: 'Teclado', icon: '⌨️' },
  raton: { label: 'Ratón', icon: '🖱️' },
  telefono: { label: 'Teléfono', icon: '📱' },
  tablet: { label: 'Tablet', icon: '📟' },
  otro: { label: 'Otro', icon: '📦' },
};

interface StatusBadgeProps {
  status: EquipmentStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

interface CategoryBadgeProps {
  category: EquipmentCategory;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = CATEGORY_CONFIG[category];
  return (
    <span className="inline-flex items-center gap-1 text-sm text-gray-600">
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
}
