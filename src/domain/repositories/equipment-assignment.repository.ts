import type { EquipmentAssignmentEntity } from '../entities/equipment-assignment.entity';

export interface IEquipmentAssignmentRepository {
  findById(id: string): Promise<EquipmentAssignmentEntity | null>;
  findByEmployeeId(employeeId: string): Promise<EquipmentAssignmentEntity[]>;
  findByEquipmentId(equipmentId: string): Promise<EquipmentAssignmentEntity[]>;
  /** Returns only active (not yet returned) assignments */
  findActive(): Promise<EquipmentAssignmentEntity[]>;
  findAll(): Promise<EquipmentAssignmentEntity[]>;
  create(
    data: Omit<EquipmentAssignmentEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EquipmentAssignmentEntity>;
  update(
    id: string,
    data: Partial<
      Omit<
        EquipmentAssignmentEntity,
        'id' | 'employeeId' | 'equipmentId' | 'createdAt' | 'updatedAt'
      >
    >
  ): Promise<EquipmentAssignmentEntity>;
  delete(id: string): Promise<void>;
}
