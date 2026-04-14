export interface EmployeeDto {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: Date;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: Date;
  userId: string;
}

export interface UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  position?: string;
  department?: string;
  hireDate?: Date;
}
