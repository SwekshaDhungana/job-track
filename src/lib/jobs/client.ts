import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";
import type { CreateJobInput, JobDto, UpdateJobInput } from "@/types/job";

type JobsListResponse = ApiSuccessResponse<{ jobs: JobDto[] }> | ApiErrorResponse;
type JobSingleResponse = ApiSuccessResponse<{ job: JobDto }> | ApiErrorResponse;
type JobDeleteResponse = ApiSuccessResponse<{ id: string }> | ApiErrorResponse;

type JobsListener = (jobs: JobDto[]) => void;

type FetchJobsOptions = {
  forceRefresh?: boolean;
};

let jobsCache: JobDto[] | null = null;
let jobsInFlight: Promise<JobDto[]> | null = null;
const listeners = new Set<JobsListener>();

const notifyJobsListeners = () => {
  if (!jobsCache) {
    return;
  }

  const snapshot = [...jobsCache];

  for (const listener of listeners) {
    listener(snapshot);
  }
};

const setJobsCache = (jobs: JobDto[]) => {
  jobsCache = [...jobs];
  notifyJobsListeners();
};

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

export const subscribeToJobs = (listener: JobsListener): (() => void) => {
  listeners.add(listener);

  if (jobsCache) {
    listener([...jobsCache]);
  }

  return () => {
    listeners.delete(listener);
  };
};

export const clearJobsCache = () => {
  jobsCache = null;
  jobsInFlight = null;
};

export const fetchJobs = async (options?: FetchJobsOptions): Promise<JobDto[]> => {
  if (!options?.forceRefresh && jobsCache) {
    return [...jobsCache];
  }

  if (!options?.forceRefresh && jobsInFlight) {
    return jobsInFlight;
  }

  const requestPromise = (async () => {
    const response = await fetch("/api/jobs", {
      method: "GET",
      cache: "no-store",
    });

    const payload = (await readJson(response)) as JobsListResponse;

    if (!response.ok || !payload || payload.ok !== true) {
      throw new Error(getErrorMessage(payload, "Failed to load jobs."));
    }

    setJobsCache(payload.data.jobs);
    return [...payload.data.jobs];
  })();

  jobsInFlight = requestPromise;

  try {
    return await requestPromise;
  } finally {
    jobsInFlight = null;
  }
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

  const nextJob = payload.data.job;

  if (jobsCache) {
    setJobsCache([nextJob, ...jobsCache]);
  }

  return nextJob;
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

  const updatedJob = payload.data.job;

  if (jobsCache) {
    setJobsCache(jobsCache.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
  }

  return updatedJob;
};

export const deleteJob = async (jobId: string): Promise<void> => {
  const response = await fetch(`/api/jobs/${jobId}`, {
    method: "DELETE",
  });

  const payload = (await readJson(response)) as JobDeleteResponse;

  if (!response.ok || !payload || payload.ok !== true) {
    throw new Error(getErrorMessage(payload, "Failed to delete job."));
  }

  if (jobsCache) {
    setJobsCache(jobsCache.filter((job) => job.id !== jobId));
  }
};
