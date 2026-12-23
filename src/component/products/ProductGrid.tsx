import { ProductCard } from "@/component/products/ProductCard";
import { Button } from "@/component/ui/Button";
import type { Product } from "@/types/product";

export interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

const SKELETON_COUNT = 8;

function ProductGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
    >
      <span className="sr-only">Loading products...</span>
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <div
          key={index}
          className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="aspect-square w-full animate-pulse bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex flex-col gap-3 p-3 sm:p-4">
            <div className="space-y-2">
              <div className="h-3.5 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-3.5 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <div className="h-3.5 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-8 w-full animate-pulse rounded-lg bg-zinc-200 sm:h-10 dark:bg-zinc-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Responsive 2-column (mobile) / 4-column (desktop) product grid with loading, error, and empty states.
 */
export function ProductGrid({
  products,
  isLoading = false,
  error = null,
  onRetry,
  emptyTitle = "No products found",
  emptyDescription = "There are currently no products available to display.",
}: ProductGridProps) {
  if (isLoading) {
    return <ProductGridSkeleton />;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center dark:border-red-900/50 dark:bg-red-950/30"
      >
        <p className="text-base font-semibold text-red-900 dark:text-red-200">
          Unable to load products
        </p>
        <p className="mt-1 max-w-md text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
        {onRetry && (
          <Button variant="outline" size="md" onClick={onRetry} className="mt-5">
            Try Again
          </Button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
        <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {emptyTitle}
        </p>
        <p className="mt-1 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
