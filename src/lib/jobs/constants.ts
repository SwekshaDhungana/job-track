import type { JobDto } from "@/types/job";

export const JOB_STATUS_ORDER: JobDto["status"][] = ["Applied", "Interview", "Rejected", "Offer"];

export const JOB_STATUS_LABEL: Record<JobDto["status"], string> = {
  Applied: "Applied",
  Interview: "Interview",
  Rejected: "Rejected",
  Offer: "Offer",
};

export const JOB_STATUS_THEME: Record<JobDto["status"], string> = {
  Applied: "border-blue-200 bg-blue-50 text-blue-700",
  Interview: "border-amber-200 bg-amber-50 text-amber-700",
  Rejected: "border-rose-200 bg-rose-50 text-rose-700",
  Offer: "border-emerald-200 bg-emerald-50 text-emerald-700",
};
