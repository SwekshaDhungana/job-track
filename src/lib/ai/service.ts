import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

import { MockResumeAnalyzer } from "@/lib/ai/mock-analyzer";
import { OpenAiResumeAnalyzer } from "@/lib/ai/openai-analyzer";

type ResumeAnalyzer = {
  analyze: (input: AnalyzeInput) => Promise<AnalyzeResult>;
};

const defaultModel = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

const createAnalyzer = (): ResumeAnalyzer => {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (!apiKey) {
    return new MockResumeAnalyzer();
  }

  return new OpenAiResumeAnalyzer(apiKey, defaultModel);
};

export const analyzeResumeAgainstJobDescription = async (
  input: AnalyzeInput,
): Promise<AnalyzeResult> => {
  const analyzer = createAnalyzer();
  return analyzer.analyze(input);
};
