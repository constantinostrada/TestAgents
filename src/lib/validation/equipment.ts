import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  AssignEquipmentDto,
  UnassignEquipmentDto,
  EquipmentType,
  EquipmentStatus,
} from '@/types/equipment';

export type ValidationResult =
  | { ok: true }
  | { ok: false; details: Record<string, string[]> };

const EQUIPMENT_TYPES: EquipmentType[] = [
  'LAPTOP',
  'DESKTOP',
  'MONITOR',
  'KEYBOARD',
  'MOUSE',
  'HEADSET',
  'PHONE',
  'TABLET',
  'OTHER',
];

const EQUIPMENT_STATUSES: EquipmentStatus[] = [
  'AVAILABLE',
  'ASSIGNED',
  'MAINTENANCE',
  'RETIRED',
];

function isValidDate(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const d = new Date(value);
  return !isNaN(d.getTime());
}

// ---------------------------------------------------------------------------

export function validateCreateEquipment(
  body: unknown
): ValidationResult & { dto?: CreateEquipmentDto } {
  const errors: Record<string, string[]> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: ['Request body must be a JSON object'] } };
  }

  const raw = body as Record<string, unknown>;

  // name
  if (!raw.name || typeof raw.name !== 'string' || !raw.name.trim()) {
    errors.name = ['name is required and must be a non-empty string'];
  }

  // serialNumber
  if (
    !raw.serialNumber ||
    typeof raw.serialNumber !== 'string' ||
    !raw.serialNumber.trim()
  ) {
    errors.serialNumber = [
      'serialNumber is required and must be a non-empty string',
    ];
  }

  // type
  if (!raw.type || !EQUIPMENT_TYPES.includes(raw.type as EquipmentType)) {
    errors.type = [
      `type is required and must be one of: ${EQUIPMENT_TYPES.join(', ')}`,
    ];
  }

  // status (optional, defaults to AVAILABLE)
  if (
    raw.status !== undefined &&
    !EQUIPMENT_STATUSES.includes(raw.status as EquipmentStatus)
  ) {
    errors.status = [
      `status must be one of: ${EQUIPMENT_STATUSES.join(', ')}`,
    ];
  }

  // purchaseDate (optional, nullable)
  if (
    raw.purchaseDate !== undefined &&
    raw.purchaseDate !== null &&
    !isValidDate(raw.purchaseDate)
  ) {
    errors.purchaseDate = ['purchaseDate must be a valid ISO date string'];
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, details: errors };
  }

  return {
    ok: true,
    dto: {
      name: (raw.name as string).trim(),
      serialNumber: (raw.serialNumber as string).trim(),
      type: raw.type as EquipmentType,
      status: (raw.status as EquipmentStatus) ?? 'AVAILABLE',
      purchaseDate:
        raw.purchaseDate !== undefined
          ? (raw.purchaseDate as string | null)
          : null,
    },
  };
}

export function validateUpdateEquipment(
  body: unknown
): ValidationResult & { dto?: UpdateEquipmentDto } {
  const errors: Record<string, string[]> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: ['Request body must be a JSON object'] } };
  }

  const raw = body as Record<string, unknown>;

  if (Object.keys(raw).length === 0) {
    return {
      ok: false,
      details: { body: ['At least one field must be provided for update'] },
    };
  }

  if (
    raw.name !== undefined &&
    (typeof raw.name !== 'string' || !raw.name.trim())
  ) {
    errors.name = ['name must be a non-empty string'];
  }

  if (
    raw.serialNumber !== undefined &&
    (typeof raw.serialNumber !== 'string' || !raw.serialNumber.trim())
  ) {
    errors.serialNumber = ['serialNumber must be a non-empty string'];
  }

  if (
    raw.type !== undefined &&
    !EQUIPMENT_TYPES.includes(raw.type as EquipmentType)
  ) {
    errors.type = [`type must be one of: ${EQUIPMENT_TYPES.join(', ')}`];
  }

  if (
    raw.status !== undefined &&
    !EQUIPMENT_STATUSES.includes(raw.status as EquipmentStatus)
  ) {
    errors.status = [
      `status must be one of: ${EQUIPMENT_STATUSES.join(', ')}`,
    ];
  }

  if (
    raw.purchaseDate !== undefined &&
    raw.purchaseDate !== null &&
    !isValidDate(raw.purchaseDate)
  ) {
    errors.purchaseDate = ['purchaseDate must be a valid ISO date string'];
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, details: errors };
  }

  const dto: UpdateEquipmentDto = {};
  if (raw.name !== undefined) dto.name = (raw.name as string).trim();
  if (raw.serialNumber !== undefined)
    dto.serialNumber = (raw.serialNumber as string).trim();
  if (raw.type !== undefined) dto.type = raw.type as EquipmentType;
  if (raw.status !== undefined) dto.status = raw.status as EquipmentStatus;
  if (raw.purchaseDate !== undefined)
    dto.purchaseDate = raw.purchaseDate as string | null;

  return { ok: true, dto };
}

export function validateAssignEquipment(
  body: unknown
): ValidationResult & { dto?: AssignEquipmentDto } {
  const errors: Record<string, string[]> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: ['Request body must be a JSON object'] } };
  }

  const raw = body as Record<string, unknown>;

  if (
    !raw.employeeId ||
    typeof raw.employeeId !== 'string' ||
    !raw.employeeId.trim()
  ) {
    errors.employeeId = ['employeeId is required and must be a non-empty string'];
  }

  if (
    raw.notes !== undefined &&
    raw.notes !== null &&
    typeof raw.notes !== 'string'
  ) {
    errors.notes = ['notes must be a string or null'];
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, details: errors };
  }

  return {
    ok: true,
    dto: {
      employeeId: (raw.employeeId as string).trim(),
      notes: typeof raw.notes === 'string' ? raw.notes.trim() : null,
    },
  };
}

export function validateUnassignEquipment(
  body: unknown
): ValidationResult & { dto?: UnassignEquipmentDto } {
  if (body && typeof body === 'object') {
    const raw = body as Record<string, unknown>;
    if (
      raw.notes !== undefined &&
      raw.notes !== null &&
      typeof raw.notes !== 'string'
    ) {
      return {
        ok: false,
        details: { notes: ['notes must be a string or null'] },
      };
    }
    return {
      ok: true,
      dto: {
        notes: typeof raw.notes === 'string' ? raw.notes.trim() : null,
      },
    };
  }

  // body is optional for unassign
  return { ok: true, dto: { notes: null } };
}
