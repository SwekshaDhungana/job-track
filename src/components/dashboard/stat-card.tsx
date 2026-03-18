type StatCardProps = {
  label: string;
  value: string;
  caption: string;
};

export function StatCard({ label, value, caption }: StatCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-zinc-900">{value}</p>
      <p className="mt-2 text-sm text-zinc-600">{caption}</p>
    </article>
  );
}
