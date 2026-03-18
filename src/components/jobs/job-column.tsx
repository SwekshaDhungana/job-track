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
      className={`min-h-[20rem] rounded-2xl border bg-white/80 p-4 transition ${
        isActiveDropTarget ? "border-zinc-400 ring-2 ring-zinc-200" : "border-zinc-200"
      }`}
    >
      <header className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
        <span className={`rounded-md border px-2 py-1 text-xs font-medium ${JOB_STATUS_THEME[status]}`}>
          {jobs.length}
        </span>
      </header>

      <div className="space-y-3">
        {jobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-4 text-center text-xs text-zinc-500">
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
