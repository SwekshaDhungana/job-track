import type { JobStatus } from "@prisma/client";

export type JobDto = {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  notes: string | null;
  createdAt: string;
  userId: string;
};

export type CreateJobInput = {
  company: string;
  role: string;
  status?: JobStatus;
  notes?: string | null;
};

export type UpdateJobInput = {
  company?: string;
  role?: string;
  status?: JobStatus;
  notes?: string | null;
};
