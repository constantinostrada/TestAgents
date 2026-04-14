import type {
  EquipmentEntity,
  EquipmentStatus,
  EquipmentType,
} from '../entities/equipment.entity';

export interface IEquipmentRepository {
  findById(id: string): Promise<EquipmentEntity | null>;
  findBySerialNumber(serialNumber: string): Promise<EquipmentEntity | null>;
  findByStatus(status: EquipmentStatus): Promise<EquipmentEntity[]>;
  findByType(type: EquipmentType): Promise<EquipmentEntity[]>;
  findAll(): Promise<EquipmentEntity[]>;
  create(
    data: Omit<EquipmentEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EquipmentEntity>;
  update(
    id: string,
    data: Partial<Omit<EquipmentEntity, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<EquipmentEntity>;
  delete(id: string): Promise<void>;
}
