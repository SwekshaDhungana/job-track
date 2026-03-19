import type { Job } from "@prisma/client";

import { ApiError } from "@/lib/api/errors";
import {
  createJob,
  deleteJobByIdAndUserId,
  listJobsByUserId,
  updateJobByIdAndUserId,
} from "@/lib/jobs/repository";
import { parseCreateJobInput, parseJobId, parseUpdateJobInput } from "@/lib/jobs/validation";
import type { JobDto } from "@/types/job";

const toJobDto = (job: Job): JobDto => {
  return {
    id: job.id,
    company: job.company,
    role: job.role,
    status: job.status,
    notes: job.notes,
    createdAt: job.createdAt.toISOString(),
    userId: job.userId,
  };
};

export const createJobForUser = async (userId: string, payload: unknown): Promise<JobDto> => {
  const input = parseCreateJobInput(payload);
  const job = await createJob(userId, input);
  return toJobDto(job);
};

export const listJobsForUser = async (userId: string): Promise<JobDto[]> => {
  const jobs = await listJobsByUserId(userId);
  return jobs.map(toJobDto);
};

export const updateJobForUser = async (
  userId: string,
  rawJobId: string,
  payload: unknown,
): Promise<JobDto> => {
  const jobId = parseJobId(rawJobId);
  const input = parseUpdateJobInput(payload);
  const updatedJob = await updateJobByIdAndUserId(jobId, userId, input);

  if (!updatedJob) {
    throw new ApiError(404, "NOT_FOUND", "Job not found.");
  }

  return toJobDto(updatedJob);
};

export const deleteJobForUser = async (userId: string, rawJobId: string): Promise<{ id: string }> => {
  const jobId = parseJobId(rawJobId);
  const deleted = await deleteJobByIdAndUserId(jobId, userId);

  if (!deleted) {
    throw new ApiError(404, "NOT_FOUND", "Job not found.");
  }

  return { id: jobId };
};
