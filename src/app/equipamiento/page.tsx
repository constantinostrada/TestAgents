'use client';

import { useState, useMemo } from 'react';
import { useEquipment } from '@/hooks/useEquipment';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { AddEquipmentForm } from '@/components/equipment/AddEquipmentForm';
import { AssignModal } from '@/components/equipment/AssignModal';
import { EquipmentFiltersBar, type EquipmentFilters } from '@/components/equipment/EquipmentFilters';
import { EquipmentStats } from '@/components/equipment/EquipmentStats';
import type { Equipment } from '@/types/equipment';

export default function EquipamientoPage() {
  const {
    equipment,
    employees,
    addEquipment,
    assignEquipment,
    unassignEquipment,
    setMaintenanceStatus,
    deleteEquipment,
    getEmployeeById,
  } = useEquipment();

  const [showForm, setShowForm] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [filters, setFilters] = useState<EquipmentFilters>({
    search: '',
    status: 'all',
    category: 'all',
  });

  const filteredEquipment = useMemo(() => {
    const search = filters.search.toLowerCase().trim();
    return equipment.filter(item => {
      if (filters.status !== 'all' && item.status !== filters.status) return false;
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (search) {
        const matchName = item.name.toLowerCase().includes(search);
        const matchSerial = item.serialNumber.toLowerCase().includes(search);
        if (!matchName && !matchSerial) return false;
      }
      return true;
    });
  }, [equipment, filters]);

  function handleAssign(equipmentId: string, employeeId: string) {
    assignEquipment(equipmentId, employeeId);
    setSelectedEquipment(null);
  }

  function handleUnassign(equipmentId: string) {
    unassignEquipment(equipmentId);
    setSelectedEquipment(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Gestión de Equipamiento
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Administra y asigna el equipamiento a los empleados
            </p>
          </div>
          <button
            onClick={() => setShowForm(prev => !prev)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
              showForm
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
            }`}
          >
            {showForm ? (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Cancelar
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Añadir equipo
              </>
            )}
          </button>
        </div>

        {/* Stats */}
        <div className="mb-6">
          <EquipmentStats equipment={equipment} />
        </div>

        {/* Add form */}
        {showForm && (
          <div className="mb-6">
            <AddEquipmentForm
              onAdd={data => {
                addEquipment(data);
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
          <EquipmentFiltersBar
            filters={filters}
            onChange={setFilters}
            totalCount={equipment.length}
            filteredCount={filteredEquipment.length}
          />
        </div>

        {/* Equipment Grid */}
        {filteredEquipment.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-lg font-medium text-gray-700">
              {equipment.length === 0
                ? 'Aún no hay equipamiento registrado'
                : 'Ningún equipo coincide con los filtros'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {equipment.length === 0
                ? 'Pulsa "Añadir equipo" para comenzar'
                : 'Prueba con otros criterios de búsqueda'}
            </p>
            {filters.search || filters.status !== 'all' || filters.category !== 'all' ? (
              <button
                onClick={() => setFilters({ search: '', status: 'all', category: 'all' })}
                className="mt-4 text-sm text-blue-600 hover:underline"
              >
                Limpiar filtros
              </button>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredEquipment.map(item => (
              <EquipmentCard
                key={item.id}
                equipment={item}
                assignedEmployee={getEmployeeById(item.assignedEmployeeId)}
                onAssign={() => setSelectedEquipment(item)}
                onUnassign={() => handleUnassign(item.id)}
                onDelete={() => deleteEquipment(item.id)}
                onToggleMaintenance={() =>
                  setMaintenanceStatus(item.id, item.status !== 'en_mantenimiento')
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Assign Modal */}
      {selectedEquipment && (
        <AssignModal
          equipment={selectedEquipment}
          employees={employees}
          currentEmployee={getEmployeeById(selectedEquipment.assignedEmployeeId)}
          onAssign={employeeId => handleAssign(selectedEquipment.id, employeeId)}
          onUnassign={() => handleUnassign(selectedEquipment.id)}
          onClose={() => setSelectedEquipment(null)}
        />
      )}
    </div>
  );
}
