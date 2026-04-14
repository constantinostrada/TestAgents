import type { VacationRequestStatus } from '@prisma/generated';

export type { VacationRequestStatus };

export interface VacationRequestEntity {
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
