import type { AnalyzeResult as AnalyzeResultType } from "@/types/analyze";

type AnalyzeResultProps = {
  result: AnalyzeResultType;
};

const getScoreStyles = (score: number) => {
  if (score >= 80) {
    return {
      badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
      bar: "bg-emerald-500",
    };
  }

  if (score >= 60) {
    return {
      badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
      bar: "bg-amber-500",
    };
  }

  return {
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
    bar: "bg-rose-500",
  };
};

export function AnalyzeResult({ result }: AnalyzeResultProps) {
  const scoreStyles = getScoreStyles(result.matchScore);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-6">
      <header>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Analysis Result</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          AI-generated fit score and targeted resume improvements.
        </p>
      </header>

      <div className="mt-5 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Match Score</p>
          <span className={`rounded-full px-3 py-1 text-sm font-semibold ${scoreStyles.badge}`}>
            {result.matchScore}%
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className={`h-full rounded-full ${scoreStyles.bar}`}
            style={{ width: `${result.matchScore}%` }}
          />
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Missing Keywords
          </h4>
          {result.missingKeywords.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-2">
              {result.missingKeywords.map((keyword) => (
                <li
                  key={keyword}
                  className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {keyword}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              No significant keyword gaps detected.
            </p>
          )}
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Improvement Suggestions
          </h4>
          {result.improvementSuggestions.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {result.improvementSuggestions.map((suggestion) => (
                <li
                  key={suggestion}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              No additional suggestions returned.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
