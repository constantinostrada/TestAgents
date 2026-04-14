import type { UserRole } from '@prisma/generated';

export type { UserRole };

export interface UserEntity {
  id: string;
  email: string;
  /** Hashed password — never expose in responses */
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}
