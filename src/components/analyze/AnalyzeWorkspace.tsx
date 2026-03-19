"use client";

import { useState, type FormEvent } from "react";

import { AnalyzeForm, type AnalyzeFormValues } from "@/components/analyze/AnalyzeForm";
import { AnalyzeResult } from "@/components/analyze/AnalyzeResult";
import { MAX_ANALYZE_TEXT_LENGTH } from "@/lib/ai/constants";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/types/api";
import type { AnalyzeResult as AnalyzeResultType } from "@/types/analyze";

const INITIAL_VALUES: AnalyzeFormValues = {
  resumeText: "",
  jobDescription: "",
};

type UploadResumeResponse = {
  text: string;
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

const getUploadedResumeText = (payload: unknown): string | null => {
  if (!isRecord(payload)) {
    return null;
  }

  return typeof payload.text === "string" ? payload.text : null;
};

export function AnalyzeWorkspace() {
  const [values, setValues] = useState<AnalyzeFormValues>(INITIAL_VALUES);
  const [result, setResult] = useState<AnalyzeResultType | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [uploadedResumeName, setUploadedResumeName] = useState<string | null>(null);
  const [resumeUploadErrorMessage, setResumeUploadErrorMessage] = useState<string | null>(null);
  const [resumeUploadSuccessMessage, setResumeUploadSuccessMessage] = useState<string | null>(null);

  const handleFieldChange = (field: keyof AnalyzeFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleResumeFileSelect = async (file: File | null) => {
    if (!file) {
      return;
    }

    setIsUploadingResume(true);
    setResumeUploadErrorMessage(null);
    setResumeUploadSuccessMessage(null);
    setErrorMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      let data: unknown = null;

      try {
        data = (await response.json()) as UploadResumeResponse | ApiErrorResponse;
      } catch {
        data = null;
      }

      if (!response.ok) {
        throw new Error(getApiErrorMessage(data) ?? "Failed to extract text from this resume PDF.");
      }

      const extractedText = getUploadedResumeText(data);

      if (!extractedText) {
        throw new Error("Received an unexpected response from the resume upload API.");
      }

      const needsTrim = extractedText.length > MAX_ANALYZE_TEXT_LENGTH;
      const nextResumeText = needsTrim
        ? extractedText.slice(0, MAX_ANALYZE_TEXT_LENGTH).trimEnd()
        : extractedText;

      setValues((previous) => ({
        ...previous,
        resumeText: nextResumeText,
      }));
      setResult(null);
      setUploadedResumeName(file.name);
      setResumeUploadSuccessMessage(
        needsTrim
          ? `Text extracted from ${file.name}. It was trimmed to ${MAX_ANALYZE_TEXT_LENGTH.toLocaleString()} characters to fit the analyzer.`
          : `Text extracted from ${file.name}. Review it and click Analyze when ready.`,
      );
    } catch (error) {
      setResumeUploadErrorMessage(
        error instanceof Error ? error.message : "Failed to extract resume text from this PDF.",
      );
    } finally {
      setIsUploadingResume(false);
    }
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
          isUploadingResume={isUploadingResume}
          uploadedResumeName={uploadedResumeName}
          resumeUploadErrorMessage={resumeUploadErrorMessage}
          resumeUploadSuccessMessage={resumeUploadSuccessMessage}
          onChange={handleFieldChange}
          onResumeFileSelect={handleResumeFileSelect}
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
