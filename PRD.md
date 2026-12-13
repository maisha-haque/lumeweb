# Product Requirements Document (PRD) — lumé. E-Commerce

## 1. Project Overview and Objectives

**lumé.** is a frontend-only e-commerce storefront for modern, minimal lifestyle goods ("Considered essentials for modern living. Designed in Copenhagen, made responsibly."). The application translates the official Figma design (`E-commerce — Lume`, file key `jLzjnM6rvHR3IXj3YwxKni`) into a responsive, interactive Next.js App Router web application powered by local mock data and browser `localStorage` persistence.

### Objectives
- Deliver a high-fidelity, editorial e-commerce storefront matching the Figma design system (`#f4f1ea` warm canvas, `#111111` ink, `#d2f25c` electric lime accent, `Instrument Serif` + `DM Sans` typography).
- Implement complete client-side shopping flows: browsing, filtering, sorting, searching, variant selection, wishlist management, cart/bag management, promo code application, and simulated checkout.
- Maintain strict frontend-only boundaries with zero backend, database, or external API dependencies.

---

## 2. Target Users

- **Design-conscious shoppers** looking for curated apparel, footwear, bags, accessories, audio, watches, and home & living essentials.
- **Desktop and mobile web users** expecting fast client-side filtering, instant cart/wishlist updates, and persistent bag state across sessions.

---

## 3. Project Scope

### In Scope (Frontend-Only)
- Next.js (App Router), React, TypeScript, Tailwind CSS.
- Zustand global state for cart, wishlist, and checkout/order state with `localStorage` persistence.
- Local JSON / TypeScript mock product catalog and editorial/review data.
- Interactive filtering, sorting, and search over the local catalog.
- Simulated checkout form with React Hook Form + Zod validation and client-side order confirmation.
- Responsive adaptation for tablet and mobile viewports (derived from the 1440px desktop Figma screens).

### Out of Scope
- Backend servers, REST/GraphQL APIs, or databases.
- Real payment gateways (Apple Pay, Google Pay, PayPal, Klarna, and card inputs are UI-only simulations).
- Server-side authentication or user accounts.
- Real-time inventory, shipping carrier APIs, or email delivery for the newsletter.

---

## 4. Identified Figma Pages & Screens

Inspected from Figma page `0:1` (`🖥️ Desktop — All Screens`, 1440px desktop frames):

1. **Homepage (`01 · Homepage`, node `3:2`, 1440 × 4684)**
   - Global Header (Announcement bar + Pill Navigation + Search + Account/Wishlist/Cart icons)
   - Split Hero (Editorial copy card + Hero lifestyle image with floating `Featured product chip` and `-30%` `Stat badge`)
   - `Value marquee` (`#d2f25c` strip with 5 value propositions)
   - `Shop by category` Bento Grid (`Apparel`, `Accessories`, `New arrivals` promo tile, `Gift cards` promo tile, `Home & Living`)
   - `Best sellers this week` (Category filter chips, carousel prev/next controls, 4-column `Product Card` grid)
   - `Sale banner` (Dark `#111111` card with countdown timer `02 Days 14 Hours 36 Mins 09 Secs` and `Shop the sale` CTA)
   - `Service highlights` (4 feature cards: Free & fast shipping, 30-day easy returns, Secure checkout, Real human support)
   - Global Footer (Newsletter signup `"Join the lumé club, get 15% off."`, 4 link columns, legal row, payment badges, `440px` `lumé.` wordmark)

2. **Shop — Product Listing (`02 · Shop — Product Listing`, node `9:229`, 1440 × 3392)**
   - Breadcrumb (`Home / Shop / Women`), Page Title (`Women's collection`), product count, `Sort dropdown` (`Sort by: Featured`), `View toggle` (Grid / List)
   - Horizontal `Category chips` (`All`, `Apparel`, `Bags`, `Footwear`, `Accessories`, `Audio`, `Watches`, `Home & Living`)
   - Left `Filters` sidebar (`280px`): `Clear all`, `Category` checkboxes with counts, `Price` dual-handle range slider + `$50`/`$250` inputs, `Size` grid (`XS`, `S`, `M`, `L`, `XL`), `Color` swatches, `Rating` accordion, `Material` accordion, `In stock only` toggle switch
   - `Active filters` removable chips row + 3-column `Product grid` including an inline `Editorial tile` (`The Linen Edit: 5 ways to wear it`)
   - `Load more` pagination progress bar (`Showing 8 of 248 products`)

3. **Product Detail (`03 · Product Detail`, node `10:526`, 1440 × 4861)**
   - Breadcrumb (`Home / Bags / Totes / Mara Leather Tote`)
   - Left `Gallery`: 4 vertical thumbnails (`88 × 110`) + main image (`616 × 760`) with discount badge, wishlist button, and bottom pager dots
   - Right `Buy box`: Star rating link (`4.8 · 164 reviews`), title, share/wishlist buttons, price + strikethrough original price + `You save $47` pill, description, `Color selector` swatches, `Size selector` segmented cards (`Mini 24 × 18 cm`, `Standard 36 × 30 cm`, `Large 44 × 36 cm` with disabled/out-of-stock state), Quantity stepper + `Add to bag` button + `Buy now with Apple Pay` accent button, live stock/delivery urgency line, `Delivery info` card, and 3 accordions (`Details & materials`, `Shipping & returns`, `Care guide`)
   - `Product story` bento section (`Designed for real life` / `Made to be carried everywhere`, lifestyle & detail photos, 3 stat cards: `1.2kg`, `16"`, `∞`)
   - `Reviews` section (`What customers say`, `Write a review` button, `4.8` rating breakdown bars, verified buyer review cards with photos)
   - `You may also like` 4-column `Product Card` grid

