import { API_CONFIG } from "@/config/api";
import type { Product } from "@/types/product";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) return false;

  const { id, title, price, description, category, image, rating } = value;
  if (
    typeof id !== "number" ||
    typeof title !== "string" ||
    typeof price !== "number" ||
    typeof description !== "string" ||
    typeof category !== "string" ||
    typeof image !== "string" ||
    !isRecord(rating)
  ) {
    return false;
  }

  return typeof rating.rate === "number" && typeof rating.count === "number";
}

/**
 * Fetches the full list of products from the Fake Store API.
 */
export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const url = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.products}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (status ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format from products API.");
  }

  return data.filter(isProduct);
}

/**
 * Fetches the list of product categories from the Fake Store API.
 */
export async function fetchCategories(signal?: AbortSignal): Promise<string[]> {
  const url = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.categories}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (status ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format from categories API.");
  }

  return data.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
}
