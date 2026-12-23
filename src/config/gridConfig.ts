import type {
  GridColumnsConfig,
  RichContentConfigItem,
} from "@/types/richContent";

export const GRID_COLUMNS_CONFIG: GridColumnsConfig = {
  mobile: 2,
  desktop: 4,
  desktopMediaQuery: "(min-width: 1024px)",
};

export const RICH_CONTENT_CONFIG: RichContentConfigItem[] = [
  {
    id: "featured-promo-banner",
    componentKey: "PromoBanner",
    enabled: true,
    insertAfterRow: 3,
    props: {
      eyebrow: "Limited Time Offer",
      title: "Free Express Shipping on Orders Over $75",
      description:
        "Discover seasonal staples across electronics, apparel, and accessories.",
      ctaLabel: "Explore Offers",
      variant: "dark",
    },
  },
];

/**
 * Central configuration for responsive grid columns and rich-content insertions.
 */
export const GRID_CONFIG = {
  columns: GRID_COLUMNS_CONFIG,
  richContent: RICH_CONTENT_CONFIG,
} as const;
