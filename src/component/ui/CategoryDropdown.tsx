"use client";

import { useId } from "react";
import { Button } from "@/component/ui/Button";

export interface CategoryDropdownProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  allLabel?: string;
  label?: string;
}

function formatCategoryLabel(category: string): string {
  return category
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Reusable category filter dropdown with All Categories and Clear Filter options.
 */
export function CategoryDropdown({
  categories,
  selectedCategory,
  onCategoryChange,
  isLoading = false,
  error = null,
  onRetry,
  allLabel = "All Categories",
  label = "Category",
}: CategoryDropdownProps) {
  const selectId = useId();
  const hasActiveFilter = selectedCategory !== "";

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          {label}
        </label>

        <div className="relative">
          <select
            id={selectId}
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            disabled={isLoading}
            aria-busy={isLoading}
            className="h-9 min-w-[12rem] appearance-none rounded-lg border border-zinc-300 bg-white pr-9 pl-3 text-sm text-zinc-900 transition-colors focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-100 dark:focus:ring-zinc-100/20"
          >
            <option value="">
              {isLoading ? "Loading categories..." : allLabel}
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {formatCategoryLabel(category)}
              </option>
            ))}
          </select>

          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onCategoryChange("")}
          disabled={!hasActiveFilter}
          className="h-9"
        >
          Clear filter
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <span>Unable to load categories: {error}</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="font-medium underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300"
            >
              Retry
            </button>
          )}
        </div>
      )}
    </div>
  );
}
