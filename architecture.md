# Frontend Architecture — lumé.

## 1. Next.js App Router Architecture

The existing workspace is initialized with **Next.js `16.5.0`** (App Router), **React `19.3.1`**, **TypeScript `^5`**, and **Tailwind CSS `4.3.3`** (`@tailwindcss/turbopack`).

We will use the standard `app/` directory with Server Components by default for page shells and static catalog lookups, and Client Components (`"use client"`) strictly for interactive UI, forms, and `localStorage`-persisted Zustand state.

---

## 2. Proposed Folder Structure

```text
app/
├── layout.tsx                 # Root layout: Instrument Serif & DM Sans fonts, global metadata
├── globals.css                # Tailwind v4 @import + @theme design tokens from design.md
├── page.tsx                   # 01 · Homepage (Server Component + interactive sections)
├── shop/
│   └── page.tsx               # 02 · Shop — Product Listing (filters, sort, search params)
├── products/
│   └── [slug]/
│       └── page.tsx           # 03 · Product Detail (gallery, variants, reviews, story)
├── cart/
│   └── page.tsx               # 04 · Cart (line items, gift wrap, promo, summary)
├── checkout/
│   ├── page.tsx               # 05 · Checkout (validated form + order summary)
│   └── confirmation/
│       └── page.tsx           # Simulated Order Confirmation page
└── wishlist/
    └── page.tsx               # Saved/Wishlist items page

components/
├── layout/
│   ├── Header.tsx             # Announcement bar + pill nav + search + cart badge
│   ├── Footer.tsx             # Newsletter + 4 link columns + legal + 440px wordmark
│   ├── CheckoutHeader.tsx     # Simplified header with 5-step stepper
│   └── MobileNavDrawer.tsx    # Responsive mobile navigation drawer
├── ui/
│   ├── Button.tsx             # Pill button (Primary, Accent, Outline, Light)
│   ├── Badge.tsx              # Pill badges (accent, sale, neutral)
│   ├── ProductCard.tsx        # Reusable 312×480 product card
│   ├── QuantityStepper.tsx    # Pill quantity +/- control
│   ├── Accordion.tsx          # Expandable section (Filters, PDP details)
│   └── Switch.tsx             # Toggle switch (In stock only, Gift wrap)
├── home/
│   ├── HeroSection.tsx
│   ├── ValueMarquee.tsx
│   ├── CategoryBento.tsx
│   ├── BestSellersSection.tsx
│   ├── SaleBanner.tsx
│   └── ServiceHighlights.tsx
├── shop/
│   ├── ShopClient.tsx         # Interactive filter/sort/grid-list state
│   ├── FilterSidebar.tsx
│   ├── ActiveFilterChips.tsx
│   └── EditorialTile.tsx
├── product/
│   ├── ProductGallery.tsx
│   ├── ProductBuyBox.tsx
│   ├── ProductStoryBento.tsx
│   └── ProductReviews.tsx
├── cart/
│   ├── CartClient.tsx
│   ├── CartLineItem.tsx
│   └── CartOrderSummary.tsx
└── checkout/
    ├── CheckoutForm.tsx       # React Hook Form + Zod validated checkout
    └── CheckoutSummary.tsx

data/
├── products.ts                # Typed mock catalog (derived from products.json)
├── products.json              # Local JSON mock product catalog
├── categories.ts              # Category metadata & bento tiles
└── reviews.ts                 # Mock verified buyer reviews

store/
├── useCartStore.ts            # Cart items, promo code, gift wrap, subtotal/total helpers
├── useWishlistStore.ts        # Saved product IDs + toggle/move-to-bag actions
└── useOrderStore.ts           # Last simulated order for /checkout/confirmation

types/
├── product.ts                 # Product, Variant, ColorOption, SizeOption, Review
├── cart.ts                    # CartItem, PromoCode, OrderSummary
└── checkout.ts                # CheckoutFormData, OrderConfirmation

lib/
├── format.ts                  # Currency formatting, discount math
└── filters.ts                 # Pure filtering & sorting helpers for /shop

public/
└── images/                    # Downloaded Figma raster & brand assets
```

