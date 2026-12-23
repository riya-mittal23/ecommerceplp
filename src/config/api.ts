/**
 * API endpoint configuration for product data fetching.
 */
export const API_CONFIG = {
  baseUrl: "https://fakestoreapi.com",
  endpoints: {
    products: "/products",
    categories: "/products/categories",
  },
} as const;
