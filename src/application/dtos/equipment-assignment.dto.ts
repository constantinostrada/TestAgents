export interface EquipmentAssignmentDto {
  id: string;
  assignedAt: Date;
  returnedAt: Date | null;
  notes: string | null;
  employeeId: string;
  equipmentId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEquipmentAssignmentDto {
  employeeId: string;
  equipmentId: string;
  assignedAt?: Date;
  notes?: string;
}

export interface UpdateEquipmentAssignmentDto {
  returnedAt?: Date;
  notes?: string;
}
