import { ApiError } from "@/lib/api/errors";
import { handleApiError, jsonSuccess } from "@/lib/api/response";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  try {
    if (process.env.NODE_ENV === "production") {
      throw new ApiError(404, "NOT_FOUND", "Not found.");
    }

    await requireAuthUserId();
    await prisma.$queryRaw`SELECT 1`;

    return jsonSuccess({ message: "Database connection successful" });
  } catch (error) {
    return handleApiError(error);
  }
}
