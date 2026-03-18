import type { Job } from "@prisma/client";

import {
  createJob,
  deleteJobById,
  findJobByIdAndUserId,
  listJobsByUserId,
  updateJobById,
} from "@/lib/jobs/repository";
import { ApiError } from "@/lib/api/errors";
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
  const existingJob = await findJobByIdAndUserId(jobId, userId);

  if (!existingJob) {
    throw new ApiError(404, "NOT_FOUND", "Job not found.");
  }

  const input = parseUpdateJobInput(payload);
  const updatedJob = await updateJobById(jobId, input);

  return toJobDto(updatedJob);
};

export const deleteJobForUser = async (userId: string, rawJobId: string): Promise<{ id: string }> => {
  const jobId = parseJobId(rawJobId);
  const existingJob = await findJobByIdAndUserId(jobId, userId);

  if (!existingJob) {
    throw new ApiError(404, "NOT_FOUND", "Job not found.");
  }

  await deleteJobById(jobId);
  return { id: jobId };
};
