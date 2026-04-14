'use client';

import { useState, useCallback } from 'react';
import { INITIAL_EMPLOYEES, INITIAL_EQUIPMENT } from '@/data/equipment';
import type {
  Equipment,
  Employee,
  EquipmentFormData,
  EquipmentStatus,
} from '@/types/equipment';

let equipmentIdCounter = INITIAL_EQUIPMENT.length + 1;

export function useEquipment() {
  const [equipment, setEquipment] = useState<Equipment[]>(INITIAL_EQUIPMENT);
  const [employees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  const addEquipment = useCallback((formData: EquipmentFormData) => {
    const newItem: Equipment = {
      id: `eq-${equipmentIdCounter++}`,
      ...formData,
      status: 'disponible',
      assignedEmployeeId: null,
    };
    setEquipment(prev => [newItem, ...prev]);
  }, []);

  const assignEquipment = useCallback(
    (equipmentId: string, employeeId: string) => {
      setEquipment(prev =>
        prev.map(item =>
          item.id === equipmentId
            ? { ...item, assignedEmployeeId: employeeId, status: 'asignado' as EquipmentStatus }
            : item
        )
      );
    },
    []
  );

  const unassignEquipment = useCallback((equipmentId: string) => {
    setEquipment(prev =>
      prev.map(item =>
        item.id === equipmentId
          ? { ...item, assignedEmployeeId: null, status: 'disponible' as EquipmentStatus }
          : item
      )
    );
  }, []);

  const setMaintenanceStatus = useCallback(
    (equipmentId: string, inMaintenance: boolean) => {
      setEquipment(prev =>
        prev.map(item =>
          item.id === equipmentId
            ? {
                ...item,
                status: (inMaintenance ? 'en_mantenimiento' : 'disponible') as EquipmentStatus,
                assignedEmployeeId: inMaintenance ? null : item.assignedEmployeeId,
              }
            : item
        )
      );
    },
    []
  );

  const deleteEquipment = useCallback((equipmentId: string) => {
    setEquipment(prev => prev.filter(item => item.id !== equipmentId));
  }, []);

  const getEmployeeById = useCallback(
    (id: string | null): Employee | undefined => {
      if (!id) return undefined;
      return employees.find(e => e.id === id);
    },
    [employees]
  );

  return {
    equipment,
    employees,
    addEquipment,
    assignEquipment,
    unassignEquipment,
    setMaintenanceStatus,
    deleteEquipment,
    getEmployeeById,
  };
}
