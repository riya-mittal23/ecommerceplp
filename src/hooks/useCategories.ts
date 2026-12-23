"use client";

import { useAsyncData } from "@/hooks/useAsyncData";
import { fetchCategories } from "@/services/products";

export interface UseCategoriesResult {
  categories: string[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

const INITIAL_CATEGORIES: string[] = [];

/**
 * Fetches and manages product category options with cancellation and retry support.
 */
export function useCategories(): UseCategoriesResult {
  const { data, isLoading, error, refetch } = useAsyncData(
    fetchCategories,
    INITIAL_CATEGORIES,
    "An unexpected error occurred while fetching categories.",
  );

  return { categories: data, isLoading, error, refetch };
}
