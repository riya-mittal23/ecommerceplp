import Image from "next/image";
import { Button } from "@/component/ui/Button";
import type { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
}

const PRICE_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Displays a single product's image, title, rating, price, and Add to Cart action.
 */
export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = PRICE_FORMATTER.format(product.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative aspect-square w-full overflow-hidden bg-white p-4 sm:p-6">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105 sm:p-5"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 border-t border-zinc-100 p-3 sm:p-4 dark:border-zinc-800">
        <h2
          className="line-clamp-2 min-h-[2.5rem] text-xs font-medium leading-5 text-zinc-900 sm:min-h-[2.75rem] sm:text-sm sm:leading-snug dark:text-zinc-100"
          title={product.title}
        >
          {product.title}
        </h2>

        <div
          className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400"
          aria-label={`Rated ${product.rating.rate} out of 5 from ${product.rating.count} reviews`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 shrink-0 text-amber-400"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.075 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.274-3.957z" />
          </svg>
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {product.rating.rate.toFixed(1)}
          </span>
          <span>({product.rating.count})</span>
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-1">
          <p className="text-base font-semibold tracking-tight text-zinc-900 sm:text-lg dark:text-zinc-50">
            {formattedPrice}
          </p>

          <Button
            variant="primary"
            size="sm"
            fullWidth
            className="sm:h-10 sm:px-4 sm:text-sm"
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
