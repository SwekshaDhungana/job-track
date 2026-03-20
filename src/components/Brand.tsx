type BrandProps = {
  className?: string;
  tagline?: string;
  taglineClassName?: string;
  titleClassName?: string;
};

export const BRAND_NAME = "Jobora";
export const BRAND_TAGLINE = "AI-powered Job Tracker & Resume Optimizer";

const joinClasses = (...classes: Array<string | undefined>) => {
  return classes.filter(Boolean).join(" ");
};

export function Brand({ className, tagline, taglineClassName, titleClassName }: BrandProps) {
  return (
    <div className={joinClasses("space-y-1", className)}>
      <p
        className={joinClasses(
          "inline-block text-2xl font-black leading-none tracking-[-0.06em] text-zinc-900 dark:text-zinc-100",
          titleClassName,
        )}
      >
        {BRAND_NAME}
      </p>
      {tagline ? (
        <p className={joinClasses("text-sm text-zinc-600 dark:text-zinc-400", taglineClassName)}>
          {tagline}
        </p>
      ) : null}
    </div>
  );
}
