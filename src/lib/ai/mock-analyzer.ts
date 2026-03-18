import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

type ResumeAnalyzer = {
  analyze: (input: AnalyzeInput) => Promise<AnalyzeResult>;
};

const STOP_WORDS = new Set([
  "with",
  "from",
  "that",
  "this",
  "have",
  "will",
  "your",
  "you",
  "and",
  "the",
  "for",
  "our",
  "are",
  "using",
  "years",
  "experience",
  "role",
  "team",
]);

const extractKeywords = (text: string): string[] => {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 4 && !STOP_WORDS.has(word));

  return Array.from(new Set(words));
};

export class MockResumeAnalyzer implements ResumeAnalyzer {
  async analyze(input: AnalyzeInput): Promise<AnalyzeResult> {
    const resumeKeywords = new Set(extractKeywords(input.resumeText));
    const descriptionKeywords = extractKeywords(input.jobDescription);

    const missingKeywords = descriptionKeywords
      .filter((keyword) => !resumeKeywords.has(keyword))
      .slice(0, 8);

    const rawScore = 100 - missingKeywords.length * 9;
    const matchScore = Math.max(35, Math.min(100, rawScore));

    const improvementSuggestions = [
      missingKeywords.length
        ? `Highlight direct experience with: ${missingKeywords.slice(0, 3).join(", ")}.`
        : "Emphasize quantified impact tied to the role requirements.",
      "Tailor the summary to match the job scope and seniority expectations.",
      "Add 2-3 bullet points showing measurable outcomes relevant to this role.",
    ];

    return {
      matchScore,
      missingKeywords,
      improvementSuggestions,
    };
  }
}
