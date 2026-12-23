"use client";

import { useCallback, useEffect, useState } from "react";

export interface AsyncDataState<T> {
  data: T;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Manages client-side async fetching with AbortController cleanup and retry support.
 */
export function useAsyncData<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  initialData: T,
  fallbackErrorMessage = "An unexpected error occurred.",
): AsyncDataState<T> {
  const [data, setData] = useState<T>(initialData);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const result = await fetcher(controller.signal);
        if (!controller.signal.aborted) {
          setData(result);
          setError(null);
        }
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error ? err.message : fallbackErrorMessage;
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => {
      controller.abort();
    };
  }, [fetcher, fallbackErrorMessage, reloadCount]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }, []);

  return { data, isLoading, error, refetch };
}
