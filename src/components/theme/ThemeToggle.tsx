"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

type ThemeToggleProps = {
  className?: string;
};

const joinClasses = (...classes: Array<string | undefined>) => {
  return classes.filter(Boolean).join(" ");
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  const currentModeLabel = theme === "dark" ? "Dark" : "Light";
  const nextModeLabel = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextModeLabel} mode`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${nextModeLabel} mode`}
      suppressHydrationWarning
      className={joinClasses(
        "inline-flex items-center justify-between gap-3 rounded-full border border-zinc-200 bg-white/90 px-4 py-2 text-left shadow-sm backdrop-blur transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:bg-zinc-900",
        className,
      )}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
        Theme
      </span>
      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {currentModeLabel}
      </span>
    </button>
  );
}
