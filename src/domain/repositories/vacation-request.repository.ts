import type {
  VacationRequestEntity,
  VacationRequestStatus,
} from '../entities/vacation-request.entity';

export interface IVacationRequestRepository {
  findById(id: string): Promise<VacationRequestEntity | null>;
  findByEmployeeId(employeeId: string): Promise<VacationRequestEntity[]>;
  findByStatus(status: VacationRequestStatus): Promise<VacationRequestEntity[]>;
  findAll(): Promise<VacationRequestEntity[]>;
  create(
    data: Omit<VacationRequestEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<VacationRequestEntity>;
  update(
    id: string,
    data: Partial<
      Omit<VacationRequestEntity, 'id' | 'employeeId' | 'createdAt' | 'updatedAt'>
    >
  ): Promise<VacationRequestEntity>;
  delete(id: string): Promise<void>;
}
