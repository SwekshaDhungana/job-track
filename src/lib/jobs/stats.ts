import type { JobDto } from "@/types/job";

export type DashboardStats = {
  totalApplications: number;
  interviews: number;
  offers: number;
  rejected: number;
  rejectionRate: number;
};

export const emptyDashboardStats: DashboardStats = {
  totalApplications: 0,
  interviews: 0,
  offers: 0,
  rejected: 0,
  rejectionRate: 0,
};

export const calculateDashboardStats = (jobs: JobDto[]): DashboardStats => {
  const totalApplications = jobs.length;
  const interviews = jobs.filter((job) => job.status === "Interview").length;
  const offers = jobs.filter((job) => job.status === "Offer").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;
  const rejectionRate =
    totalApplications === 0 ? 0 : Number(((rejected / totalApplications) * 100).toFixed(1));

  return {
    totalApplications,
    interviews,
    offers,
    rejected,
    rejectionRate,
  };
};
