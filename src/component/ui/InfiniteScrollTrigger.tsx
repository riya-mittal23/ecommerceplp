"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export interface InfiniteScrollTriggerProps {
  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
  loadingText?: string;
  endText?: string;
}

/**
 * Scroll sentinel and status indicator backed by useInfiniteScroll.
 */
export function InfiniteScrollTrigger({
  hasMore,
  isLoading,
  onLoadMore,
  loadingText = "Loading more products...",
  endText,
}: InfiniteScrollTriggerProps) {
  const { sentinelRef } = useInfiniteScroll({
    hasMore,
    isLoading,
    onLoadMore,
  });

  if (!hasMore) {
    if (!endText) return null;

    return (
      <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {endText}
      </p>
    );
  }

  return (
    <div
      ref={sentinelRef}
      className="flex min-h-14 items-center justify-center py-6"
    >
      {isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-300"
        >
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-100"
          />
          <span>{loadingText}</span>
        </div>
      ) : (
        <span className="sr-only">Scroll down to load more products</span>
      )}
    </div>
  );
}
