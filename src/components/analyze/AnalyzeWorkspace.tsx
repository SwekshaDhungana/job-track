"use client";

import { useState, type FormEvent } from "react";

import { AnalyzeForm, type AnalyzeFormValues } from "@/components/analyze/AnalyzeForm";
import { AnalyzeResult } from "@/components/analyze/AnalyzeResult";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";
import type { AnalyzeResult as AnalyzeResultType } from "@/types/analyze";

const INITIAL_VALUES: AnalyzeFormValues = {
  resumeText: "",
  jobDescription: "",
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const isStringArray = (value: unknown): value is string[] => {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
};

const isAnalyzeResult = (value: unknown): value is AnalyzeResultType => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.matchScore === "number" &&
    Number.isFinite(value.matchScore) &&
    value.matchScore >= 0 &&
    value.matchScore <= 100 &&
    isStringArray(value.missingKeywords) &&
    isStringArray(value.improvementSuggestions)
  );
};

const getApiErrorMessage = (payload: unknown): string | null => {
  if (!isRecord(payload) || payload.ok !== false || !isRecord(payload.error)) {
    return null;
  }

  return typeof payload.error.message === "string" ? payload.error.message : null;
};

const getAnalyzeResult = (payload: unknown): AnalyzeResultType | null => {
  if (!isRecord(payload) || payload.ok !== true || !isAnalyzeResult(payload.data)) {
    return null;
  }

  return payload.data;
};

export function AnalyzeWorkspace() {
  const [values, setValues] = useState<AnalyzeFormValues>(INITIAL_VALUES);
  const [result, setResult] = useState<AnalyzeResultType | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field: keyof AnalyzeFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      resumeText: values.resumeText.trim(),
      jobDescription: values.jobDescription.trim(),
    };

    if (!payload.resumeText || !payload.jobDescription) {
      setErrorMessage("Resume text and job description are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data: unknown = null;

      try {
        data = (await response.json()) as ApiSuccessResponse<AnalyzeResultType> | ApiErrorResponse;
      } catch {
        data = null;
      }

      if (!response.ok) {
        throw new Error(
          getApiErrorMessage(data) ?? "Failed to analyze resume against this job description.",
        );
      }

      const analysis = getAnalyzeResult(data);

      if (!analysis) {
        throw new Error("Received an unexpected response from the analyzer API.");
      }

      setResult(analysis);
    } catch (error) {
      setResult(null);
      setErrorMessage(error instanceof Error ? error.message : "Failed to analyze resume.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <div className="space-y-4">
        <AnalyzeForm
          values={values}
          isSubmitting={isSubmitting}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
        />

        {errorMessage ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            {errorMessage}
          </div>
        ) : null}
      </div>

      <div>
        {isSubmitting ? (
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-6">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Analyzing content...
            </p>
            <div className="mt-4 space-y-3">
              <div className="h-3 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-3 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          </section>
        ) : result ? (
          <AnalyzeResult result={result} />
        ) : (
          <section className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center dark:border-zinc-700 dark:bg-zinc-900/70">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              No analysis yet
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Submit resume text and a job description to generate your match report.
            </p>
          </section>
        )}
      </div>
    </section>
  );
}
