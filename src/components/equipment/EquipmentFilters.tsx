'use client';

import type { EquipmentStatus, EquipmentCategory } from '@/types/equipment';
import { CATEGORY_CONFIG } from './EquipmentBadge';

export interface EquipmentFilters {
  search: string;
  status: EquipmentStatus | 'all';
  category: EquipmentCategory | 'all';
}

interface EquipmentFiltersProps {
  filters: EquipmentFilters;
  onChange: (filters: EquipmentFilters) => void;
  totalCount: number;
  filteredCount: number;
}

const STATUS_OPTIONS: { value: EquipmentStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'disponible', label: 'Disponible' },
  { value: 'asignado', label: 'Asignado' },
  { value: 'en_mantenimiento', label: 'Mantenimiento' },
];

export function EquipmentFiltersBar({
  filters,
  onChange,
  totalCount,
  filteredCount,
}: EquipmentFiltersProps) {
  function update(partial: Partial<EquipmentFilters>) {
    onChange({ ...filters, ...partial });
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-0">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Buscar por nombre o nº de serie..."
          value={filters.search}
          onChange={e => update({ search: e.target.value })}
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
        {filters.search && (
          <button
            onClick={() => update({ search: '' })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Limpiar búsqueda"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Status filter */}
      <select
        value={filters.status}
        onChange={e => update({ status: e.target.value as EquipmentStatus | 'all' })}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white"
      >
        {STATUS_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Category filter */}
      <select
        value={filters.category}
        onChange={e => update({ category: e.target.value as EquipmentCategory | 'all' })}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white"
      >
        <option value="all">Todas las categorías</option>
        {(Object.keys(CATEGORY_CONFIG) as EquipmentCategory[]).map(cat => (
          <option key={cat} value={cat}>
            {CATEGORY_CONFIG[cat].icon} {CATEGORY_CONFIG[cat].label}
          </option>
        ))}
      </select>

      {/* Count */}
      <span className="text-sm text-gray-500 whitespace-nowrap flex-shrink-0">
        {filteredCount === totalCount
          ? `${totalCount} equipo${totalCount !== 1 ? 's' : ''}`
          : `${filteredCount} de ${totalCount}`}
      </span>
    </div>
  );
}
