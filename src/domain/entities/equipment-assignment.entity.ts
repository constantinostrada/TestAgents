export interface EquipmentAssignmentEntity {
  id: string;
  assignedAt: Date;
  returnedAt: Date | null;
  notes: string | null;
  employeeId: string;
  equipmentId: string;
  createdAt: Date;
  updatedAt: Date;
}