4. **Cart (`04 · Cart`, node `11:736`, 1440 × 2944)**
   - `Continue shopping` link, `Your bag (3)` title, `Free shipping progress` card with progress bar
   - Left `Line items`: Product cards (`128 × 160` thumb, title, color/size, optional `Sale -20%` badge, price + strikethrough, quantity stepper, `Save for later`, `Remove`) + dashed `Gift option` card (`Add gift wrapping + handwritten note · $6.00` with toggle switch)
   - Right `Order summary` (`440px`): Subtotal, Shipping, Estimated tax, Discount (`LUME15`), promo code input + `Applied` button, Total, `Secure checkout` CTA, Express pay pills (`Apple Pay`, `G Pay`, `PayPal`), installment note (`or 4 interest-free payments of $131.83`), trust badges (`SSL secure`, `30-day returns`, `2-year warranty`)
   - `Complete the look` 4-column `Product Card` grid

5. **Checkout (`05 · Checkout`, node `12:956`, 1440 × 2284)**
   - Simplified `Checkout header`: `lumé.` wordmark, 5-step `Stepper` (`Bag` → `Information` → `Shipping` → `Payment` → `Review`), `Secure checkout` indicator
   - Left `Form`: Title (`Almost there — let's get it to you.`), `Express checkout` (`Apple Pay`, `G Pay`, `PayPal`), divider (`or pay with card`), `1. Contact` card, `2. Delivery address` card (Country, First/Last name, Address, Apt, City, State, ZIP), `3. Shipping method` radio cards (`Express delivery`, `Standard delivery`), `4. Payment` card (`Card`, `Klarna · Pay in 4`, `PayPal` tabs, card fields, `Billing address same as delivery` checkbox), `Pay $527.31` CTA, legal disclaimer
   - Right `Order summary` (`480px`, `#eae6dc` muted card): `Edit bag` link, item thumbnails with quantity badges, applied `LUME15` pill with `Remove`, cost breakdown, `Total`, and `lumé promise` `#d2f25c` card
   - Simplified `Checkout footer`

### Additional Routes Needed for Complete UX (Not Designed in Figma)
- **Wishlist view (`/wishlist`)**: Needed because Header has a Wishlist icon and Product Cards have Wishlist toggles.
- **Order Confirmation view (`/checkout/confirmation`)**: Needed to complete the simulated checkout flow after clicking `Pay`.
- **Product Not Found / Empty States**: Needed for invalid slugs, empty cart, and zero filter matches.

---

## 5. Functional & Non-Functional Requirements

### Functional Requirements
- **FR-1**: Users can browse products on the Homepage and Shop catalog (`/shop`) with category, price, size, color, rating, material, and in-stock filters.
- **FR-2**: Users can sort products (Featured, Price low-to-high, Price high-to-low, Rating) and toggle Grid/List views on `/shop`.
- **FR-3**: Users can search products from the Header search input.
- **FR-4**: Users can view product details (`/products/[slug]`), switch gallery images, select color and size variants, adjust quantity, and add items to the bag.
- **FR-5**: Users can add/remove items from Wishlist and persist Wishlist state in `localStorage`.
- **FR-6**: Users can update quantities, remove items, save items for later, toggle gift wrapping (`$6.00`), and apply/remove promo codes (e.g., `LUME15` for 15% off) on `/cart`.
- **FR-7**: Users can complete a validated Checkout form on `/checkout` and reach a simulated Order Confirmation screen.

### Non-Functional Requirements
- **NFR-1 (Visual Fidelity)**: Desktop (`1440px`) must closely match Figma tokens, radii, spacing, and typography.
- **NFR-2 (Type Safety)**: Strict TypeScript with zero `any` types in application code.
- **NFR-3 (Performance)**: Use `next/image`, Server Components for static catalog shell/data loading, and Client Components only where interactivity or browser storage is required.
- **NFR-4 (Accessibility)**: Semantic HTML, keyboard-navigable controls, `aria-label` on icon-only buttons, and visible focus states.
- **NFR-5 (Hydration Safety)**: Prevent React hydration mismatches when reading `localStorage`-backed Zustand stores.

---

## 6. Frontend-Only Limitations

- Checkout submission creates a client-side simulated order summary in memory/session state; no real payment is charged.
- Newsletter subscription and "Write a review" actions validate input and show client-side confirmation states without persisting to a remote server.
- Product counts in filter sidebars (e.g., `(112)`) will dynamically reflect the local mock catalog rather than hardcoded static numbers.

---

## 7. Acceptance Criteria

1. All 5 Figma-designed screens are implemented at `/`, `/shop`, `/products/[slug]`, `/cart`, and `/checkout`, plus `/wishlist` and `/checkout/confirmation`.
2. Cart and Wishlist persist across page reloads via `localStorage`.
3. `LUME15` promo code calculates 15% discount consistently across `/cart` and `/checkout`.
4. `npm run build` and `npx tsc --noEmit` succeed with zero errors.
5. Visual comparison against Figma screenshots at `1440px` desktop and responsive mobile/tablet viewports passes without layout overflow or broken assets.
