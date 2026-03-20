import Link from "next/link";

import { BRAND_NAME, BRAND_TAGLINE } from "@/components/Brand";

type HeroProps = {
  isAuthenticated: boolean;
};

const heroMetrics = [
  { label: "Applications in one board", value: "Kanban" },
  { label: "Resume feedback loop", value: "AI-guided" },
  { label: "Progress visibility", value: "Live insights" },
];

export function Hero({ isAuthenticated }: HeroProps) {
  const primaryAction = isAuthenticated
    ? { href: "/dashboard", label: "Go to Dashboard" }
    : { href: "/auth/login", label: "Get Started" };

  return (
    <section className="pt-12 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300">
            AI-first job search workflow
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
            {BRAND_NAME}
          </h1>
          <p className="mt-4 text-xl font-medium text-zinc-700 dark:text-zinc-300 sm:text-2xl">
            {BRAND_TAGLINE}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Track applications, optimize your resume, and land jobs faster.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={primaryAction.href}
              className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {primaryAction.label}
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              Explore Features
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <article
                key={metric.label}
                className="rounded-2xl border border-zinc-200/80 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/75"
              >
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{metric.label}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-zinc-900/5 blur-2xl dark:bg-emerald-500/10" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                  Workflow snapshot
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                  Keep job search momentum in one place.
                </h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                Live
              </span>
            </div>

            <div className="mt-8 space-y-4">
              <article className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      Job Tracker
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      Move roles from applied to interview without losing context.
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm dark:bg-zinc-800 dark:text-zinc-200">
                    Kanban
                  </span>
                </div>
              </article>

              <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/85">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  Resume Fit Score
                </p>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 via-lime-400 to-amber-300" />
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
                  <span>Keywords aligned</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">76%</span>
                </div>
              </article>

              <article className="grid gap-4 rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-white/80">Dashboard Analytics</p>
                  <p className="mt-2 text-3xl font-semibold">12</p>
                  <p className="mt-1 text-sm text-zinc-300">
                    Active applications tracked this month
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm font-semibold text-white/80">Next move</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-200">
                    Surface stalled roles early, tighten your resume, and apply with clearer
                    feedback.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
