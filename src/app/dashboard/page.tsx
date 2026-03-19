import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Brand } from "@/components/Brand";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardStatsPanel } from "@/components/dashboard/stats-panel";
import { JobBoard } from "@/components/jobs/job-board";
import { getAuthSession } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/auth");
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <DashboardSidebar email={session.user.email ?? "Unknown user"} />

        <section className="flex-1 px-6 py-8 lg:px-8 lg:py-10">
          <header>
            <Brand
              className="space-y-0"
              titleClassName="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
            />
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              Application Overview
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Track pipeline health with live metrics and manage jobs in your Kanban board.
            </p>
          </header>

          <div className="mt-6">
            <DashboardStatsPanel />
          </div>

          <JobBoard />
        </section>
      </div>
    </main>
  );
}
