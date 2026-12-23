"use client";

import { useAsyncData } from "@/hooks/useAsyncData";
import { fetchProducts } from "@/services/products";
import type { Product } from "@/types/product";

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

const INITIAL_PRODUCTS: Product[] = [];

/**
 * Fetches and manages product listing state with cancellation and retry support.
 */
export function useProducts(): UseProductsResult {
  const { data, isLoading, error, refetch } = useAsyncData(
    fetchProducts,
    INITIAL_PRODUCTS,
    "An unexpected error occurred while fetching products.",
  );

  return { products: data, isLoading, error, refetch };
}
