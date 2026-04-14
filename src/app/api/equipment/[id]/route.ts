/**
 * GET    /api/equipment/[id]  — Get a single equipment item
 * PATCH  /api/equipment/[id]  — Update an equipment item
 * DELETE /api/equipment/[id]  — Delete an equipment item
 */

import { NextRequest } from 'next/server';
import {
  getEquipmentById,
  updateEquipment,
  deleteEquipment,
  getEquipmentBySerial,
  getActiveAssignmentForEquipment,
} from '@/lib/store/equipmentStore';
import { validateUpdateEquipment } from '@/lib/validation/equipment';
import {
  ok,
  noContent,
  badRequest,
  notFound,
  conflict,
  unprocessable,
  serverError,
} from '@/lib/api/response';

interface RouteContext {
  params: { id: string };
}

// ---------------------------------------------------------------------------
// GET /api/equipment/[id]
// ---------------------------------------------------------------------------
export async function GET(
  _request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id '${params.id}' not found`);
    }

    return ok({
      ...equipment,
      currentAssignment: getActiveAssignmentForEquipment(equipment.id),
    });
  } catch {
    return serverError();
  }
}

// ---------------------------------------------------------------------------
// PATCH /api/equipment/[id]
// Body: UpdateEquipmentDto (all fields optional)
// ---------------------------------------------------------------------------
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id '${params.id}' not found`);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Invalid JSON body');
    }

    const validation = validateUpdateEquipment(body);
    if (!validation.ok) {
      return badRequest('Validation failed', validation.details);
    }

    const dto = validation.dto!;

    // If updating serialNumber, check uniqueness
    if (dto.serialNumber && dto.serialNumber !== equipment.serialNumber) {
      const duplicate = getEquipmentBySerial(dto.serialNumber);
      if (duplicate) {
        return conflict(
          `Equipment with serialNumber '${dto.serialNumber}' already exists`
        );
      }
    }

    // Prevent manually setting status to ASSIGNED — use /assign endpoint
    if (dto.status === 'ASSIGNED') {
      return unprocessable(
        "Cannot manually set status to 'ASSIGNED'. Use the /api/equipment/[id]/assign endpoint."
      );
    }

    const updated = updateEquipment(params.id, dto);
    if (!updated) {
      return serverError('Failed to update equipment');
    }

    return ok(updated, 'Equipment updated successfully');
  } catch {
    return serverError();
  }
}

// ---------------------------------------------------------------------------
// DELETE /api/equipment/[id]
// ---------------------------------------------------------------------------
export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id '${params.id}' not found`);
    }

    // Prevent deletion of currently assigned equipment
    const activeAssignment = getActiveAssignmentForEquipment(params.id);
    if (activeAssignment) {
      return unprocessable(
        'Cannot delete equipment that is currently assigned. Unassign it first.'
      );
    }

    deleteEquipment(params.id);
    return noContent();
  } catch {
    return serverError();
  }
}
