'use client';

import type { Equipment, Employee } from '@/types/equipment';
import { StatusBadge, CategoryBadge } from './EquipmentBadge';
import { EmployeeAvatar } from './EmployeeAvatar';

interface EquipmentCardProps {
  equipment: Equipment;
  assignedEmployee: Employee | undefined;
  onAssign: () => void;
  onUnassign: () => void;
  onDelete: () => void;
  onToggleMaintenance: () => void;
}

export function EquipmentCard({
  equipment,
  assignedEmployee,
  onAssign,
  onUnassign,
  onDelete,
  onToggleMaintenance,
}: EquipmentCardProps) {
  const isInMaintenance = equipment.status === 'en_mantenimiento';

  const formattedDate = new Date(equipment.purchaseDate + 'T00:00:00').toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 flex flex-col ${
        isInMaintenance ? 'border-amber-200 bg-amber-50/30' : 'border-gray-200'
      }`}
    >
      {/* Card Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate" title={equipment.name}>
              {equipment.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <CategoryBadge category={equipment.category} />
            </div>
          </div>
          <StatusBadge status={equipment.status} />
        </div>

        {/* Serial number */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
          </svg>
          <span className="font-mono">{equipment.serialNumber}</span>
        </div>

        {/* Purchase date */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formattedDate}</span>
        </div>

        {/* Notes */}
        {equipment.notes && (
          <p className="mt-2 text-xs text-gray-500 line-clamp-2 italic">
            &ldquo;{equipment.notes}&rdquo;
          </p>
        )}
      </div>

      {/* Assigned employee */}
      <div className="px-5 pb-3 flex-1">
        {assignedEmployee ? (
          <div className="flex items-center justify-between p-2.5 bg-blue-50 rounded-lg border border-blue-100">
            <EmployeeAvatar employee={assignedEmployee} showName />
            <button
              onClick={onUnassign}
              className="ml-2 flex-shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Desasignar empleado"
              aria-label={`Desasignar ${assignedEmployee.name}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-gray-400 text-xs">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Sin asignar</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-5 pb-5 pt-2 border-t border-gray-100 flex items-center gap-2">
        {!isInMaintenance && (
          <button
            onClick={onAssign}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {assignedEmployee ? 'Reasignar' : 'Asignar'}
          </button>
        )}
        <button
          onClick={onToggleMaintenance}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
            isInMaintenance
              ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
              : 'text-amber-600 bg-amber-50 hover:bg-amber-100'
          }`}
          title={isInMaintenance ? 'Marcar como disponible' : 'Enviar a mantenimiento'}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {isInMaintenance ? 'Activar' : 'Mant.'}
        </button>
        <button
          onClick={onDelete}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="Eliminar equipo"
          aria-label={`Eliminar ${equipment.name}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
