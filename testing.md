# QA & Testing Strategy — lumé.

## 1. TypeScript & Build Verification (Mandatory After Every Phase)
- Run `npx tsc --noEmit` to ensure zero TypeScript errors and zero `any` regressions.
- Run `npm run lint` to verify ESLint and Next.js rules pass.
- Run `npm run build` to verify static/dynamic Next.js App Router compilation succeeds.

## 2. Visual Regression & Figma Comparison
- Compare rendered pages at `1440px` desktop width against the 5 Figma frames (`01 · Homepage`, `02 · Shop`, `03 · Product Detail`, `04 · Cart`, `05 · Checkout`):
  - Verify `#f4f1ea` canvas, `#ffffff` surfaces, `#111111` inverse blocks, `#d2f25c` accents, and `#e5484d` sale badges.
  - Verify `Instrument Serif` (headings/wordmarks) and `DM Sans` (UI/body) weights, sizes, and tracking.
  - Verify `64px` desktop horizontal padding, `24px–32px` card radii, and `999px` pill buttons.
  - Verify no broken images or unstyled fallback fonts.

## 3. Responsive Testing
- Test at `375px` (mobile), `768px` (tablet), `1280px` (laptop), and `1440px` (desktop):
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Mobile navigation drawer opens/closes cleanly.
  - Shop filter sidebar collapses into a mobile drawer/sheet.
  - Cart and Checkout order summaries stack cleanly below line items/forms.

## 4. Functional & Persistence Testing
- **Catalog Filtering & Sorting**: Verify category chips, price slider, size/color filters, in-stock toggle, search query, sort order, and Grid/List toggle update results accurately and `Clear all` resets state.
- **Product Detail**: Verify thumbnail switching, color/size selection, disabled out-of-stock size handling, and `Add to bag` increments Header cart badge.
- **Cart & Wishlist Persistence (`localStorage`)**:
  - Add/update/remove cart items, toggle gift wrapping (`+$6.00`), apply/remove `LUME15` (`-15%`), reload page, and confirm state persists without hydration mismatch warnings.
  - Toggle wishlist hearts, reload page, and verify `/wishlist` retains saved items.
- **Form Validation**:
  - Submit `/checkout` with invalid/empty email, address, or card fields and verify inline Zod validation messages appear.
  - Submit valid form and verify navigation to `/checkout/confirmation` with accurate order summary and cleared cart.

## 5. Accessibility Checks
- Keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`) across menus, filters, accordions, and forms.
- Descriptive `alt` text on all product images and `aria-label` on icon-only buttons (Wishlist, Cart, Quantity `+/-`, Carousel arrows).
- Sufficient color contrast on `#111111` / `#ffffff` / `#d2f25c` surfaces.
