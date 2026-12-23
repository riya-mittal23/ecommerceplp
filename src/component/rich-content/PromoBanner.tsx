import { Button } from "@/component/ui/Button";
import type {
  PromoBannerProps,
  PromoBannerVariant,
} from "@/types/richContent";

const VARIANT_CLASSES: Record<
  PromoBannerVariant,
  {
    container: string;
    eyebrow: string;
    title: string;
    description: string;
    buttonVariant: "primary" | "secondary" | "outline";
  }
> = {
  dark: {
    container:
      "border-zinc-800 bg-zinc-900 text-white dark:border-zinc-700 dark:bg-zinc-900",
    eyebrow: "text-amber-300",
    title: "text-white",
    description: "text-zinc-300",
    buttonVariant: "secondary",
  },
  light: {
    container:
      "border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100",
    eyebrow: "text-zinc-600 dark:text-zinc-400",
    title: "text-zinc-900 dark:text-zinc-50",
    description: "text-zinc-600 dark:text-zinc-400",
    buttonVariant: "primary",
  },
  accent: {
    container:
      "border-amber-200 bg-amber-50 text-zinc-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-zinc-100",
    eyebrow: "text-amber-800 dark:text-amber-300",
    title: "text-zinc-900 dark:text-zinc-50",
    description: "text-zinc-700 dark:text-zinc-300",
    buttonVariant: "primary",
  },
};

/**
 * Reusable full-width promotional banner for rich product grid placements.
 */
export function PromoBanner({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  variant = "dark",
}: PromoBannerProps) {
  const styles = VARIANT_CLASSES[variant];

  return (
    <aside
      aria-label={title}
      className={`w-full rounded-xl border px-5 py-6 sm:px-8 sm:py-7 ${styles.container}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl space-y-1.5">
          {eyebrow && (
            <p
              className={`text-xs font-semibold tracking-wider uppercase ${styles.eyebrow}`}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={`text-lg font-bold tracking-tight sm:text-xl ${styles.title}`}
          >
            {title}
          </h2>
          {description && (
            <p className={`text-sm leading-relaxed ${styles.description}`}>
              {description}
            </p>
          )}
        </div>

        {ctaLabel && (
          <div className="shrink-0">
            {ctaHref ? (
              <a
                href={ctaHref}
                className={`inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  styles.buttonVariant === "secondary"
                    ? "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus-visible:ring-zinc-100"
                    : "bg-zinc-900 text-white hover:bg-zinc-800 focus-visible:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                }`}
              >
                {ctaLabel}
              </a>
            ) : (
              <Button variant={styles.buttonVariant} size="md">
                {ctaLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
