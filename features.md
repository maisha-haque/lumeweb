# Frontend Feature Specifications — lumé.

Each feature below is marked as **Figma-Required** (directly visible in the Figma screens) or **Scope Enhancement** (required for a complete, working frontend-only e-commerce flow).

---

## 1. Global Navigation & Header (`Figma-Required`)
- **Announcement Bar**: Displays `EN · USD $`, centered promo text (`Free shipping on orders over $75 — The Linen Edit is here`), and `Track order · Help` links.
- **Pill Navigation**: `lumé.` wordmark links to `/`. Centered white pill menu with `Shop` (`/shop`), `New in` (`/shop?filter=new`), `Collections` (dropdown/link to `/shop`), `Journal` (`/#story` or `/shop`), and `Sale` (`/shop?filter=sale` in `#e5484d`).
- **Search Input**: `Search products…` pill submits or filters `/shop?q=...`.
- **Action Icons**: Wishlist icon links to `/wishlist`; Cart icon links to `/cart` with live `#d2f25c` item count badge.
- **Mobile Nav Drawer (`Scope Enhancement`)**: Collapsible hamburger menu for `< 1024px` viewports.

## 2. Homepage Merchandising (`Figma-Required`)
- **Hero Section**: Editorial card (`Quiet luxury, everyday wear.`), CTAs (`Shop the collection` → `/shop`, `Explore lookbook`), customer rating social proof (`4.9/5 · Loved by 20,000+ customers`), lifestyle image with `-30% on linen essentials` badge and `Featured product chip` (`Mara Leather Tote` linking to its PDP).
- **Value Marquee**: `#d2f25c` strip with 5 brand promises.
- **Shop by Category Bento**: Links to `/shop?category=...` for `Apparel`, `Accessories`, `Home & Living`, plus `New arrivals` and `Gift cards` promo tiles.
- **Best Sellers This Week**: Interactive category filter chips (`All`, `Footwear`, `Bags`, `Audio`, `Watches`), prev/next carousel controls, and 4-column `ProductCard` grid.
- **Sale Banner**: Dark `#111111` promo card with live client-side countdown timer and `Shop the sale` CTA.
- **Service Highlights**: 4 informational feature cards.

## 3. Product Catalog, Filtering, Sorting & Search (`/shop`) (`Figma-Required`)
- **Category Chips & Sidebar Filters**: Filter by Category (checkboxes with counts), Price range (`$50 – $250` dual slider + min/max inputs), Size (`XS`–`XL`), Color swatches, Rating, Material, and `In stock only` switch.
- **Active Filter Chips**: Removable pills (`Apparel ×`, `$50 – $250 ×`, etc.) + `Clear all`.
- **Sorting & View Toggle**: `Sort by` dropdown (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`) and Grid / List view toggle.
- **Inline Editorial Tile**: `The Linen Edit: 5 ways to wear it` card inside the grid.
- **Pagination**: `Showing X of Y products` progress bar + `Load more products` button.

## 4. Product Details & Variants (`/products/[slug]`) (`Figma-Required`)
- **Image Gallery**: 4 vertical thumbnails + main image (`616 × 760`) with discount badge, wishlist toggle, and bottom pager dots.
- **Variant Selection**: Interactive Color swatch selector (updates active color label) and Size segmented cards (e.g., `Mini`, `Standard`, `Large` with disabled state for out-of-stock sizes).
- **Quantity & Add to Bag**: Quantity stepper (`-` / `+`), `Add to bag — $189.00` button (adds selected variant to Zustand cart), and `Buy now with Apple Pay` express shortcut (adds to cart and navigates to `/checkout`).
- **Details & Story**: Expandable accordions (`Details & materials`, `Shipping & returns`, `Care guide`), `Product story` bento section, `What customers say` rating breakdown + review cards, and `You may also like` grid.

## 5. Cart & Quantity Management (`/cart`) (`Figma-Required`)
- **Free Shipping Progress**: Dynamic progress bar unlocking free express shipping at `$75`.
- **Line Items**: Update quantity (`-` / `+`), `Remove`, or `Save for later` (moves item to Wishlist).
- **Gift Wrapping**: Dashed `Add gift wrapping + handwritten note · $6.00` switch that updates order total.
- **Promo Code**: Input + Apply/Applied button supporting `LUME15` (`15% off` subtotal) with `Remove` option.
- **Order Summary**: Live Subtotal, Shipping, Estimated Tax (8% matching `$45.36` on `$567.00`), Discount, Total, and `Secure checkout` CTA → `/checkout`.

## 6. Wishlist (`/wishlist`) (`Scope Enhancement`)
- Toggle wishlist heart on any `ProductCard` or PDP, persisted in `localStorage`.
- Dedicated `/wishlist` route listing saved products with `Move to bag` and `Remove` actions.

## 7. Checkout & Order Confirmation (`/checkout`) (`Figma-Required` + `Scope Enhancement`)
- **Checkout Form (`Figma-Required`)**: 5-step header stepper, Express checkout buttons, Contact info, Delivery address fields, Shipping method radio cards (`Express delivery`, `Standard delivery`), Payment tabs (`Card`, `Klarna · Pay in 4`, `PayPal`), card inputs validated with React Hook Form + Zod, `Billing address same as delivery` checkbox, and live `Pay $X` button.
- **Order Confirmation (`/checkout/confirmation`) (`Scope Enhancement`)**: Displays generated order number, items purchased, delivery summary, and clears the cart upon simulated payment completion.

## 8. Empty, Loading & Error States (`Scope Enhancement`)
- Empty Cart state with CTA to `/shop`.
- Empty Search / Zero Filter Results state with `Clear all filters` button.
- Empty Wishlist state.
- `not-found.tsx` for invalid product slugs.
