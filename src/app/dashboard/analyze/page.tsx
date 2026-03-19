import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AnalyzeWorkspace } from "@/components/analyze/AnalyzeWorkspace";
import { Brand } from "@/components/Brand";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { getAuthSession } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Resume Analyzer",
};

export default async function DashboardAnalyzePage() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/auth");
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <DashboardSidebar email={session.user.email ?? "Unknown user"} />

        <section className="flex-1 px-6 py-8 lg:px-8 lg:py-10">
          <header className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Brand
                className="space-y-0"
                titleClassName="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
              />
              <h2 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                Resume Analyzer
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Compare your resume with a target role and get actionable improvement guidance.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Back to Overview
            </Link>
          </header>

          <AnalyzeWorkspace />
        </section>
      </div>
    </main>
  );
}
