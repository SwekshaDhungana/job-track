import { ApiError } from "@/lib/api/errors";
import { handleApiError, jsonSuccess } from "@/lib/api/response";
import { analyzeResumeAgainstJobDescription } from "@/lib/ai/service";
import { parseAnalyzeInput } from "@/lib/ai/validation";

export async function POST(request: Request) {
  try {
    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      throw new ApiError(400, "INVALID_JSON", "Invalid JSON payload.");
    }

    const input = parseAnalyzeInput(payload);
    const analysis = await analyzeResumeAgainstJobDescription(input);

    return jsonSuccess(analysis);
  } catch (error) {
    return handleApiError(error);
  }
}
