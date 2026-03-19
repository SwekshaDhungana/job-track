import { NextResponse } from "next/server";

import { ApiError } from "@/lib/api/errors";
import { handleApiError } from "@/lib/api/response";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { extractResumeTextFromPdfFile } from "@/lib/resume-upload/service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await requireAuthUserId();

    let formData: FormData;

    try {
      formData = await request.formData();
    } catch {
      throw new ApiError(400, "INVALID_FORM_DATA", "Invalid multipart form data.");
    }

    const file = formData.get("file");

    if (!(file instanceof File)) {
      throw new ApiError(400, "MISSING_FILE", "Resume PDF file is required.");
    }

    const text = await extractResumeTextFromPdfFile(file);

    return NextResponse.json({ text });
  } catch (error) {
    return handleApiError(error);
  }
}
