import Link from "next/link";

type CTAProps = {
  isAuthenticated: boolean;
};

export function CTA({ isAuthenticated }: CTAProps) {
  const action = isAuthenticated
    ? { href: "/dashboard", label: "Go to Dashboard" }
    : { href: "/auth/login", label: "Get Started" };

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-950 px-6 py-16 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(163,230,53,0.24),rgba(24,24,27,0)_45%)] dark:bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.2),rgba(24,24,27,0)_45%)]" />
          <div className="absolute -left-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl text-center text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-300">
              Ready to move faster?
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Build a tighter application workflow and make every resume iteration count.
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              Start with Jobora and keep your applications, resume feedback, and momentum in one
              place.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href={action.href}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100 dark:bg-zinc-100 dark:hover:bg-zinc-200"
              >
                {action.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
