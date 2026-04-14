import type { PrismaClient } from '@prisma/generated';
import type { IVacationRequestRepository } from '@/domain/repositories/vacation-request.repository';
import type {
  VacationRequestEntity,
  VacationRequestStatus,
} from '@/domain/entities/vacation-request.entity';

export class VacationRequestRepository implements IVacationRequestRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<VacationRequestEntity | null> {
    return this.db.vacationRequest.findUnique({ where: { id } });
  }

  async findByEmployeeId(employeeId: string): Promise<VacationRequestEntity[]> {
    return this.db.vacationRequest.findMany({
      where: { employeeId },
      orderBy: { startDate: 'desc' },
    });
  }

  async findByStatus(status: VacationRequestStatus): Promise<VacationRequestEntity[]> {
    return this.db.vacationRequest.findMany({
      where: { status },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAll(): Promise<VacationRequestEntity[]> {
    return this.db.vacationRequest.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(
    data: Omit<VacationRequestEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<VacationRequestEntity> {
    return this.db.vacationRequest.create({
      data: {
        startDate: data.startDate,
        endDate: data.endDate,
        reason: data.reason,
        status: data.status,
        reviewedAt: data.reviewedAt,
        employee: { connect: { id: data.employeeId } },
      },
    });
  }

  async update(
    id: string,
    data: Partial<
      Omit<VacationRequestEntity, 'id' | 'employeeId' | 'createdAt' | 'updatedAt'>
    >
  ): Promise<VacationRequestEntity> {
    return this.db.vacationRequest.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.vacationRequest.delete({ where: { id } });
  }
}
