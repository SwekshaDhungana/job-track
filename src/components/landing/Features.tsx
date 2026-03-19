const features = [
  {
    name: "Job Tracker",
    description:
      "Manage every opportunity in a clean Kanban board so applications never disappear into spreadsheets.",
  },
  {
    name: "AI Resume Analyzer",
    description:
      "Compare your resume against target roles and get focused suggestions before you apply.",
  },
  {
    name: "Dashboard Analytics",
    description:
      "Monitor pipeline health, interviews, offers, and trends with live metrics that stay actionable.",
  },
  {
    name: "Secure Authentication",
    description:
      "Use account-based access so your job search data stays private and available when you need it.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
            Features
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            A focused stack for modern job searching.
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Jobora combines tracking, resume feedback, and reporting in one workflow built for
            consistent execution.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={feature.name}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {feature.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
