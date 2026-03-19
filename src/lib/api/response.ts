import { NextResponse } from "next/server";

import { isApiError } from "@/lib/api/errors";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";

export const jsonSuccess = <T>(data: T, status = 200): NextResponse<ApiSuccessResponse<T>> => {
  return NextResponse.json({ ok: true, data }, { status });
};

export const jsonError = (
  status: number,
  code: string,
  message: string,
): NextResponse<ApiErrorResponse> => {
  return NextResponse.json(
    {
      ok: false,
      error: {
        code,
        message,
      },
    },
    { status },
  );
};

export const handleApiError = (error: unknown): NextResponse<ApiErrorResponse> => {
  if (isApiError(error)) {
    return jsonError(error.status, error.code, error.message);
  }

  console.error(error);
  return jsonError(500, "INTERNAL_SERVER_ERROR", "Something went wrong.");
};
