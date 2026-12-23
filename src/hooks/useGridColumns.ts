"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { GridColumnsConfig } from "@/types/richContent";

/**
 * Returns the active responsive column count based on the configured desktop media query.
 */
export function useGridColumns(config: GridColumnsConfig): number {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
      ) {
        return () => {};
      }

      const mediaQuery = window.matchMedia(config.desktopMediaQuery);
      mediaQuery.addEventListener("change", onStoreChange);
      return () => {
        mediaQuery.removeEventListener("change", onStoreChange);
      };
    },
    [config.desktopMediaQuery],
  );

  const getSnapshot = useCallback(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return config.desktop;
    }

    return window.matchMedia(config.desktopMediaQuery).matches
      ? config.desktop
      : config.mobile;
  }, [config.desktop, config.mobile, config.desktopMediaQuery]);

  const getServerSnapshot = useCallback(() => config.desktop, [config.desktop]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
