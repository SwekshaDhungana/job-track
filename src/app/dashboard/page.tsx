import { redirect } from "next/navigation";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardStatsPanel } from "@/components/dashboard/stats-panel";
import { JobBoard } from "@/components/jobs/job-board";
import { getAuthSession } from "@/lib/auth/session";

export default async function DashboardPage() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/auth");
  }

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <DashboardSidebar email={session.user.email ?? "Unknown user"} />

        <section className="flex-1 px-6 py-8 lg:px-8 lg:py-10">
          <header>
            <h2 className="text-2xl font-semibold text-zinc-900">Application Overview</h2>
            <p className="mt-2 text-sm text-zinc-600">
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
