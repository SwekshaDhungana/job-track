"use client";

import { useEffect, useMemo, useState } from "react";

import { calculateDashboardStats, emptyDashboardStats } from "@/lib/jobs/stats";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";
import type { JobDto } from "@/types/job";

import { StatCard } from "@/components/dashboard/stat-card";

type JobsListSuccess = ApiSuccessResponse<{
  jobs: JobDto[];
}>;

type JobsListResponse = JobsListSuccess | ApiErrorResponse;

const loadingCards = ["Total Applications", "Interviews", "Offers", "Rejection Rate"];

export function DashboardStatsPanel() {
  const [jobs, setJobs] = useState<JobDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadJobs = async (signal: AbortSignal) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/jobs", {
        method: "GET",
        cache: "no-store",
        signal,
      });

      const payload = (await response.json()) as JobsListResponse;

      if (!response.ok || !payload || payload.ok !== true) {
        const message = payload && payload.ok === false ? payload.error.message : "Failed to load jobs.";
        setErrorMessage(message);
        setJobs([]);
        return;
      }

      setJobs(payload.data.jobs);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      setErrorMessage("Unable to load dashboard stats.");
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    void loadJobs(controller.signal);

    return () => {
      controller.abort();
    };
  }, []);

  const stats = useMemo(() => {
    return calculateDashboardStats(jobs);
  }, [jobs]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {loadingCards.map((label) => (
            <article key={label} className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="h-3 w-28 rounded bg-zinc-200" />
              <div className="mt-4 h-8 w-16 rounded bg-zinc-200" />
              <div className="mt-3 h-3 w-36 rounded bg-zinc-200" />
            </article>
          ))}
        </div>
        <p className="text-sm text-zinc-600">Loading dashboard metrics...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <p className="text-sm font-medium text-red-700">{errorMessage}</p>
        <button
          type="button"
          onClick={() => {
            const controller = new AbortController();
            void loadJobs(controller.signal);
          }}
          className="mt-3 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-500"
        >
          Retry
        </button>
      </div>
    );
  }

  const safeStats = jobs.length === 0 ? emptyDashboardStats : stats;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Applications"
          value={String(safeStats.totalApplications)}
          caption="All tracked jobs"
        />
        <StatCard label="Interviews" value={String(safeStats.interviews)} caption="Active interview stages" />
        <StatCard label="Offers" value={String(safeStats.offers)} caption="Offer-stage opportunities" />
        <StatCard
          label="Rejection Rate"
          value={`${safeStats.rejectionRate}%`}
          caption={`${safeStats.rejected} rejected applications`}
        />
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">Insights</h2>
        <p className="mt-2 text-sm text-zinc-700">
          {safeStats.totalApplications === 0
            ? "No applications yet. Add jobs to start seeing trend data."
            : `${safeStats.interviews} interviews and ${safeStats.offers} offers from ${safeStats.totalApplications} applications.`}
        </p>
      </section>
    </div>
  );
}
