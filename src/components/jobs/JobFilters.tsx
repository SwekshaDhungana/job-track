"use client";

import { JOB_STATUS_LABEL, JOB_STATUS_ORDER } from "@/lib/jobs/constants";
import type { JobDto } from "@/types/job";

export type JobStatusFilter = "All" | JobDto["status"];

type JobFiltersProps = {
  searchQuery: string;
  statusFilter: JobStatusFilter;
  resultsCount: number;
  totalCount: number;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: JobStatusFilter) => void;
};

const STATUS_FILTER_OPTIONS: JobStatusFilter[] = ["All", ...JOB_STATUS_ORDER];

export function JobFilters({
  searchQuery,
  statusFilter,
  resultsCount,
  totalCount,
  onSearchChange,
  onStatusFilterChange,
}: JobFiltersProps) {
  return (
    <section className="mt-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <label
            htmlFor="job-search"
            className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Search jobs
          </label>
          <input
            id="job-search"
            type="search"
            value={searchQuery}
            onChange={(event) => {
              onSearchChange(event.target.value);
            }}
            placeholder="Search by company or role"
            className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 dark:focus:ring-zinc-700"
          />
        </div>

        <div className="lg:max-w-[28rem] lg:flex-1">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Status</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {STATUS_FILTER_OPTIONS.map((option) => {
              const isActive = statusFilter === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onStatusFilterChange(option);
                  }}
                  className={`rounded-full border px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                      : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {option === "All" ? "All" : JOB_STATUS_LABEL[option]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Showing {resultsCount} of {totalCount} {totalCount === 1 ? "job" : "jobs"}.
      </p>
    </section>
  );
}
