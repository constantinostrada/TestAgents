/**
 * POST /api/equipment/[id]/unassign  — Return / unassign equipment from its current employee
 */

import { NextRequest } from 'next/server';
import {
  getEquipmentById,
  getActiveAssignmentForEquipment,
  closeAssignment,
  setEquipmentStatus,
} from '@/lib/store/equipmentStore';
import { validateUnassignEquipment } from '@/lib/validation/equipment';
import {
  ok,
  badRequest,
  notFound,
  unprocessable,
  serverError,
} from '@/lib/api/response';

interface RouteContext {
  params: { id: string };
}

// ---------------------------------------------------------------------------
// POST /api/equipment/[id]/unassign
// Body (optional): UnassignEquipmentDto { notes? }
// ---------------------------------------------------------------------------
export async function POST(
  request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id '${params.id}' not found`);
    }

    const activeAssignment = getActiveAssignmentForEquipment(params.id);
    if (!activeAssignment) {
      return unprocessable('Equipment is not currently assigned to anyone.');
    }

    // Body is optional — parse gracefully
    let body: unknown = {};
    try {
      const text = await request.text();
      if (text.trim()) {
        body = JSON.parse(text);
      }
    } catch {
      return badRequest('Invalid JSON body');
    }

    const validation = validateUnassignEquipment(body);
    if (!validation.ok) {
      return badRequest('Validation failed', validation.details);
    }

    const dto = validation.dto!;
    const returnedAt = new Date().toISOString();

    const closedAssignment = closeAssignment(
      activeAssignment.id,
      returnedAt,
      dto.notes
    );

    // Return equipment to AVAILABLE
    const updatedEquipment = setEquipmentStatus(params.id, 'AVAILABLE');

    return ok(
      {
        assignment: closedAssignment,
        equipment: updatedEquipment,
      },
      `Equipment returned successfully from employee '${activeAssignment.employeeId}'`
    );
  } catch {
    return serverError();
  }
}
