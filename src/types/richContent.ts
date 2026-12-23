export type PromoBannerVariant = "dark" | "light" | "accent";

/**
 * Props for the reusable PromoBanner rich-content component.
 */
export interface PromoBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: PromoBannerVariant;
}

/**
 * Maps registered rich-content component keys to their strongly typed props.
 */
export interface RichContentPropsMap {
  PromoBanner: PromoBannerProps;
}

export type RichContentComponentKey = keyof RichContentPropsMap;

/**
 * Configuration entry controlling placement and visibility of a rich-content block.
 */
export type RichContentConfigItem<
  K extends RichContentComponentKey = RichContentComponentKey,
> = {
  id: string;
  componentKey: K;
  enabled: boolean;
  insertAfterRow: number;
  props: RichContentPropsMap[K];
};

/**
 * Responsive grid column breakpoints used to compute row insertion indices.
 */
export interface GridColumnsConfig {
  mobile: number;
  desktop: number;
  desktopMediaQuery: string;
}
