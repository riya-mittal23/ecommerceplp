# E-Commerce Product Listing Page (PLP)

A responsive e-commerce Product Listing Page built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS**, powered by the [Fake Store API](https://fakestoreapi.com).

## Setup

### Prerequisites
- **Node.js** 20+
- **npm**

### Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification & Production Commands

```bash
# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

## Features

- **Responsive Product Grid**: Displays `2` columns on mobile and `4` columns on desktop (`lg` breakpoint at `1024px`).
- **Product Cards**: Displays product image (`next/image`), truncated title, customer rating (`rate` and review `count`), formatted USD price (`Intl.NumberFormat`), and a UI-only **Add to Cart** button.
- **Category Filtering**: Fetches live categories into a reusable `CategoryDropdown` with **All Categories** and **Clear filter** actions, filtering via derived React state without page reloads.
- **Infinite Scrolling**: Initially displays `8` products and reveals `8` more on bottom scroll using native `IntersectionObserver` (`useInfiniteScroll`), with ID deduplication, a loading indicator while revealing items, category-change count reset, and clean observer teardown when all matching products are visible.
- **Configurable Rich Content Banners**: Inserts full-width promotional banners (`PromoBanner`) after a configurable product row (`insertAfterRow`) based on active responsive column count, with `enabled` toggle support in `src/config/gridConfig.ts`.
- **UI States**: Handles skeleton loading, error alerts with retry actions, and empty states for both products and categories.

## Architecture

The codebase follows a modular separation of concerns under `src/`:

```text
src/
├── app/
│   ├── layout.tsx                  # Root layout, fonts, and metadata
│   ├── page.tsx                    # Storefront page shell
│   └── globals.css                 # Tailwind CSS v4 entry
├── component/
│   ├── products/
│   │   ├── ProductCard.tsx         # Individual product display card
│   │   ├── ProductGrid.tsx         # Pure responsive grid (loading/error/empty/items)
│   │   ├── ProductListing.tsx      # Stateful container (filtering + infinite scroll)
│   │   ├── RichProductGrid.tsx     # Composes ProductGrid with rich-content blocks
│   │   └── richGridLayout.ts       # Pure row/column segment calculation helper
│   ├── rich-content/
│   │   ├── PromoBanner.tsx         # Reusable full-width promotional banner
│   │   └── RichContentRenderer.tsx # Registry-based rich-content component resolver
│   └── ui/
│       ├── Button.tsx              # Reusable button (variants & sizes)
│       ├── CategoryDropdown.tsx    # Reusable category filter dropdown + clear action
│       └── InfiniteScrollTrigger.tsx # Bottom scroll sentinel & reveal spinner
├── config/
│   ├── api.ts                      # API base URL and endpoint paths
│   ├── gridConfig.ts               # Responsive column counts & banner placement config
│   └── products.ts                 # Initial visible count, batch size, and reveal delay
├── hooks/
│   ├── useAsyncData.ts             # Shared fetch lifecycle hook with AbortController
│   ├── useCategories.ts            # Category list hook
│   ├── useGridColumns.ts           # Native matchMedia hook via useSyncExternalStore
│   ├── useInfiniteScroll.ts        # Native IntersectionObserver hook
│   └── useProducts.ts              # Product list hook
├── services/
│   └── products.ts                 # Typed Fake Store API client with runtime validation
└── types/
    ├── product.ts                  # Product and ProductRating interfaces
    └── richContent.ts              # Rich-content registry and grid config types
```

### Key Design Decisions
- **Decoupled `ProductGrid`**: `ProductGrid` has no awareness of rich content or banner placement. `RichProductGrid` computes row-based slices via `buildRichGridSegments` and interleaves `ProductGrid` segments with `RichContentRenderer`.
- **Component Registry**: `RichContentRenderer` maps `componentKey` strings (`"PromoBanner"`) to strongly typed React components, controlled declaratively from `src/config/gridConfig.ts`.
- **Native Browser APIs**: Uses native `fetch`, `AbortController`, `IntersectionObserver`, `window.matchMedia`, and `Intl.NumberFormat` without third-party UI or data-fetching libraries.

## API

Data is sourced from the public **Fake Store API** (`https://fakestoreapi.com`), configured in `src/config/api.ts` and consumed through `src/services/products.ts`:

| Endpoint | Service Function | Response Type | Purpose |
| --- | --- | --- | --- |
| `GET https://fakestoreapi.com/products` | `fetchProducts(signal?)` | `Product[]` | Fetches all catalog products with runtime shape validation |
| `GET https://fakestoreapi.com/products/categories` | `fetchCategories(signal?)` | `string[]` | Fetches available category names for filtering |

Remote product images from `fakestoreapi.com` are permitted in `next.config.ts` via `images.remotePatterns`.

## Google Antigravity

This project was developed with **Google Antigravity** guided by the repository's [`AGENTS.md`](./AGENTS.md) engineering rules:
- Enforces **Next.js App Router**, **React**, **TypeScript** (strict mode, avoiding `any`), and **Tailwind CSS**.
- Organizes modules cleanly across `services/`, `hooks/`, `config/`, `types/`, and `component/`.
- Implements features incrementally while preserving existing components (for example, keeping `ProductGrid` untouched when adding rich-content banner placement).
- Verifies changes with `npx tsc --noEmit` and `npm run lint` after every milestone.

## Known Limitations

- **UI-Only Cart Action**: The **Add to Cart** button on `ProductCard` is purely presentational; cart state, item counters, and checkout are not implemented.
- **Finite Catalog / Client-Side Reveal**: The Fake Store API returns a fixed set of 20 products and does not provide cursor or page-based backend pagination, so infinite scrolling progressively slices already-fetched products on the client.
- **Single Filter Dimension**: Only category filtering is supported; search, price range, and sorting filters are intentionally omitted.
- **Client-Side Data Fetching**: Products and categories are fetched in the browser via `useProducts` and `useCategories`, meaning initial SSR renders the page shell and loading skeletons before data hydrates client-side.
- **External Network Dependency**: Running the storefront requires client network access to `fakestoreapi.com` for product data and images, and `next build` requires network access if fetching Google Fonts (`Geist`, `Geist_Mono`).
