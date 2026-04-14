import type { EquipmentType, EquipmentStatus } from '@/domain/entities/equipment.entity';

export interface EquipmentDto {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEquipmentDto {
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: Date;
}

export interface UpdateEquipmentDto {
  name?: string;
  serialNumber?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: Date;
}
