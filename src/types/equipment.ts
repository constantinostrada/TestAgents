export type EquipmentStatus = 'disponible' | 'asignado' | 'en_mantenimiento';

export type EquipmentCategory =
  | 'laptop'
  | 'monitor'
  | 'teclado'
  | 'raton'
  | 'telefono'
  | 'tablet'
  | 'otro';

export interface Employee {
  id: string;
  name: string;
  department: string;
  avatarInitials: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  serialNumber: string;
  status: EquipmentStatus;
  assignedEmployeeId: string | null;
  purchaseDate: string;
  notes: string;
}

export interface EquipmentFormData {
  name: string;
  category: EquipmentCategory;
  serialNumber: string;
  purchaseDate: string;
  notes: string;
}
