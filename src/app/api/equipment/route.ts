/**
 * GET  /api/equipment  — List all equipment (with optional filters & pagination)
 * POST /api/equipment  — Create a new equipment item
 */

import { NextRequest } from 'next/server';
import {
  getAllEquipment,
  createEquipment,
  getEquipmentBySerial,
  getActiveAssignmentForEquipment,
} from '@/lib/store/equipmentStore';
import { validateCreateEquipment } from '@/lib/validation/equipment';
import {
  ok,
  created,
  badRequest,
  conflict,
  serverError,
} from '@/lib/api/response';
import type { EquipmentStatus, EquipmentType } from '@/types/equipment';

// ---------------------------------------------------------------------------
// GET /api/equipment
// Query params:
//   status  — filter by EquipmentStatus (AVAILABLE | ASSIGNED | MAINTENANCE | RETIRED)
//   type    — filter by EquipmentType (LAPTOP | DESKTOP | ...)
//   page    — page number (default: 1)
//   limit   — items per page (default: 20, max: 100)
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest): Promise<Response> {
  try {
    const { searchParams } = request.nextUrl;
    const statusFilter = searchParams.get('status') as EquipmentStatus | null;
    const typeFilter = searchParams.get('type') as EquipmentType | null;
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get('limit') ?? '20', 10))
    );

    let items = getAllEquipment();

    if (statusFilter) items = items.filter((e) => e.status === statusFilter);
    if (typeFilter) items = items.filter((e) => e.type === typeFilter);

    const total = items.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const paged = items.slice(start, start + limit);

    // Enrich each item with its current active assignment
    const enrichedItems = paged.map((equipment) => ({
      ...equipment,
      currentAssignment: getActiveAssignmentForEquipment(equipment.id),
    }));

    return ok({
      items: enrichedItems,
      pagination: { total, page, limit, totalPages },
    });
  } catch {
    return serverError();
  }
}

// ---------------------------------------------------------------------------
// POST /api/equipment
// Body: CreateEquipmentDto
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest): Promise<Response> {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Invalid JSON body');
    }

    const validation = validateCreateEquipment(body);
    if (!validation.ok) {
      return badRequest('Validation failed', validation.details);
    }

    const dto = validation.dto!;

    // Uniqueness check on serialNumber
    const duplicate = getEquipmentBySerial(dto.serialNumber);
    if (duplicate) {
      return conflict(
        `Equipment with serialNumber '${dto.serialNumber}' already exists`
      );
    }

    const equipment = createEquipment({
      name: dto.name,
      serialNumber: dto.serialNumber,
      type: dto.type,
      status: dto.status ?? 'AVAILABLE',
      purchaseDate: dto.purchaseDate ?? null,
    });

    return created(equipment, 'Equipment created successfully');
  } catch {
    return serverError();
  }
}
