/**
 * GET /api/equipment/[id]/assignments  — Full assignment history for an equipment item
 */

import { NextRequest } from 'next/server';
import {
  getEquipmentById,
  getAssignmentsByEquipment,
} from '@/lib/store/equipmentStore';
import { ok, notFound, serverError } from '@/lib/api/response';

interface RouteContext {
  params: { id: string };
}

// ---------------------------------------------------------------------------
// GET /api/equipment/[id]/assignments
// Query params:
//   active  — "true" to return only the current active assignment
// ---------------------------------------------------------------------------
export async function GET(
  request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id '${params.id}' not found`);
    }

    const activeOnly =
      request.nextUrl.searchParams.get('active') === 'true';

    let assignments = getAssignmentsByEquipment(params.id);

    if (activeOnly) {
      assignments = assignments.filter((a) => !a.returnedAt);
    }

    // Sort by assignedAt descending (most recent first)
    assignments.sort(
      (a, b) =>
        new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime()
    );

    return ok({
      equipment: {
        id: equipment.id,
        name: equipment.name,
        serialNumber: equipment.serialNumber,
        type: equipment.type,
        status: equipment.status,
      },
      assignments,
      total: assignments.length,
    });
  } catch {
    return serverError();
  }
}
