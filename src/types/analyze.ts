export type AnalyzeInput = {
  resumeText: string;
  jobDescription: string;
};

export type AnalyzeResult = {
  matchScore: number;
  missingKeywords: string[];
  improvementSuggestions: string[];
};
