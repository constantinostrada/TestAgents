/**
 * In-memory store for equipment and assignment data.
 * Simulates a database layer — suitable for development / testing.
 * Replace with a real DB adapter (e.g. Prisma) without changing the
 * API route handlers.
 */

import type {
  Equipment,
  EquipmentAssignment,
  EquipmentStatus,
} from '@/types/equipment';

function generateId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function now(): string {
  return new Date().toISOString();
}

// ---------------------------------------------------------------------------
// Seed data
// ---------------------------------------------------------------------------

const equipmentStore: Map<string, Equipment> = new Map([
  [
    'eq_001',
    {
      id: 'eq_001',
      name: 'MacBook Pro 14"',
      serialNumber: 'SN-MBP-001',
      type: 'LAPTOP',
      status: 'AVAILABLE',
      purchaseDate: '2023-01-15',
      createdAt: '2023-01-15T09:00:00.000Z',
      updatedAt: '2023-01-15T09:00:00.000Z',
    },
  ],
  [
    'eq_002',
    {
      id: 'eq_002',
      name: 'Dell UltraSharp 27"',
      serialNumber: 'SN-MON-001',
      type: 'MONITOR',
      status: 'AVAILABLE',
      purchaseDate: '2023-02-10',
      createdAt: '2023-02-10T09:00:00.000Z',
      updatedAt: '2023-02-10T09:00:00.000Z',
    },
  ],
  [
    'eq_003',
    {
      id: 'eq_003',
      name: 'Logitech MX Keys',
      serialNumber: 'SN-KB-001',
      type: 'KEYBOARD',
      status: 'ASSIGNED',
      purchaseDate: '2023-03-05',
      createdAt: '2023-03-05T09:00:00.000Z',
      updatedAt: '2023-06-01T10:00:00.000Z',
    },
  ],
]);

const assignmentStore: Map<string, EquipmentAssignment> = new Map([
  [
    'as_001',
    {
      id: 'as_001',
      equipmentId: 'eq_003',
      employeeId: 'emp_001',
      assignedAt: '2023-06-01T10:00:00.000Z',
      returnedAt: null,
      notes: 'Primary keyboard for remote work',
      createdAt: '2023-06-01T10:00:00.000Z',
      updatedAt: '2023-06-01T10:00:00.000Z',
    },
  ],
]);

// ---------------------------------------------------------------------------
// Equipment operations
// ---------------------------------------------------------------------------

export function getAllEquipment(): Equipment[] {
  return Array.from(equipmentStore.values());
}

export function getEquipmentById(id: string): Equipment | null {
  return equipmentStore.get(id) ?? null;
}

export function getEquipmentBySerial(serialNumber: string): Equipment | null {
  return (
    Array.from(equipmentStore.values()).find(
      (item) => item.serialNumber === serialNumber
    ) ?? null
  );
}

export function createEquipment(
  data: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>
): Equipment {
  const id = generateId();
  const timestamp = now();
  const equipment: Equipment = {
    ...data,
    id,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  equipmentStore.set(id, equipment);
  return equipment;
}

export function updateEquipment(
  id: string,
  data: Partial<Omit<Equipment, 'id' | 'createdAt'>>
): Equipment | null {
  const existing = equipmentStore.get(id);
  if (!existing) return null;
  const updated: Equipment = { ...existing, ...data, updatedAt: now() };
  equipmentStore.set(id, updated);
  return updated;
}

export function deleteEquipment(id: string): boolean {
  return equipmentStore.delete(id);
}

export function setEquipmentStatus(
  id: string,
  status: EquipmentStatus
): Equipment | null {
  return updateEquipment(id, { status });
}

// ---------------------------------------------------------------------------
// Assignment operations
// ---------------------------------------------------------------------------

export function getAllAssignments(): EquipmentAssignment[] {
  return Array.from(assignmentStore.values());
}

export function getAssignmentById(id: string): EquipmentAssignment | null {
  return assignmentStore.get(id) ?? null;
}

export function getActiveAssignmentForEquipment(
  equipmentId: string
): EquipmentAssignment | null {
  return (
    Array.from(assignmentStore.values()).find(
      (a) => a.equipmentId === equipmentId && !a.returnedAt
    ) ?? null
  );
}

export function getAssignmentsByEmployee(
  employeeId: string
): EquipmentAssignment[] {
  return Array.from(assignmentStore.values()).filter(
    (a) => a.employeeId === employeeId
  );
}

export function getAssignmentsByEquipment(
  equipmentId: string
): EquipmentAssignment[] {
  return Array.from(assignmentStore.values()).filter(
    (a) => a.equipmentId === equipmentId
  );
}

export function createAssignment(
  data: Omit<EquipmentAssignment, 'id' | 'createdAt' | 'updatedAt'>
): EquipmentAssignment {
  const id = generateId();
  const timestamp = now();
  const assignment: EquipmentAssignment = {
    ...data,
    id,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  assignmentStore.set(id, assignment);
  return assignment;
}

export function closeAssignment(
  id: string,
  returnedAt: string,
  notes?: string | null
): EquipmentAssignment | null {
  const existing = assignmentStore.get(id);
  if (!existing) return null;
  const updated: EquipmentAssignment = {
    ...existing,
    returnedAt,
    notes: notes !== undefined ? notes : existing.notes,
    updatedAt: now(),
  };
  assignmentStore.set(id, updated);
  return updated;
}
