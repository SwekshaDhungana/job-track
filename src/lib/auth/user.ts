import { prisma } from "@/lib/db/prisma";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      password: true,
    },
  });
};

export const createUser = async (email: string, passwordHash: string) => {
  return prisma.user.create({
    data: {
      email,
      password: passwordHash,
    },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });
};
