import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";
import type { CreateJobInput, JobDto, UpdateJobInput } from "@/types/job";

type JobsListResponse = ApiSuccessResponse<{ jobs: JobDto[] }> | ApiErrorResponse;
type JobSingleResponse = ApiSuccessResponse<{ job: JobDto }> | ApiErrorResponse;
type JobDeleteResponse = ApiSuccessResponse<{ id: string }> | ApiErrorResponse;

const getErrorMessage = (payload: unknown, fallback: string): string => {
  if (
    payload &&
    typeof payload === "object" &&
    "ok" in payload &&
    (payload as ApiErrorResponse).ok === false &&
    "error" in payload
  ) {
    return (payload as ApiErrorResponse).error.message;
  }

  return fallback;
};

const readJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

export const fetchJobs = async (signal?: AbortSignal): Promise<JobDto[]> => {
  const response = await fetch("/api/jobs", {
    method: "GET",
    cache: "no-store",
    signal,
  });

  const payload = (await readJson(response)) as JobsListResponse;

  if (!response.ok || !payload || payload.ok !== true) {
    throw new Error(getErrorMessage(payload, "Failed to load jobs."));
  }

  return payload.data.jobs;
};

export const createJob = async (input: CreateJobInput): Promise<JobDto> => {
  const response = await fetch("/api/jobs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  const payload = (await readJson(response)) as JobSingleResponse;

  if (!response.ok || !payload || payload.ok !== true) {
    throw new Error(getErrorMessage(payload, "Failed to create job."));
  }

  return payload.data.job;
};

export const updateJob = async (jobId: string, input: UpdateJobInput): Promise<JobDto> => {
  const response = await fetch(`/api/jobs/${jobId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  const payload = (await readJson(response)) as JobSingleResponse;

  if (!response.ok || !payload || payload.ok !== true) {
    throw new Error(getErrorMessage(payload, "Failed to update job."));
  }

  return payload.data.job;
};

export const deleteJob = async (jobId: string): Promise<void> => {
  const response = await fetch(`/api/jobs/${jobId}`, {
    method: "DELETE",
  });

  const payload = (await readJson(response)) as JobDeleteResponse;

  if (!response.ok || !payload || payload.ok !== true) {
    throw new Error(getErrorMessage(payload, "Failed to delete job."));
  }
};
