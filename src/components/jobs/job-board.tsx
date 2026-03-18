"use client";

import { useEffect, useMemo, useState } from "react";

import { JobColumn } from "@/components/jobs/job-column";
import { JobFormModal } from "@/components/jobs/job-form-modal";
import { createJob, deleteJob, fetchJobs, updateJob } from "@/lib/jobs/client";
import { JOB_STATUS_LABEL, JOB_STATUS_ORDER } from "@/lib/jobs/constants";
import type { CreateJobInput, JobDto, UpdateJobInput } from "@/types/job";

type GroupedJobs = Record<JobDto["status"], JobDto[]>;

const createEmptyGroups = (): GroupedJobs => ({
  Applied: [],
  Interview: [],
  Rejected: [],
  Offer: [],
});

export function JobBoard() {
  const [jobs, setJobs] = useState<JobDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [draggingJobId, setDraggingJobId] = useState<string | null>(null);
  const [activeDropStatus, setActiveDropStatus] = useState<JobDto["status"] | null>(null);
  const [pendingJobIds, setPendingJobIds] = useState<Set<string>>(new Set());

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editingJob, setEditingJob] = useState<JobDto | null>(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [mutationMessage, setMutationMessage] = useState<string | null>(null);

  const loadJobs = async (signal: AbortSignal) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const nextJobs = await fetchJobs(signal);
      setJobs(nextJobs);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      const message = error instanceof Error ? error.message : "Failed to load jobs.";
      setErrorMessage(message);
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    void loadJobs(controller.signal);

    return () => {
      controller.abort();
    };
  }, []);

  const groupedJobs = useMemo(() => {
    const grouped = createEmptyGroups();

    for (const job of jobs) {
      grouped[job.status].push(job);
    }

    for (const status of JOB_STATUS_ORDER) {
      grouped[status].sort((left, right) => {
        return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
      });
    }

    return grouped;
  }, [jobs]);

  const markJobPending = (jobId: string, pending: boolean) => {
    setPendingJobIds((previous) => {
      const next = new Set(previous);

      if (pending) {
        next.add(jobId);
      } else {
        next.delete(jobId);
      }

      return next;
    });
  };

  const openCreateForm = () => {
    setFormMode("create");
    setEditingJob(null);
    setIsFormOpen(true);
    setMutationMessage(null);
  };

  const openEditForm = (job: JobDto) => {
    setFormMode("edit");
    setEditingJob(job);
    setIsFormOpen(true);
    setMutationMessage(null);
  };

  const closeForm = () => {
    if (isSubmittingForm) {
      return;
    }

    setIsFormOpen(false);
  };

  const handleFormSubmit = async (input: CreateJobInput | UpdateJobInput) => {
    setIsSubmittingForm(true);
    setMutationMessage(null);

    try {
      if (formMode === "create") {
        const created = await createJob(input as CreateJobInput);
        setJobs((previous) => [created, ...previous]);
      } else if (editingJob) {
        const updated = await updateJob(editingJob.id, input as UpdateJobInput);
        setJobs((previous) => previous.map((job) => (job.id === editingJob.id ? updated : job)));
      }

      setIsFormOpen(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save job.";
      setMutationMessage(message);
      throw new Error(message);
    } finally {
      setIsSubmittingForm(false);
    }
  };

  const handleDelete = async (job: JobDto) => {
    const confirmed = window.confirm(`Delete ${job.role} at ${job.company}?`);

    if (!confirmed) {
      return;
    }

    setMutationMessage(null);
    markJobPending(job.id, true);

    try {
      await deleteJob(job.id);
      setJobs((previous) => previous.filter((item) => item.id !== job.id));
    } catch (error) {
      setMutationMessage(error instanceof Error ? error.message : "Failed to delete job.");
    } finally {
      markJobPending(job.id, false);
    }
  };

  const handleDropToStatus = async (nextStatus: JobDto["status"]) => {
    if (!draggingJobId) {
      return;
    }

    const draggedJob = jobs.find((job) => job.id === draggingJobId);
    setActiveDropStatus(null);

    if (!draggedJob || draggedJob.status === nextStatus || pendingJobIds.has(draggedJob.id)) {
      setDraggingJobId(null);
      return;
    }

    const previousJobs = jobs;
    const optimisticJobs = jobs.map((job) =>
      job.id === draggedJob.id
        ? {
            ...job,
            status: nextStatus,
          }
        : job,
    );

    setJobs(optimisticJobs);
    setDraggingJobId(null);
    setMutationMessage(null);
    markJobPending(draggedJob.id, true);

    try {
      const updated = await updateJob(draggedJob.id, { status: nextStatus });
      setJobs((current) => current.map((job) => (job.id === updated.id ? updated : job)));
    } catch (error) {
      setJobs(previousJobs);
      setMutationMessage(error instanceof Error ? error.message : "Failed to move job.");
    } finally {
      markJobPending(draggedJob.id, false);
    }
  };

  if (isLoading) {
    return (
      <section className="mt-8 space-y-4">
        <header className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-zinc-900">Job Tracker</h3>
        </header>
        <div className="grid gap-4 xl:grid-cols-4">
          {JOB_STATUS_ORDER.map((status) => (
            <div key={status} className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-4">
              <div className="h-4 w-24 rounded bg-zinc-200" />
              <div className="mt-4 h-24 rounded bg-zinc-100" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5">
        <p className="text-sm font-medium text-red-700">{errorMessage}</p>
        <button
          type="button"
          className="mt-3 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-500"
          onClick={() => {
            const controller = new AbortController();
            void loadJobs(controller.signal);
          }}
        >
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">Job Tracker</h3>
          <p className="text-sm text-zinc-600">Drag cards between columns to update application status.</p>
        </div>
        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          Add Job
        </button>
      </header>

      {mutationMessage ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {mutationMessage}
        </p>
      ) : null}

      <div className="mt-5 grid gap-4 xl:grid-cols-4">
        {JOB_STATUS_ORDER.map((status) => (
          <JobColumn
            key={status}
            status={status}
            title={JOB_STATUS_LABEL[status]}
            jobs={groupedJobs[status]}
            isActiveDropTarget={activeDropStatus === status}
            onDragOver={setActiveDropStatus}
            onDragLeave={() => setActiveDropStatus(null)}
            onDrop={handleDropToStatus}
            onEdit={openEditForm}
            onDelete={handleDelete}
            onDragStart={setDraggingJobId}
            onDragEnd={() => {
              setDraggingJobId(null);
              setActiveDropStatus(null);
            }}
            pendingJobIds={pendingJobIds}
          />
        ))}
      </div>

      <JobFormModal
        key={`${formMode}-${editingJob?.id ?? "new"}-${isFormOpen ? "open" : "closed"}`}
        isOpen={isFormOpen}
        mode={formMode}
        initialJob={editingJob}
        isSubmitting={isSubmittingForm}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />
    </section>
  );
}
