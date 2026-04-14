/**
 * POST /api/equipment/[id]/assign  — Assign equipment to an employee
 */

import { NextRequest } from 'next/server';
import {
  getEquipmentById,
  getActiveAssignmentForEquipment,
  createAssignment,
  setEquipmentStatus,
} from '@/lib/store/equipmentStore';
import { validateAssignEquipment } from '@/lib/validation/equipment';
import {
  created,
  badRequest,
  notFound,
  unprocessable,
  serverError,
} from '@/lib/api/response';

interface RouteContext {
  params: { id: string };
}

// ---------------------------------------------------------------------------
// POST /api/equipment/[id]/assign
// Body: AssignEquipmentDto { employeeId, notes? }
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

    // Only AVAILABLE equipment can be assigned
    if (equipment.status !== 'AVAILABLE') {
      return unprocessable(
        `Equipment is not available for assignment. Current status: '${equipment.status}'.`
      );
    }

    // Guard against double-assignment (status check above should cover this,
    // but we verify the assignment store for extra safety)
    const existing = getActiveAssignmentForEquipment(params.id);
    if (existing) {
      return unprocessable(
        `Equipment is already assigned to employee '${existing.employeeId}'.`
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Invalid JSON body');
    }

    const validation = validateAssignEquipment(body);
    if (!validation.ok) {
      return badRequest('Validation failed', validation.details);
    }

    const dto = validation.dto!;

    const assignment = createAssignment({
      equipmentId: params.id,
      employeeId: dto.employeeId,
      assignedAt: new Date().toISOString(),
      returnedAt: null,
      notes: dto.notes ?? null,
    });

    // Update equipment status to ASSIGNED
    setEquipmentStatus(params.id, 'ASSIGNED');

    return created(
      {
        assignment,
        equipment: { ...equipment, status: 'ASSIGNED' },
      },
      `Equipment assigned to employee '${dto.employeeId}' successfully`
    );
  } catch {
    return serverError();
  }
}
