import type { PrismaClient } from '@prisma/generated';
import type { IUserRepository } from '@/domain/repositories/user.repository';
import type { UserEntity } from '@/domain/entities/user.entity';

export class UserRepository implements IUserRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<UserEntity | null> {
    return this.db.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.db.user.findUnique({ where: { email } });
  }

  async findAll(): Promise<UserEntity[]> {
    return this.db.user.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(
    data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<UserEntity> {
    return this.db.user.create({ data });
  }

  async update(
    id: string,
    data: Partial<Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<UserEntity> {
    return this.db.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.user.delete({ where: { id } });
  }
}
