import type { VacationRequestStatus } from '@/domain/entities/vacation-request.entity';

export interface VacationRequestDto {
  id: string;
  startDate: Date;
  endDate: Date;
  reason: string | null;
  status: VacationRequestStatus;
  reviewedAt: Date | null;
  employeeId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateVacationRequestDto {
  startDate: Date;
  endDate: Date;
  reason?: string;
  employeeId: string;
}

export interface UpdateVacationRequestDto {
  startDate?: Date;
  endDate?: Date;
  reason?: string;
  status?: VacationRequestStatus;
  reviewedAt?: Date;
}
