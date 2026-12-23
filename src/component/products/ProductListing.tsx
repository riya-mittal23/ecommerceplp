"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RichProductGrid } from "@/component/products/RichProductGrid";
import { CategoryDropdown } from "@/component/ui/CategoryDropdown";
import { InfiniteScrollTrigger } from "@/component/ui/InfiniteScrollTrigger";
import { PRODUCT_LISTING_CONFIG } from "@/config/products";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

/**
 * Product listing container connecting product/category feeds, filtering, and infinite scroll.
 */
export function ProductListing() {
  const { products, isLoading, error, refetch } = useProducts();
  const {
    categories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useCategories();

  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(
    PRODUCT_LISTING_CONFIG.initialVisibleCount,
  );
  const [isRevealing, setIsRevealing] = useState<boolean>(false);
  const revealTimeoutRef = useRef<number | null>(null);

  const clearRevealTimeout = useCallback(() => {
    if (revealTimeoutRef.current !== null) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clearRevealTimeout;
  }, [clearRevealTimeout]);

  const handleCategoryChange = useCallback(
    (category: string) => {
      clearRevealTimeout();
      setIsRevealing(false);
      setSelectedCategory(category);
      setVisibleCount(PRODUCT_LISTING_CONFIG.initialVisibleCount);
    },
    [clearRevealTimeout],
  );

  const handleRetryProducts = useCallback(() => {
    clearRevealTimeout();
    setIsRevealing(false);
    setVisibleCount(PRODUCT_LISTING_CONFIG.initialVisibleCount);
    refetch();
  }, [clearRevealTimeout, refetch]);

  const filteredProducts = useMemo(() => {
    const seenIds = new Set<number>();

    return products.filter((product) => {
      if (seenIds.has(product.id)) return false;
      seenIds.add(product.id);
      return selectedCategory ? product.category === selectedCategory : true;
    });
  }, [products, selectedCategory]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount],
  );

  const hasMore =
    !isLoading && !error && visibleProducts.length < filteredProducts.length;

  const handleLoadMore = useCallback(() => {
    if (isRevealing || !hasMore) return;

    setIsRevealing(true);
    clearRevealTimeout();

    revealTimeoutRef.current = window.setTimeout(() => {
      revealTimeoutRef.current = null;
      setVisibleCount((prev) =>
        Math.min(
          prev + PRODUCT_LISTING_CONFIG.loadMoreBatchSize,
          filteredProducts.length,
        ),
      );
      setIsRevealing(false);
    }, PRODUCT_LISTING_CONFIG.revealDelayMs);
  }, [isRevealing, hasMore, clearRevealTimeout, filteredProducts.length]);

  const totalCount = filteredProducts.length;
  const displayedCount = visibleProducts.length;

  return (
    <section aria-labelledby="products-heading" className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
        <div>
          <h1
            id="products-heading"
            className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            All Products
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Browse our curated catalog of everyday essentials.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <CategoryDropdown
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            isLoading={isCategoriesLoading}
            error={categoriesError}
            onRetry={refetchCategories}
          />

          {!isLoading && !error && (
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Showing {displayedCount} of {totalCount}{" "}
              {totalCount === 1 ? "product" : "products"}
              {selectedCategory ? ` in ${selectedCategory}` : ""}
            </p>
          )}
        </div>
      </div>

      <RichProductGrid
        products={visibleProducts}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetryProducts}
        emptyTitle={
          selectedCategory
            ? `No products in "${selectedCategory}"`
            : "No products found"
        }
        emptyDescription={
          selectedCategory
            ? "Try selecting another category or clearing the filter."
            : "There are currently no products available to display."
        }
      />

      {!isLoading && !error && totalCount > 0 && (
        <InfiniteScrollTrigger
          hasMore={hasMore}
          isLoading={isRevealing}
          onLoadMore={handleLoadMore}
          endText={`All ${totalCount} ${totalCount === 1 ? "product" : "products"} displayed`}
        />
      )}
    </section>
  );
}
