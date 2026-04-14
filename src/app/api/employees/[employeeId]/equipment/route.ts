/**
 * GET /api/employees/[employeeId]/equipment
 *   — All equipment assignments for a given employee (current + historical)
 */

import { NextRequest } from 'next/server';
import {
  getAssignmentsByEmployee,
  getEquipmentById,
} from '@/lib/store/equipmentStore';
import { ok, serverError } from '@/lib/api/response';

interface RouteContext {
  params: { employeeId: string };
}

// ---------------------------------------------------------------------------
// GET /api/employees/[employeeId]/equipment
// Query params:
//   active  — "true" to return only currently assigned equipment
// ---------------------------------------------------------------------------
export async function GET(
  request: NextRequest,
  { params }: RouteContext
): Promise<Response> {
  try {
    const activeOnly =
      request.nextUrl.searchParams.get('active') === 'true';

    let assignments = getAssignmentsByEmployee(params.employeeId);

    if (activeOnly) {
      assignments = assignments.filter((a) => !a.returnedAt);
    }

    // Sort by assignedAt descending (most recent first)
    assignments.sort(
      (a, b) =>
        new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime()
    );

    // Enrich assignments with equipment details
    const enriched = assignments.map((assignment) => {
      const equipment = getEquipmentById(assignment.equipmentId);
      return {
        ...assignment,
        equipment: equipment
          ? {
              id: equipment.id,
              name: equipment.name,
              serialNumber: equipment.serialNumber,
              type: equipment.type,
              status: equipment.status,
            }
          : null,
      };
    });

    return ok({
      employeeId: params.employeeId,
      assignments: enriched,
      total: enriched.length,
    });
  } catch {
    return serverError();
  }
}
