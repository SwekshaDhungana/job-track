import { getAuthSession } from "@/lib/auth/session";
import { ApiError } from "@/lib/api/errors";

export const requireAuthUserId = async (): Promise<string> => {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    throw new ApiError(401, "UNAUTHORIZED", "Authentication required.");
  }

  return userId;
};
