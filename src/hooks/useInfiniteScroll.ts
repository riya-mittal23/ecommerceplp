"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseInfiniteScrollOptions {
  hasMore: boolean;
  isLoading?: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
  threshold?: number;
}

export interface UseInfiniteScrollResult {
  sentinelRef: (node: HTMLElement | null) => void;
}

/**
 * Observes a sentinel element with native IntersectionObserver and triggers onLoadMore when visible.
 */
export function useInfiniteScroll({
  hasMore,
  isLoading = false,
  onLoadMore,
  rootMargin = "0px",
  threshold = 0.1,
}: UseInfiniteScrollOptions): UseInfiniteScrollResult {
  const [sentinelElement, setSentinelElement] = useState<HTMLElement | null>(
    null,
  );
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  const sentinelRef = useCallback((node: HTMLElement | null) => {
    setSentinelElement(node);
  }, []);

  useEffect(() => {
    if (
      !sentinelElement ||
      !hasMore ||
      isLoading ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(sentinelElement);

    return () => {
      observer.disconnect();
    };
  }, [sentinelElement, hasMore, isLoading, rootMargin, threshold]);

  return { sentinelRef };
}
