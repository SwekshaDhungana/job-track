"use client";

import type { FormEvent } from "react";

export type AnalyzeFormValues = {
  resumeText: string;
  jobDescription: string;
};

type AnalyzeFormProps = {
  values: AnalyzeFormValues;
  isSubmitting: boolean;
  onChange: (field: keyof AnalyzeFormValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AnalyzeForm({ values, isSubmitting, onChange, onSubmit }: AnalyzeFormProps) {
  return (
    <form
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-6"
      onSubmit={onSubmit}
      noValidate
    >
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Analyze Resume Fit
        </h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Paste your resume and target job description to get match insights.
        </p>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <label
            htmlFor="resume-text"
            className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Resume Text
          </label>
          <textarea
            id="resume-text"
            name="resumeText"
            rows={10}
            required
            maxLength={20000}
            disabled={isSubmitting}
            value={values.resumeText}
            onChange={(event) => {
              onChange("resumeText", event.target.value);
            }}
            placeholder="Paste your full resume text..."
            className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 dark:focus:ring-zinc-700 dark:disabled:bg-zinc-900"
          />
        </div>

        <div>
          <label
            htmlFor="job-description"
            className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Job Description
          </label>
          <textarea
            id="job-description"
            name="jobDescription"
            rows={10}
            required
            maxLength={20000}
            disabled={isSubmitting}
            value={values.jobDescription}
            onChange={(event) => {
              onChange("jobDescription", event.target.value);
            }}
            placeholder="Paste the job description you are applying for..."
            className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 dark:focus:ring-zinc-700 dark:disabled:bg-zinc-900"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-w-28 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-500 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-300"
        >
          {isSubmitting ? "Analyzing..." : "Analyze"}
        </button>
      </div>
    </form>
  );
}
