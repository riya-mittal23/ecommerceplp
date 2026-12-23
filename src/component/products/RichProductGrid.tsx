"use client";

import { useMemo } from "react";
import {
  ProductGrid,
  type ProductGridProps,
} from "@/component/products/ProductGrid";
import { buildRichGridSegments } from "@/component/products/richGridLayout";
import { RichContentRenderer } from "@/component/rich-content/RichContentRenderer";
import { GRID_CONFIG } from "@/config/gridConfig";
import { useGridColumns } from "@/hooks/useGridColumns";
import type {
  GridColumnsConfig,
  RichContentConfigItem,
} from "@/types/richContent";

export interface RichProductGridProps extends ProductGridProps {
  columnsConfig?: GridColumnsConfig;
  richContent?: readonly RichContentConfigItem[];
}

/**
 * Composes ProductGrid with full-width rich content blocks placed after configured product rows.
 */
export function RichProductGrid({
  products,
  isLoading = false,
  error = null,
  onRetry,
  emptyTitle,
  emptyDescription,
  columnsConfig = GRID_CONFIG.columns,
  richContent = GRID_CONFIG.richContent,
}: RichProductGridProps) {
  const columns = useGridColumns(columnsConfig);

  const segments = useMemo(
    () => buildRichGridSegments(products, columns, richContent),
    [products, columns, richContent],
  );

  if (isLoading || error || products.length === 0) {
    return (
      <ProductGrid
        products={products}
        isLoading={isLoading}
        error={error}
        onRetry={onRetry}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
      />
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {segments.map((segment) =>
        segment.type === "products" ? (
          <ProductGrid key={segment.id} products={segment.products} />
        ) : (
          <RichContentRenderer key={segment.id} item={segment.item} />
        ),
      )}
    </div>
  );
}
