import { createJobForUser, listJobsForUser } from "@/lib/jobs/service";
import { ApiError } from "@/lib/api/errors";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { handleApiError, jsonSuccess } from "@/lib/api/response";

export async function GET() {
  try {
    const userId = await requireAuthUserId();
    const jobs = await listJobsForUser(userId);

    return jsonSuccess({ jobs });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const userId = await requireAuthUserId();

    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      throw new ApiError(400, "INVALID_JSON", "Invalid JSON payload.");
    }

    const job = await createJobForUser(userId, payload);

    return jsonSuccess({ job }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
