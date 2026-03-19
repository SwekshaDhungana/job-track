import { JOB_STATUS_THEME } from "@/lib/jobs/constants";
import type { JobDto } from "@/types/job";

type JobCardProps = {
  job: JobDto;
  isPending: boolean;
  onEdit: (job: JobDto) => void;
  onDelete: (job: JobDto) => void;
  onDragStart: (jobId: string) => void;
  onDragEnd: () => void;
};

export function JobCard({
  job,
  isPending,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}: JobCardProps) {
  return (
    <article
      draggable={!isPending}
      onDragStart={() => onDragStart(job.id)}
      onDragEnd={onDragEnd}
      className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{job.role}</h4>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{job.company}</p>
        </div>
        <span
          className={`rounded-md border px-2 py-1 text-xs font-medium ${JOB_STATUS_THEME[job.status]}`}
        >
          {job.status}
        </span>
      </div>

      {job.notes ? (
        <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{job.notes}</p>
      ) : null}

      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Added {new Date(job.createdAt).toLocaleDateString()}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(job)}
            disabled={isPending}
            className="rounded-md border border-zinc-300 px-2 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(job)}
            disabled={isPending}
            className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/60 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
