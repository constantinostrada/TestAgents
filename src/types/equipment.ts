export type EquipmentType =
  | 'LAPTOP'
  | 'DESKTOP'
  | 'MONITOR'
  | 'KEYBOARD'
  | 'MOUSE'
  | 'HEADSET'
  | 'PHONE'
  | 'TABLET'
  | 'OTHER';

export type EquipmentStatus =
  | 'AVAILABLE'
  | 'ASSIGNED'
  | 'MAINTENANCE'
  | 'RETIRED';

export interface Equipment {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentAssignment {
  id: string;
  equipmentId: string;
  employeeId: string;
  assignedAt: string;
  returnedAt: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentWithAssignment extends Equipment {
  currentAssignment: EquipmentAssignment | null;
}

export interface AssignmentWithDetails extends EquipmentAssignment {
  equipment: Pick<Equipment, 'id' | 'name' | 'serialNumber' | 'type'>;
}

// ---- DTOs ----

export interface CreateEquipmentDto {
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: string | null;
}

export interface UpdateEquipmentDto {
  name?: string;
  serialNumber?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: string | null;
}

export interface AssignEquipmentDto {
  employeeId: string;
  notes?: string | null;
}

export interface UnassignEquipmentDto {
  notes?: string | null;
}

// ---- API response wrappers ----

export interface ApiSuccess<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  error: string;
  details?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
