import { env } from "@/lib/env";
import { MockResumeAnalyzer } from "@/lib/ai/mock-analyzer";
import { OpenAiResumeAnalyzer } from "@/lib/ai/openai-analyzer";
import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

type ResumeAnalyzer = {
  analyze: (input: AnalyzeInput) => Promise<AnalyzeResult>;
};

const mockAnalyzer = new MockResumeAnalyzer();
const openAiAnalyzer = env.OPENAI_API_KEY
  ? new OpenAiResumeAnalyzer(env.OPENAI_API_KEY, env.OPENAI_MODEL)
  : null;

const getAnalyzer = (): ResumeAnalyzer => {
  return openAiAnalyzer ?? mockAnalyzer;
};

export const analyzeResumeAgainstJobDescription = async (
  input: AnalyzeInput,
): Promise<AnalyzeResult> => {
  return getAnalyzer().analyze(input);
};
