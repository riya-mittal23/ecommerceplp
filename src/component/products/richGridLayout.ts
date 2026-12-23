import type { Product } from "@/types/product";
import type { RichContentConfigItem } from "@/types/richContent";

export type RichGridSegment =
  | { type: "products"; id: string; products: Product[] }
  | { type: "rich-content"; id: string; item: RichContentConfigItem };

/**
 * Computes product grid slices and interleaved rich-content placements using row and column count.
 */
export function buildRichGridSegments(
  products: Product[],
  columns: number,
  richContentItems: readonly RichContentConfigItem[],
): RichGridSegment[] {
  if (products.length === 0 || columns <= 0) {
    return [];
  }

  const activePlacements = richContentItems
    .filter((item) => item.enabled && item.insertAfterRow > 0)
    .map((item) => ({
      item,
      insertAt: item.insertAfterRow * columns,
    }))
    .filter((entry) => entry.insertAt <= products.length)
    .sort((a, b) => a.insertAt - b.insertAt);

  if (activePlacements.length === 0) {
    return [{ type: "products", id: "products-0", products }];
  }

  const segments: RichGridSegment[] = [];
  let cursor = 0;

  for (const { item, insertAt } of activePlacements) {
    if (insertAt > cursor) {
      segments.push({
        type: "products",
        id: `products-${cursor}-${insertAt}`,
        products: products.slice(cursor, insertAt),
      });
      cursor = insertAt;
    }

    segments.push({
      type: "rich-content",
      id: item.id,
      item,
    });
  }

  if (cursor < products.length) {
    segments.push({
      type: "products",
      id: `products-${cursor}-${products.length}`,
      products: products.slice(cursor),
    });
  }

  return segments;
}
