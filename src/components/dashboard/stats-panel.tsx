"use client";

import { useEffect, useMemo, useState } from "react";

import { StatCard } from "@/components/dashboard/stat-card";
import { fetchJobs, subscribeToJobs } from "@/lib/jobs/client";
import { calculateDashboardStats, emptyDashboardStats } from "@/lib/jobs/stats";
import type { JobDto } from "@/types/job";

const loadingCards = ["Total Applications", "Interviews", "Offers", "Rejection Rate"];

export function DashboardStatsPanel() {
  const [jobs, setJobs] = useState<JobDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadJobs = async (forceRefresh = false) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const nextJobs = await fetchJobs({ forceRefresh });
      setJobs(nextJobs);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load dashboard stats.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = subscribeToJobs((nextJobs) => {
      if (isMounted) {
        setJobs(nextJobs);
      }
    });

    void loadJobs();

    return () => {
      isMounted = false;
      unsubscribe();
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
            <article
              key={label}
              className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="mt-4 h-8 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="mt-3 h-3 w-36 rounded bg-zinc-200 dark:bg-zinc-700" />
            </article>
          ))}
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading dashboard metrics...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 dark:border-red-900/60 dark:bg-red-950/40">
        <p className="text-sm font-medium text-red-700 dark:text-red-300">{errorMessage}</p>
        <button
          type="button"
          onClick={() => {
            void loadJobs(true);
          }}
          className="mt-3 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-500"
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
        <StatCard
          label="Interviews"
          value={String(safeStats.interviews)}
          caption="Active interview stages"
        />
        <StatCard
          label="Offers"
          value={String(safeStats.offers)}
          caption="Offer-stage opportunities"
        />
        <StatCard
          label="Rejection Rate"
          value={`${safeStats.rejectionRate}%`}
          caption={`${safeStats.rejected} rejected applications`}
        />
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Insights
        </h2>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
          {safeStats.totalApplications === 0
            ? "No applications yet. Add jobs to start seeing trend data."
            : `${safeStats.interviews} interviews and ${safeStats.offers} offers from ${safeStats.totalApplications} applications.`}
        </p>
      </section>
    </div>
  );
}
