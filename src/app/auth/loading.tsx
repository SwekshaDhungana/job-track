export default function AuthLoading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
      <section className="w-full max-w-md animate-pulse rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="h-7 w-40 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="mt-3 h-4 w-56 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="mt-6 space-y-4">
          <div className="h-10 rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="h-10 rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="h-10 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </section>
    </main>
  );
}
