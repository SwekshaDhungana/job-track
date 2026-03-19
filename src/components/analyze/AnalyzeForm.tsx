"use client";

import type { ChangeEvent, FormEvent } from "react";

import { MAX_ANALYZE_TEXT_LENGTH } from "@/lib/ai/constants";

export type AnalyzeFormValues = {
  resumeText: string;
  jobDescription: string;
};

type AnalyzeFormProps = {
  values: AnalyzeFormValues;
  isSubmitting: boolean;
  isUploadingResume: boolean;
  uploadedResumeName: string | null;
  resumeUploadErrorMessage: string | null;
  resumeUploadSuccessMessage: string | null;
  onChange: (field: keyof AnalyzeFormValues, value: string) => void;
  onResumeFileSelect: (file: File | null) => void | Promise<void>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AnalyzeForm({
  values,
  isSubmitting,
  isUploadingResume,
  uploadedResumeName,
  resumeUploadErrorMessage,
  resumeUploadSuccessMessage,
  onChange,
  onResumeFileSelect,
  onSubmit,
}: AnalyzeFormProps) {
  const isBusy = isSubmitting || isUploadingResume;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    void onResumeFileSelect(file);
    event.target.value = "";
  };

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
          Paste your resume, or upload a PDF resume to extract text automatically.
        </p>
      </div>

      <div className="mt-5 space-y-5">
        <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50/80 p-4 dark:border-zinc-700 dark:bg-zinc-950/70">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Resume PDF</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Upload a PDF file up to 5MB. We&apos;ll extract the text and fill the resume field
                for you.
              </p>
            </div>
            <label
              htmlFor="resume-file"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {uploadedResumeName ? "Upload another PDF" : "Choose PDF"}
            </label>
          </div>

          <input
            id="resume-file"
            type="file"
            accept=".pdf,application/pdf"
            disabled={isBusy}
            onChange={handleFileChange}
            className="sr-only"
          />

          <div className="mt-3 space-y-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {uploadedResumeName ? `Selected file: ${uploadedResumeName}` : "No PDF uploaded yet."}
            </p>

            {isUploadingResume ? (
              <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-100" />
                Extracting text from PDF...
              </div>
            ) : null}

            {resumeUploadSuccessMessage ? (
              <p className="text-sm text-emerald-700 dark:text-emerald-300">
                {resumeUploadSuccessMessage}
              </p>
            ) : null}

            {resumeUploadErrorMessage ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                {resumeUploadErrorMessage}
              </p>
            ) : null}
          </div>
        </div>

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
            maxLength={MAX_ANALYZE_TEXT_LENGTH}
            disabled={isBusy}
            value={values.resumeText}
            onChange={(event) => {
              onChange("resumeText", event.target.value);
            }}
            placeholder="Paste your full resume text..."
            className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 dark:focus:ring-zinc-700 dark:disabled:bg-zinc-900"
          />
          <p className="mt-1 text-right text-xs text-zinc-500 dark:text-zinc-400">
            {values.resumeText.length}/{MAX_ANALYZE_TEXT_LENGTH}
          </p>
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
            maxLength={MAX_ANALYZE_TEXT_LENGTH}
            disabled={isBusy}
            value={values.jobDescription}
            onChange={(event) => {
              onChange("jobDescription", event.target.value);
            }}
            placeholder="Paste the job description you are applying for..."
            className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300 dark:focus:ring-zinc-700 dark:disabled:bg-zinc-900"
          />
          <p className="mt-1 text-right text-xs text-zinc-500 dark:text-zinc-400">
            {values.jobDescription.length}/{MAX_ANALYZE_TEXT_LENGTH}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isBusy}
          className="inline-flex min-w-28 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-500 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-300"
        >
          {isSubmitting ? "Analyzing..." : isUploadingResume ? "Uploading..." : "Analyze"}
        </button>
      </div>
    </form>
  );
}
