import { JobCard } from "@/components/jobs/job-card";
import { JOB_STATUS_THEME } from "@/lib/jobs/constants";
import type { JobDto } from "@/types/job";

type JobColumnProps = {
  status: JobDto["status"];
  title: string;
  jobs: JobDto[];
  isActiveDropTarget: boolean;
  onDragOver: (status: JobDto["status"]) => void;
  onDragLeave: () => void;
  onDrop: (status: JobDto["status"]) => void;
  onEdit: (job: JobDto) => void;
  onDelete: (job: JobDto) => void;
  onDragStart: (jobId: string) => void;
  onDragEnd: () => void;
  pendingJobIds: Set<string>;
};

export function JobColumn({
  status,
  title,
  jobs,
  isActiveDropTarget,
  onDragOver,
  onDragLeave,
  onDrop,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
  pendingJobIds,
}: JobColumnProps) {
  return (
    <section
      onDragOver={(event) => {
        event.preventDefault();
        onDragOver(status);
      }}
      onDragLeave={onDragLeave}
      onDrop={(event) => {
        event.preventDefault();
        onDrop(status);
      }}
      className={`min-h-[20rem] rounded-2xl border bg-white/80 p-4 transition dark:bg-zinc-900/70 ${
        isActiveDropTarget
          ? "border-zinc-400 ring-2 ring-zinc-200 dark:border-zinc-500 dark:ring-zinc-700"
          : "border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <header className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
        <span
          className={`rounded-md border px-2 py-1 text-xs font-medium ${JOB_STATUS_THEME[status]}`}
        >
          {jobs.length}
        </span>
      </header>

      <div className="space-y-3">
        {jobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-4 text-center text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
            Drop a job here
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isPending={pendingJobIds.has(job.id)}
              onEdit={onEdit}
              onDelete={onDelete}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </section>
  );
}