---

## 3. Route Structure

| Route | Figma Screen | Rendering Strategy |
|---|---|---|
| `/` | `01 · Homepage` | Server Component page; interactive category filter in `BestSellersSection` & `ProductCard` actions are Client Components. |
| `/shop` | `02 · Shop — Product Listing` | Server Component reads `searchParams` (`category`, `q`, `sale`, `new`); `ShopClient` manages client-side filtering, sorting, view toggle, and pagination. |
| `/products/[slug]` | `03 · Product Detail` | Server Component resolves product by `slug` (`notFound()` if missing); `ProductGallery` & `ProductBuyBox` are Client Components. |
| `/cart` | `04 · Cart` | Client-driven page reading `useCartStore` with hydration guard. |
| `/checkout` | `05 · Checkout` | Client-driven page reading `useCartStore` + React Hook Form + Zod. |
| `/checkout/confirmation` | Post-checkout enhancement | Client Component reading `useOrderStore`. |
| `/wishlist` | Wishlist enhancement | Client Component reading `useWishlistStore`. |

---

## 4. Server vs. Client Component Strategy

- **Server Components**: Root layout (`app/layout.tsx`), page wrappers (`page.tsx`), static editorial sections (`HeroSection`, `ValueMarquee`, `CategoryBento`, `SaleBanner`, `ServiceHighlights`, `ProductStoryBento`, `Footer`).
- **Client Components (`"use client"`)**: Any component using Zustand hooks (`Header` cart badge, `ProductCard` wishlist/quick-add, `CartClient`, `CheckoutForm`), browser events, `useState`, or Framer Motion animations (`BestSellersSection` filter tabs, `ShopClient`, `ProductGallery`, `ProductBuyBox`, `Accordion`).

---

## 5. Zustand Store Architecture & LocalStorage Persistence

### `useCartStore` (`persist` key: `lume-cart-storage`)
- **State**:
  - `items: CartItem[]` (`productId`, `slug`, `name`, `price`, `originalPrice`, `image`, `color`, `size`, `quantity`)
  - `promoCode: string | null` (supports `LUME15` → 15% discount)
  - `giftWrap: boolean` (`$6.00` flat fee when enabled)
  - `shippingMethod: "express" | "standard"` (`free` over `$75` or per Figma checkout options)
- **Actions**: `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `applyPromoCode`, `removePromoCode`, `toggleGiftWrap`, `setShippingMethod`.

### `useWishlistStore` (`persist` key: `lume-wishlist-storage`)
- **State**: `productIds: string[]`
- **Actions**: `toggleWishlist(productId)`, `isWishlisted(productId)`, `clearWishlist()`.

### `useOrderStore` (in-memory / `sessionStorage`)
- Stores the latest simulated `OrderConfirmation` after checkout form submission so `/checkout/confirmation` can display the order summary.

### Hydration Safety
- Use a lightweight `useHasMounted()` hook (or Zustand `onRehydrateStorage` flag) before rendering persisted counts/lists so SSR HTML matches initial client render without React hydration warnings.

---

## 6. Local JSON Data Architecture

- `data/products.json` holds the complete mock catalog (12–16 realistic products matching the Figma items: `Cloud Runner Sneaker`, `Mara Leather Tote`, `Halo ANC Headphones`, `Sólo Classic 36mm`, `Isla Linen Shirt`, `Fjord Chunky Knit`, `Riva Cat-Eye Shades`, `Terra Speckled Vase`, plus complementary apparel/accessories/home items).
- `data/products.ts` exports typed helper functions (`getAllProducts()`, `getProductBySlug(slug)`, `getBestSellers()`, `getRelatedProducts(product)`).

---

## 7. Image Optimization Strategy

- Download all 14 Figma product/lifestyle images into `public/images/` and configure `next/image` with appropriate `sizes` and `priority` on the hero image.
- Use `lucide-react` for standard UI icons (arrows, heart, search, cart, user, star, check, plus/minus, chevron, lock, truck, rotate-ccw) instead of dozens of separate SVG files.
