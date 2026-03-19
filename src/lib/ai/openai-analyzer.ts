import { ApiError } from "@/lib/api/errors";
import { assertAnalyzeResult } from "@/lib/ai/validation";
import type { AnalyzeInput, AnalyzeResult } from "@/types/analyze";

type ResumeAnalyzer = {
  analyze: (input: AnalyzeInput) => Promise<AnalyzeResult>;
};

type OpenAiChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

const REQUEST_TIMEOUT_MS = 20_000;

const extractJsonObject = (rawText: string): unknown => {
  const trimmed = rawText.trim();

  if (!trimmed) {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "OpenAI returned an empty response.");
  }

  const codeBlockMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = codeBlockMatch ? codeBlockMatch[1] : trimmed;

  try {
    return JSON.parse(candidate);
  } catch {
    throw new ApiError(500, "INVALID_AI_RESPONSE", "OpenAI response was not valid JSON.");
  }
};

export class OpenAiResumeAnalyzer implements ResumeAnalyzer {
  private readonly apiKey: string;
  private readonly model: string;

  constructor(apiKey: string, model: string) {
    this.apiKey = apiKey;
    this.model = model;
  }

  async analyze(input: AnalyzeInput): Promise<AnalyzeResult> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let response: Response;

    try {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: this.model,
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content:
                "You analyze resumes against job descriptions. Return only valid JSON with keys: matchScore (0-100 number), missingKeywords (string[]), improvementSuggestions (string[]).",
            },
            {
              role: "user",
              content: `Resume:\n${input.resumeText}\n\nJob Description:\n${input.jobDescription}`,
            },
          ],
        }),
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new ApiError(504, "OPENAI_TIMEOUT", "OpenAI request timed out.");
      }

      throw new ApiError(502, "OPENAI_REQUEST_FAILED", "Unable to reach OpenAI.");
    } finally {
      clearTimeout(timeoutId);
    }

    const payload = (await response.json()) as OpenAiChatCompletionResponse;

    if (!response.ok) {
      const message = payload.error?.message ?? "OpenAI request failed.";
      throw new ApiError(502, "OPENAI_REQUEST_FAILED", message);
    }

    const content = payload.choices?.[0]?.message?.content;

    if (!content) {
      throw new ApiError(500, "INVALID_AI_RESPONSE", "OpenAI returned no completion content.");
    }

    const parsed = extractJsonObject(content);
    return assertAnalyzeResult(parsed);
  }
}
