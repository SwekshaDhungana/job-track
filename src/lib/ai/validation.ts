import { z } from "zod";

import { MAX_ANALYZE_TEXT_LENGTH } from "@/lib/ai/constants";
import { ApiError } from "@/lib/api/errors";
import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

const analyzeInputSchema = z
  .object({
    resumeText: z
      .string()
      .trim()
      .min(1, "resumeText is required.")
      .max(
        MAX_ANALYZE_TEXT_LENGTH,
        `resumeText must be ${MAX_ANALYZE_TEXT_LENGTH} characters or fewer.`,
      ),
    jobDescription: z
      .string()
      .trim()
      .min(1, "jobDescription is required.")
      .max(
        MAX_ANALYZE_TEXT_LENGTH,
        `jobDescription must be ${MAX_ANALYZE_TEXT_LENGTH} characters or fewer.`,
      ),
  })
  .strict();

const analyzeResultSchema = z
  .object({
    matchScore: z.number().finite().min(0).max(100),
    missingKeywords: z.array(z.string().trim().min(1)).max(25),
    improvementSuggestions: z.array(z.string().trim().min(1)).max(10),
  })
  .strict();

const parseWithSchema = <T>(schema: z.ZodType<T>, value: unknown, code: string): T => {
  const parsed = schema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(400, code, parsed.error.issues[0]?.message ?? "Invalid request.");
  }

  return parsed.data;
};

export const parseAnalyzeInput = (value: unknown): AnalyzeInput => {
  return parseWithSchema(analyzeInputSchema, value, "VALIDATION_ERROR");
};

export const assertAnalyzeResult = (value: unknown): AnalyzeResult => {
  const parsed = analyzeResultSchema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(
      500,
      "INVALID_AI_RESPONSE",
      parsed.error.issues[0]?.message ?? "Invalid AI response.",
    );
  }

  return {
    matchScore: Math.round(parsed.data.matchScore),
    missingKeywords: parsed.data.missingKeywords,
    improvementSuggestions: parsed.data.improvementSuggestions,
  };
};
