"use client";

import { useMemo, useState } from "react";

import { JOB_STATUS_ORDER } from "@/lib/jobs/constants";
import type { CreateJobInput, JobDto, UpdateJobInput } from "@/types/job";

type JobFormProps = {
  isOpen: boolean;
  mode: "create" | "edit";
  initialJob: JobDto | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (values: CreateJobInput | UpdateJobInput) => Promise<void>;
};

type FormState = {
  company: string;
  role: string;
  status: JobDto["status"];
  notes: string;
};

const MAX_COMPANY_LENGTH = 120;
const MAX_ROLE_LENGTH = 120;
const MAX_NOTES_LENGTH = 2000;

const defaultFormState: FormState = {
  company: "",
  role: "",
  status: "Applied",
  notes: "",
};

const buildInitialFormState = (mode: "create" | "edit", job: JobDto | null): FormState => {
  if (mode === "edit" && job) {
    return {
      company: job.company,
      role: job.role,
      status: job.status,
      notes: job.notes ?? "",
    };
  }

  return defaultFormState;
};

export function JobFormModal({
  isOpen,
  mode,
  initialJob,
  isSubmitting,
  onClose,
  onSubmit,
}: JobFormProps) {
  const [formState, setFormState] = useState<FormState>(() =>
    buildInitialFormState(mode, initialJob),
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const title = useMemo(() => (mode === "create" ? "Add Job" : "Edit Job"), [mode]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
        <header className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-md border border-zinc-200 px-2 py-1 text-sm text-zinc-600 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Close
          </button>
        </header>

        <form
          className="mt-5 space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setErrorMessage(null);

            const company = formState.company.trim();
            const role = formState.role.trim();

            if (!company || !role) {
              setErrorMessage("Company and role are required.");
              return;
            }

            if (company.length > MAX_COMPANY_LENGTH || role.length > MAX_ROLE_LENGTH) {
              setErrorMessage("Company and role must be 120 characters or fewer.");
              return;
            }

            if (formState.notes.length > MAX_NOTES_LENGTH) {
              setErrorMessage("Notes must be 2000 characters or fewer.");
              return;
            }

            const payload: CreateJobInput | UpdateJobInput = {
              company,
              role,
              status: formState.status,
              notes: formState.notes.trim() || null,
            };

            try {
              await onSubmit(payload);
            } catch (error) {
              setErrorMessage(error instanceof Error ? error.message : "Failed to save job.");
            }
          }}
        >
          <div>
            <label
              className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
              htmlFor="job-company"
            >
              Company
            </label>
            <input
              id="job-company"
              value={formState.company}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, company: event.target.value }))
              }
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 transition focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-600"
              placeholder="e.g. Tesla, Google, Amazon"
              maxLength={MAX_COMPANY_LENGTH}
              required
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
              htmlFor="job-role"
            >
              Role
            </label>
            <input
              id="job-role"
              value={formState.role}
              onChange={(event) => setFormState((prev) => ({ ...prev, role: event.target.value }))}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 transition focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-600"
              placeholder="Frontend Engineer"
              maxLength={MAX_ROLE_LENGTH}
              required
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
              htmlFor="job-status"
            >
              Status
            </label>
            <select
              id="job-status"
              value={formState.status}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  status: event.target.value as JobDto["status"],
                }))
              }
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 transition focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-600"
            >
              {JOB_STATUS_ORDER.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
              htmlFor="job-notes"
            >
              Notes
            </label>
            <textarea
              id="job-notes"
              value={formState.notes}
              onChange={(event) => setFormState((prev) => ({ ...prev, notes: event.target.value }))}
              className="h-24 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-zinc-400 transition focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-600"
              placeholder="Application details, contacts, reminders..."
              maxLength={MAX_NOTES_LENGTH}
            />
            <p className="mt-1 text-right text-xs text-zinc-500 dark:text-zinc-400">
              {formState.notes.length}/{MAX_NOTES_LENGTH}
            </p>
          </div>

          {errorMessage ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
              {errorMessage}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              {isSubmitting ? "Saving..." : mode === "create" ? "Add Job" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
