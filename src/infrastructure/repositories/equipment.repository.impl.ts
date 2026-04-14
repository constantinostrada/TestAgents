import type { PrismaClient } from '@prisma/generated';
import type { IEquipmentRepository } from '@/domain/repositories/equipment.repository';
import type {
  EquipmentEntity,
  EquipmentStatus,
  EquipmentType,
} from '@/domain/entities/equipment.entity';

export class EquipmentRepository implements IEquipmentRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<EquipmentEntity | null> {
    return this.db.equipment.findUnique({ where: { id } });
  }

  async findBySerialNumber(serialNumber: string): Promise<EquipmentEntity | null> {
    return this.db.equipment.findUnique({ where: { serialNumber } });
  }

  async findByStatus(status: EquipmentStatus): Promise<EquipmentEntity[]> {
    return this.db.equipment.findMany({
      where: { status },
      orderBy: { name: 'asc' },
    });
  }

  async findByType(type: EquipmentType): Promise<EquipmentEntity[]> {
    return this.db.equipment.findMany({
      where: { type },
      orderBy: { name: 'asc' },
    });
  }

  async findAll(): Promise<EquipmentEntity[]> {
    return this.db.equipment.findMany({ orderBy: { name: 'asc' } });
  }

  async create(
    data: Omit<EquipmentEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EquipmentEntity> {
    return this.db.equipment.create({ data });
  }

  async update(
    id: string,
    data: Partial<Omit<EquipmentEntity, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<EquipmentEntity> {
    return this.db.equipment.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.equipment.delete({ where: { id } });
  }
}
