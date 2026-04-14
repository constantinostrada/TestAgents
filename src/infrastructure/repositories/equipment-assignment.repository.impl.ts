import type { PrismaClient } from '@prisma/generated';
import type { IEquipmentAssignmentRepository } from '@/domain/repositories/equipment-assignment.repository';
import type { EquipmentAssignmentEntity } from '@/domain/entities/equipment-assignment.entity';

export class EquipmentAssignmentRepository
  implements IEquipmentAssignmentRepository
{
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<EquipmentAssignmentEntity | null> {
    return this.db.equipmentAssignment.findUnique({ where: { id } });
  }

  async findByEmployeeId(employeeId: string): Promise<EquipmentAssignmentEntity[]> {
    return this.db.equipmentAssignment.findMany({
      where: { employeeId },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findByEquipmentId(equipmentId: string): Promise<EquipmentAssignmentEntity[]> {
    return this.db.equipmentAssignment.findMany({
      where: { equipmentId },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findActive(): Promise<EquipmentAssignmentEntity[]> {
    return this.db.equipmentAssignment.findMany({
      where: { returnedAt: null },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findAll(): Promise<EquipmentAssignmentEntity[]> {
    return this.db.equipmentAssignment.findMany({
      orderBy: { assignedAt: 'desc' },
    });
  }

  async create(
    data: Omit<EquipmentAssignmentEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EquipmentAssignmentEntity> {
    return this.db.equipmentAssignment.create({
      data: {
        assignedAt: data.assignedAt,
        returnedAt: data.returnedAt,
        notes: data.notes,
        employee: { connect: { id: data.employeeId } },
        equipment: { connect: { id: data.equipmentId } },
      },
    });
  }

  async update(
    id: string,
    data: Partial<
      Omit<
        EquipmentAssignmentEntity,
        'id' | 'employeeId' | 'equipmentId' | 'createdAt' | 'updatedAt'
      >
    >
  ): Promise<EquipmentAssignmentEntity> {
    return this.db.equipmentAssignment.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.equipmentAssignment.delete({ where: { id } });
  }
}
