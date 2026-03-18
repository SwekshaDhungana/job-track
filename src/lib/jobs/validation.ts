import type { JobStatus } from "@prisma/client";

import type { CreateJobInput, UpdateJobInput } from "@/types/job";

import { ApiError } from "@/lib/api/errors";

const JOB_STATUSES: JobStatus[] = ["Applied", "Interview", "Rejected", "Offer"];

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const parseRequiredString = (value: unknown, fieldName: string): string => {
  if (typeof value !== "string") {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} must be a string.`);
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} is required.`);
  }

  return trimmed;
};

const parseOptionalString = (value: unknown, fieldName: string): string | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string") {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} must be a string.`);
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    throw new ApiError(400, "VALIDATION_ERROR", `${fieldName} cannot be empty.`);
  }

  return trimmed;
};

const parseOptionalNotes = (value: unknown): string | null | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (value === null) {
    return null;
  }

  if (typeof value !== "string") {
    throw new ApiError(400, "VALIDATION_ERROR", "notes must be a string or null.");
  }

  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
};

const parseOptionalStatus = (value: unknown): JobStatus | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== "string" || !JOB_STATUSES.includes(value as JobStatus)) {
    throw new ApiError(400, "VALIDATION_ERROR", "status is invalid.");
  }

  return value as JobStatus;
};

export const parseCreateJobInput = (value: unknown): CreateJobInput => {
  if (!isRecord(value)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Request body must be a JSON object.");
  }

  return {
    company: parseRequiredString(value.company, "company"),
    role: parseRequiredString(value.role, "role"),
    status: parseOptionalStatus(value.status),
    notes: parseOptionalNotes(value.notes),
  };
};

export const parseUpdateJobInput = (value: unknown): UpdateJobInput => {
  if (!isRecord(value)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Request body must be a JSON object.");
  }

  const input: UpdateJobInput = {
    company: parseOptionalString(value.company, "company"),
    role: parseOptionalString(value.role, "role"),
    status: parseOptionalStatus(value.status),
    notes: parseOptionalNotes(value.notes),
  };

  const hasAnyField = Object.values(input).some((fieldValue) => fieldValue !== undefined);

  if (!hasAnyField) {
    throw new ApiError(400, "VALIDATION_ERROR", "At least one field is required to update a job.");
  }

  return input;
};

export const parseJobId = (id: string): string => {
  const trimmed = id.trim();

  if (!trimmed) {
    throw new ApiError(400, "VALIDATION_ERROR", "Invalid job id.");
  }

  return trimmed;
};
