import type { PrismaClient } from '@prisma/generated';
import type { IEmployeeRepository } from '@/domain/repositories/employee.repository';
import type { EmployeeEntity } from '@/domain/entities/employee.entity';

export class EmployeeRepository implements IEmployeeRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<EmployeeEntity | null> {
    return this.db.employee.findUnique({ where: { id } });
  }

  async findByUserId(userId: string): Promise<EmployeeEntity | null> {
    return this.db.employee.findUnique({ where: { userId } });
  }

  async findAll(): Promise<EmployeeEntity[]> {
    return this.db.employee.findMany({ orderBy: { lastName: 'asc' } });
  }

  async findByDepartment(department: string): Promise<EmployeeEntity[]> {
    return this.db.employee.findMany({
      where: { department },
      orderBy: { lastName: 'asc' },
    });
  }

  async create(
    data: Omit<EmployeeEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EmployeeEntity> {
    return this.db.employee.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        position: data.position,
        department: data.department,
        hireDate: data.hireDate,
        user: { connect: { id: data.userId } },
      },
    });
  }

  async update(
    id: string,
    data: Partial<Omit<EmployeeEntity, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>
  ): Promise<EmployeeEntity> {
    return this.db.employee.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.employee.delete({ where: { id } });
  }
}
