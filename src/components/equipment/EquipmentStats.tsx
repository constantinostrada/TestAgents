import type { Equipment } from '@/types/equipment';

interface EquipmentStatsProps {
  equipment: Equipment[];
}

export function EquipmentStats({ equipment }: EquipmentStatsProps) {
  const total = equipment.length;
  const available = equipment.filter(e => e.status === 'disponible').length;
  const assigned = equipment.filter(e => e.status === 'asignado').length;
  const maintenance = equipment.filter(e => e.status === 'en_mantenimiento').length;

  const stats = [
    {
      label: 'Total equipos',
      value: total,
      icon: '📦',
      className: 'bg-gray-50 border-gray-200',
      valueClass: 'text-gray-900',
    },
    {
      label: 'Disponibles',
      value: available,
      icon: '✅',
      className: 'bg-emerald-50 border-emerald-200',
      valueClass: 'text-emerald-700',
    },
    {
      label: 'Asignados',
      value: assigned,
      icon: '👤',
      className: 'bg-blue-50 border-blue-200',
      valueClass: 'text-blue-700',
    },
    {
      label: 'Mantenimiento',
      value: maintenance,
      icon: '🔧',
      className: 'bg-amber-50 border-amber-200',
      valueClass: 'text-amber-700',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map(stat => (
        <div
          key={stat.label}
          className={`rounded-xl border p-4 ${stat.className}`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">{stat.label}</span>
            <span className="text-lg">{stat.icon}</span>
          </div>
          <p className={`text-2xl font-bold ${stat.valueClass}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
