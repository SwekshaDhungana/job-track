import { ApiError } from "@/lib/api/errors";
import { handleApiError, jsonSuccess } from "@/lib/api/response";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { deleteJobForUser, updateJobForUser } from "@/lib/jobs/service";

type JobRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(request: Request, context: JobRouteContext) {
  try {
    const userId = await requireAuthUserId();
    const { id } = await context.params;

    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      throw new ApiError(400, "INVALID_JSON", "Invalid JSON payload.");
    }

    const job = await updateJobForUser(userId, id, payload);

    return jsonSuccess({ job });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: JobRouteContext) {
  try {
    const userId = await requireAuthUserId();
    const { id } = await context.params;

    const result = await deleteJobForUser(userId, id);

    return jsonSuccess(result);
  } catch (error) {
    return handleApiError(error);
  }
}
