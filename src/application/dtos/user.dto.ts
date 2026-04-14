import type { UserRole } from '@/domain/entities/user.entity';

/** Shape returned to API consumers — password is excluded */
export interface UserDto {
  id: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  email: string;
  /** Plain-text password — must be hashed before persisting */
  password: string;
  role?: UserRole;
}

export interface UpdateUserDto {
  email?: string;
  password?: string;
  role?: UserRole;
}
