import { z } from "zod";

import { ApiError } from "@/lib/api/errors";
import type { CreateJobInput, UpdateJobInput } from "@/types/job";

const statusSchema = z.enum(["Applied", "Interview", "Rejected", "Offer"]);

const companySchema = z
  .string()
  .trim()
  .min(1, "company is required.")
  .max(120, "company must be 120 characters or fewer.");

const roleSchema = z
  .string()
  .trim()
  .min(1, "role is required.")
  .max(120, "role must be 120 characters or fewer.");

const notesSchema = z
  .union([z.string().trim().max(2000, "notes must be 2000 characters or fewer."), z.null()])
  .optional()
  .transform((value) => {
    if (value === undefined || value === null) {
      return value;
    }

    return value.length === 0 ? null : value;
  });

const createJobSchema = z
  .object({
    company: companySchema,
    role: roleSchema,
    status: statusSchema.optional(),
    notes: notesSchema,
  })
  .strict();

const updateJobSchema = z
  .object({
    company: companySchema.optional(),
    role: roleSchema.optional(),
    status: statusSchema.optional(),
    notes: notesSchema,
  })
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: "At least one field is required to update a job.",
  });

const parseWithSchema = <T>(schema: z.ZodType<T>, value: unknown): T => {
  const parsed = schema.safeParse(value);

  if (!parsed.success) {
    throw new ApiError(400, "VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid request.");
  }

  return parsed.data;
};

export const parseCreateJobInput = (value: unknown): CreateJobInput => {
  return parseWithSchema(createJobSchema, value);
};

export const parseUpdateJobInput = (value: unknown): UpdateJobInput => {
  return parseWithSchema(updateJobSchema, value);
};

export const parseJobId = (id: string): string => {
  const trimmed = id.trim();

  if (!trimmed) {
    throw new ApiError(400, "VALIDATION_ERROR", "Invalid job id.");
  }

  return trimmed;
};
