import type { EmployeeEntity } from '../entities/employee.entity';

export interface IEmployeeRepository {
  findById(id: string): Promise<EmployeeEntity | null>;
  findByUserId(userId: string): Promise<EmployeeEntity | null>;
  findAll(): Promise<EmployeeEntity[]>;
  findByDepartment(department: string): Promise<EmployeeEntity[]>;
  create(
    data: Omit<EmployeeEntity, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<EmployeeEntity>;
  update(
    id: string,
    data: Partial<Omit<EmployeeEntity, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>
  ): Promise<EmployeeEntity>;
  delete(id: string): Promise<void>;
}
