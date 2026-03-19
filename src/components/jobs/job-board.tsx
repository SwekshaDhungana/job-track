"use client";

import { useEffect, useMemo, useState } from "react";

import { JobFilters, type JobStatusFilter } from "@/components/jobs/JobFilters";
import { JobColumn } from "@/components/jobs/job-column";
import { JobFormModal } from "@/components/jobs/job-form-modal";
import { createJob, deleteJob, fetchJobs, subscribeToJobs, updateJob } from "@/lib/jobs/client";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<JobStatusFilter>("All");

  const [draggingJobId, setDraggingJobId] = useState<string | null>(null);
  const [activeDropStatus, setActiveDropStatus] = useState<JobDto["status"] | null>(null);
  const [pendingJobIds, setPendingJobIds] = useState<Set<string>>(new Set());

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editingJob, setEditingJob] = useState<JobDto | null>(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [mutationMessage, setMutationMessage] = useState<string | null>(null);

  const loadJobs = async (forceRefresh = false) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const nextJobs = await fetchJobs({ forceRefresh });
      setJobs(nextJobs);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load jobs.";
      setErrorMessage(message);
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = subscribeToJobs((nextJobs) => {
      if (isMounted) {
        setJobs(nextJobs);
      }
    });

    void loadJobs();

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesStatus = statusFilter === "All" || job.status === statusFilter;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        job.company.toLowerCase().includes(normalizedQuery) ||
        job.role.toLowerCase().includes(normalizedQuery);

      return matchesStatus && matchesSearch;
    });
  }, [jobs, searchQuery, statusFilter]);

  const groupedJobs = useMemo(() => {
    const grouped = createEmptyGroups();

    for (const job of filteredJobs) {
      grouped[job.status].push(job);
    }

    for (const status of JOB_STATUS_ORDER) {
      grouped[status].sort((left, right) => {
        return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
      });
    }

    return grouped;
  }, [filteredJobs]);

  const visibleStatuses = useMemo(() => {
    return statusFilter === "All" ? JOB_STATUS_ORDER : [statusFilter];
  }, [statusFilter]);

  const boardGridClassName =
    visibleStatuses.length === 1 ? "mt-5 grid gap-4" : "mt-5 grid gap-4 xl:grid-cols-4";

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

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
  };

  const handleFormSubmit = async (input: CreateJobInput | UpdateJobInput) => {
    setIsSubmittingForm(true);
    setMutationMessage(null);

    try {
      if (formMode === "create") {
        await createJob(input as CreateJobInput);
      } else if (editingJob) {
        await updateJob(editingJob.id, input as UpdateJobInput);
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
      await updateJob(draggedJob.id, { status: nextStatus });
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
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Job Tracker</h3>
        </header>
        <div className="grid gap-4 xl:grid-cols-4">
          {JOB_STATUS_ORDER.map((status) => (
            <div
              key={status}
              className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="mt-4 h-24 rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 dark:border-red-900/60 dark:bg-red-950/40">
        <p className="text-sm font-medium text-red-700 dark:text-red-300">{errorMessage}</p>
        <button
          type="button"
          className="mt-3 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-500"
          onClick={() => {
            void loadJobs(true);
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
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Job Tracker</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Drag cards between columns to update application status.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Add Job
        </button>
      </header>

      <JobFilters
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        resultsCount={filteredJobs.length}
        totalCount={jobs.length}
        onSearchChange={setSearchQuery}
        onStatusFilterChange={setStatusFilter}
      />

      {mutationMessage ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {mutationMessage}
        </p>
      ) : null}

      {jobs.length === 0 ? (
        <section className="mt-5 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900/70">
          <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            No jobs tracked yet
          </h4>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Add your first application to start organizing your pipeline.
          </p>
          <button
            type="button"
            onClick={openCreateForm}
            className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Add your first job
          </button>
        </section>
      ) : filteredJobs.length === 0 ? (
        <section className="mt-5 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900/70">
          <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            No jobs match your filters
          </h4>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Try a different company, role, or status to broaden your results.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Clear filters
          </button>
        </section>
      ) : (
        <div className={boardGridClassName}>
          {visibleStatuses.map((status) => (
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
      )}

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
