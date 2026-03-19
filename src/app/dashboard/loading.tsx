export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside className="w-full border-b border-zinc-200 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950 lg:min-h-screen lg:w-72 lg:border-r lg:border-b-0">
          <div className="animate-pulse">
            <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="mt-2 h-6 w-36 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="mt-6 space-y-2">
              <div className="h-9 rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-9 rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-9 rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          </div>
        </aside>

        <section className="flex-1 px-6 py-8 lg:px-8 lg:py-10">
          <div className="animate-pulse space-y-4">
            <div className="h-7 w-64 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-96 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-28 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/80"
                />
              ))}
            </div>
            <div className="grid gap-4 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-56 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/80"
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
