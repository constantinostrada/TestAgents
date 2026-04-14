import type { EquipmentType, EquipmentStatus } from '@prisma/generated';

export type { EquipmentType, EquipmentStatus };

export interface EquipmentEntity {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
