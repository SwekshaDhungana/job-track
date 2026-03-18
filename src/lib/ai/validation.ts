import { ApiError } from "@/lib/api/errors";
import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const parseNonEmptyString = (value: unknown, fieldName: string): string => {
  if (typeof value !== "string") {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} must be a string.`);
  }

  const normalized = value.trim();

  if (!normalized) {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} is required.`);
  }

  return normalized;
};

export const parseAnalyzeInput = (value: unknown): AnalyzeInput => {
  if (!isRecord(value)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Request body must be a JSON object.");
  }

  const resumeText = parseNonEmptyString(value.resumeText, "resumeText");
  const jobDescription = parseNonEmptyString(value.jobDescription, "jobDescription");

  return {
    resumeText,
    jobDescription,
  };
};

export const assertAnalyzeResult = (value: unknown): AnalyzeResult => {
  if (!isRecord(value)) {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "AI response must be a JSON object.");
  }

  const { matchScore, missingKeywords, improvementSuggestions } = value;

  if (typeof matchScore !== "number" || Number.isNaN(matchScore)) {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "AI response missing valid matchScore.");
  }

  if (!Array.isArray(missingKeywords) || !missingKeywords.every((item) => typeof item === "string")) {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "AI response missing valid missingKeywords.");
  }

  if (
    !Array.isArray(improvementSuggestions) ||
    !improvementSuggestions.every((item) => typeof item === "string")
  ) {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "AI response missing valid improvementSuggestions.");
  }

  const normalizedScore = Math.max(0, Math.min(100, Math.round(matchScore)));

  return {
    matchScore: normalizedScore,
    missingKeywords: missingKeywords.map((item) => item.trim()).filter(Boolean),
    improvementSuggestions: improvementSuggestions.map((item) => item.trim()).filter(Boolean),
  };
};
