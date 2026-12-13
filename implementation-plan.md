# Implementation Plan — lumé. E-Commerce

This roadmap sequences development so dependencies are built bottom-up: tokens & data → state → shared layout → pages → QA.

---

## Phase 1: Foundation & Setup
1. Install runtime dependencies (`zustand`, `lucide-react`, `framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`).
2. Download the 14 Figma raster assets into `public/images/`.
3. Configure `app/layout.tsx` with `Instrument_Serif` and `DM_Sans` via `next/font/google`.
4. Update `app/globals.css` with all color, typography, radius, and shadow tokens from `design.md`.
5. **Checkpoint**: `npm run dev` renders typography and `#f4f1ea` canvas cleanly.

## Phase 2: Types, Mock Data & State Stores
1. Create `types/product.ts`, `types/cart.ts`, and `types/checkout.ts`.
2. Author `data/products.json`, `data/products.ts`, `data/categories.ts`, and `data/reviews.ts`.
3. Create `lib/format.ts` and `lib/filters.ts`.
4. Implement `store/useCartStore.ts`, `store/useWishlistStore.ts`, and `store/useOrderStore.ts` with `localStorage` persistence and hydration-safe hooks.
5. **Checkpoint**: `npx tsc --noEmit` passes with zero errors.

## Phase 3: Core UI & Global Layout Components
1. Build `components/ui/Button.tsx`, `Badge.tsx`, `QuantityStepper.tsx`, `Accordion.tsx`, `Switch.tsx`.
2. Build `components/ui/ProductCard.tsx` (matching `2:77` with Wishlist toggle and Quick Add).
3. Build `components/layout/Header.tsx`, `MobileNavDrawer.tsx`, `Footer.tsx`, and `CheckoutHeader.tsx`.
4. Wire `Header` and `Footer` into `app/layout.tsx` (conditionally hiding or using `CheckoutHeader` on `/checkout`).
5. **Checkpoint**: Header, Footer, and ProductCard render accurately at `1440px` and mobile widths.

## Phase 4: Page Implementation (Sequential)
1. **Homepage (`/`)**: `HeroSection`, `ValueMarquee`, `CategoryBento`, `BestSellersSection` (with working category tabs & carousel arrows), `SaleBanner` (with live countdown), `ServiceHighlights`.
2. **Shop (`/shop`)**: `FilterSidebar` (category, price range, size, color, rating, material, in-stock), `ActiveFilterChips`, `Sort` dropdown, Grid/List toggle, `EditorialTile`, `Load more` pagination, and URL `searchParams` sync.
3. **Product Detail (`/products/[slug]`)**: `ProductGallery` (thumbnails + pager dots), `ProductBuyBox` (color/size selectors, quantity, Add to bag, Express buy, delivery info, accordions), `ProductStoryBento`, `ProductReviews`, `You may also like` grid.
4. **Cart (`/cart`)**: Free shipping progress bar, `CartLineItem` (quantity, save for later, remove), `Gift option` toggle, `CartOrderSummary` (`LUME15` promo code, tax/total calculation, express pay triggers), `Complete the look` grid, and empty cart state.
5. **Checkout (`/checkout` & `/checkout/confirmation`)**: 5-step visual stepper, React Hook Form + Zod validation for Contact, Delivery Address, Shipping Method, and Payment tabs (`Card`, `Klarna · Pay in 4`, `PayPal`), live `CheckoutSummary`, and simulated Order Confirmation route.
6. **Wishlist (`/wishlist`)**: Saved items grid with move-to-bag and remove actions.

## Phase 5: Responsive Polish, Motion & Final QA
1. Refine mobile (`375px`) and tablet (`768px`) layouts for all 7 routes.
2. Add subtle Framer Motion transitions (category chip switches, accordion expand/collapse, card hover, drawer slide).
3. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
4. Perform side-by-side visual QA against Figma screenshots at `1440px` and test all flows per `testing.md`.
