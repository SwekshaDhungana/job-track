import Link from "next/link";

import { Brand } from "@/components/Brand";
import { CTA } from "@/components/landing/CTA";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getAuthSession } from "@/lib/auth/session";

const workflowSteps = [
  {
    title: "Add jobs",
    description:
      "Capture each role once and keep every application stage organized in a clear board.",
  },
  {
    title: "Analyze resume",
    description:
      "Run your resume against a target job description to surface fit gaps and missing keywords.",
  },
  {
    title: "Improve and apply",
    description:
      "Use the feedback loop to refine your materials and apply with stronger positioning.",
  },
];

export default async function HomePage() {
  const session = await getAuthSession();
  const isAuthenticated = Boolean(session?.user);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f5f5f4_0%,#ffffff_18%,#f8fafc_100%)] text-zinc-950 dark:bg-[linear-gradient(180deg,#09090b_0%,#111827_22%,#09090b_100%)] dark:text-zinc-50">
      <div className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.98),rgba(245,245,244,0.92)_36%,rgba(167,243,208,0.26)_68%,rgba(255,255,255,0)_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(39,39,42,0.96),rgba(9,9,11,0.94)_32%,rgba(16,185,129,0.12)_64%,rgba(9,9,11,0)_100%)]" />
        <div className="absolute right-0 top-12 -z-10 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10" />
        <div className="absolute left-12 top-24 -z-10 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl dark:bg-sky-500/10" />

        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 lg:px-2 lg:pb-14">
          <header className="flex flex-col items-stretch gap-4 rounded-3xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:rounded-full dark:border-white/10 dark:bg-zinc-950/80">
            <Brand className="space-y-0" titleClassName="text-base sm:text-lg" />
            <nav className="flex w-full flex-col items-stretch gap-3 text-sm font-medium text-zinc-600 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center dark:text-zinc-300">
              <Link
                href="#features"
                className="inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-center transition hover:bg-zinc-100 hover:text-zinc-900 sm:w-auto dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-center transition hover:bg-zinc-100 hover:text-zinc-900 sm:w-auto dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                How It Works
              </Link>
              <ThemeToggle className="w-full sm:w-auto" />
              <Link
                href={isAuthenticated ? "/dashboard" : "/auth"}
                className="inline-flex w-full items-center justify-center rounded-full border border-zinc-300 bg-white px-4 py-2 text-center text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-50 sm:w-auto dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                {isAuthenticated ? "Dashboard" : "Sign in"}
              </Link>
            </nav>
          </header>

          <Hero isAuthenticated={isAuthenticated} />
        </div>
      </div>

      <Features />

      <section id="how-it-works" className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
              How it works
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              A tighter loop from application tracking to resume improvement.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {workflowSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA isAuthenticated={isAuthenticated} />
    </main>
  );
}
