'use client';

import { useEffect, useRef } from 'react';
import type { Equipment, Employee } from '@/types/equipment';
import { EmployeeAvatar } from './EmployeeAvatar';
import { CategoryBadge, StatusBadge } from './EquipmentBadge';

interface AssignModalProps {
  equipment: Equipment;
  employees: Employee[];
  currentEmployee: Employee | undefined;
  onAssign: (employeeId: string) => void;
  onUnassign: () => void;
  onClose: () => void;
}

export function AssignModal({
  equipment,
  employees,
  currentEmployee,
  onAssign,
  onUnassign,
  onClose,
}: AssignModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  const availableEmployees = employees.filter(
    e => e.id !== equipment.assignedEmployeeId
  );

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-gray-100">
          <div>
            <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
              Asignar equipamiento
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Selecciona a quién asignar este equipo
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 ml-4 flex-shrink-0"
            aria-label="Cerrar"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Equipment info */}
        <div className="px-6 py-4 bg-gray-50 mx-6 mt-4 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-xl shadow-sm">
              {equipment.category === 'laptop' ? '💻' :
               equipment.category === 'monitor' ? '🖥️' :
               equipment.category === 'teclado' ? '⌨️' :
               equipment.category === 'raton' ? '🖱️' :
               equipment.category === 'telefono' ? '📱' :
               equipment.category === 'tablet' ? '📟' : '📦'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{equipment.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <CategoryBadge category={equipment.category} />
                <span className="text-gray-300">·</span>
                <span className="text-xs text-gray-500">{equipment.serialNumber}</span>
              </div>
            </div>
            <StatusBadge status={equipment.status} />
          </div>
        </div>

        {/* Current assignment */}
        {currentEmployee && (
          <div className="px-6 pt-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              Asignado actualmente
            </p>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
              <EmployeeAvatar employee={currentEmployee} showName />
              <button
                onClick={onUnassign}
                className="ml-3 flex-shrink-0 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
              >
                Desasignar
              </button>
            </div>
          </div>
        )}

        {/* Employee list */}
        <div className="px-6 pt-4 pb-6">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
            {currentEmployee ? 'Reasignar a' : 'Asignar a'}
          </p>
          {availableEmployees.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No hay más empleados disponibles.
            </p>
          ) : (
            <ul className="space-y-1 max-h-56 overflow-y-auto">
              {availableEmployees.map(employee => (
                <li key={employee.id}>
                  <button
                    onClick={() => onAssign(employee.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all text-left group"
                  >
                    <EmployeeAvatar employee={employee} showName />
                    <svg
                      className="w-4 h-4 text-gray-300 group-hover:text-blue-500 ml-auto flex-shrink-0 transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
