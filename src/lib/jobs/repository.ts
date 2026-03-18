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

export const findJobByIdAndUserId = async (jobId: string, userId: string): Promise<Job | null> => {
  return prisma.job.findFirst({
    where: {
      id: jobId,
      userId,
    },
  });
};

export const updateJobById = async (jobId: string, input: UpdateJobInput): Promise<Job> => {
  return prisma.job.update({
    where: { id: jobId },
    data: input,
  });
};

export const deleteJobById = async (jobId: string): Promise<void> => {
  await prisma.job.delete({
    where: { id: jobId },
  });
};
