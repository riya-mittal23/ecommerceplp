import type { ComponentType } from "react";
import { PromoBanner } from "@/component/rich-content/PromoBanner";
import type {
  RichContentComponentKey,
  RichContentConfigItem,
  RichContentPropsMap,
} from "@/types/richContent";

type RichContentRegistry = {
  [K in RichContentComponentKey]: ComponentType<RichContentPropsMap[K]>;
};

const RICH_CONTENT_REGISTRY: RichContentRegistry = {
  PromoBanner,
};

export interface RichContentRendererProps {
  item: RichContentConfigItem;
}

/**
 * Resolves and renders a configured rich-content block from the component registry.
 */
export function RichContentRenderer({ item }: RichContentRendererProps) {
  if (!item.enabled) {
    return null;
  }

  const Component = RICH_CONTENT_REGISTRY[item.componentKey];
  if (!Component) {
    return null;
  }

  return <Component {...item.props} />;
}
