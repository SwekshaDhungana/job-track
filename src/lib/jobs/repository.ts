import type { Job } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import type { CreateJobInput, UpdateJobInput } from "@/types/job";

export const createJob = async (userId: string, input: CreateJobInput): Promise<Job> => {
  return prisma.job.create({
    data: {
      company: input.company,
      role: input.role,
      status: input.status,
      notes: input.notes,
      userId,
    },
  });
};

export const listJobsByUserId = async (userId: string): Promise<Job[]> => {
  return prisma.job.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export const updateJobByIdAndUserId = async (
  jobId: string,
  userId: string,
  input: UpdateJobInput,
): Promise<Job | null> => {
  const result = await prisma.job.updateMany({
    where: {
      id: jobId,
      userId,
    },
    data: input,
  });

  if (result.count === 0) {
    return null;
  }

  return prisma.job.findUnique({
    where: { id: jobId },
  });
};

export const deleteJobByIdAndUserId = async (jobId: string, userId: string): Promise<boolean> => {
  const result = await prisma.job.deleteMany({
    where: {
      id: jobId,
      userId,
    },
  });

  return result.count > 0;
};
