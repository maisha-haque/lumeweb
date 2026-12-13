# Design System & UI/UX Specification — lumé.

> **SINGLE SOURCE OF TRUTH** for visual implementation. All tokens, dimensions, typography, radii, and component specs below are extracted directly from Figma file `E-commerce — Lume` (`jLzjnM6rvHR3IXj3YwxKni`). Values not present in the Figma file are explicitly marked as **Unknown / Not in Figma**.

---

## 1. Figma File & Frame Inventory

### Pages
1. **`0:1` — `🖥️ Desktop — All Screens`**
   - `3:2` — `01 · Homepage` (`1440 × 4684`)
   - `9:229` — `02 · Shop — Product Listing` (`1440 × 3392`)
   - `10:526` — `03 · Product Detail` (`1440 × 4861`)
   - `11:736` — `04 · Cart` (`1440 × 2944`)
   - `12:956` — `05 · Checkout` (`1440 × 2284`)
2. **`2:2` — `🧩 Components`**
   - `2:76` — `Button` (747 × 119; variants: `Style=Primary`, `Style=Accent`, `Style=Outline`, `Style=Light`)
   - `2:77` — `Product Card` (`312 × 480`)
   - `2:102` — `Image assets` (14 named asset frames: `img/hero`, `img/sneaker`, `img/tote`, `img/headphones`, `img/watch`, `img/home`, `img/apparel`, `img/accessories`, `img/shirt`, `img/sweater`, `img/sunglasses`, `img/vase`, `img/toteDetail`, `img/toteLifestyle`)
   - `8:368` — `Header` (`1440 × 126`)
   - `8:489` — `Footer` (`1440 × 1131`)

### Missing / Uninspected Frames
- **Mobile & Tablet Frames**: None exist in the Figma file. Responsive behavior below `1440px` is an implementation adaptation (see Section 11).
- **Interactive Overlays / Drawers / Modals**: None designed in Figma (e.g., search results dropdown, size guide modal, review modal, mobile nav drawer).

---

## 2. Color Palette

### Core Figma Variables & Tokens
| Token Name | Hex / Value | Usage |
|---|---|---|
| `bg/canvas` | `#f4f1ea` | Primary warm cream page background, input backgrounds |
| `bg/surface` | `#ffffff` | Cards, header nav pill, product badges, secondary buttons |
| `bg/inverse` | `#111111` | Primary buttons, announcement bar, footer, active chips, sale banner |
| `bg/muted` | `#eae6dc` | Checkout order summary card, rating breakdown bar track |
| `text/primary` | `#111111` | Headings, body titles, active labels |
| `text/secondary` | `#6b675f` | Subtitles, metadata, placeholders, breadcrumbs |
| `text/inverse` | `#ffffff` | Text on `#111111` surfaces |
| `border/default` | `#e2ddd2` | Card/input/button borders, dividers |
| `brand/accent` | `#d2f25c` | Electric lime accent CTA, badges, cart count, guarantee card, footer wordmark |
| `brand/clay` | `#e8d5c4` | Reviewer avatar circle background (used in `10:809`, `10:831`) |
| `status/sale` | `#e5484d` | Sale nav link, `-20%` / `-15%` discount badges |
| `status/success` (inline) | `#218c45` | "Free" shipping & discount amount text in Cart/Checkout summary |

### Translucent & Alpha Colors (Observed in Figma CSS)
- `rgba(255, 255, 255, 0.72)` + `backdrop-blur-[12px]` + border `rgba(255, 255, 255, 0.6)` — Hero featured product chip
- `rgba(255, 255, 255, 0.8)` / `0.82` + `backdrop-blur-[10px]` — Category bento labels & Editorial tile overlay
- `rgba(255, 255, 255, 0.08)` + border `rgba(255, 255, 255, 0.16)` — Footer newsletter input
- `rgba(255, 255, 255, 0.08)` + border `rgba(255, 255, 255, 0.12)` — Sale banner countdown boxes
- `rgba(255, 255, 255, 0.10)` — Footer payment method pills
- `rgba(255, 255, 255, 0.12)` — Footer horizontal dividers
- `rgba(255, 255, 255, 0.20)` — Footer social icon circle borders

---

## 3. Typography

### Font Families
- **Display / Editorial Serif**: `Instrument Serif` (Regular `400` and Italic `400 italic`)
- **UI / Body Sans-Serif**: `DM Sans` (Regular `400`, Medium `500`, SemiBold `600`, variable `opsz: 14`)

### Type Scale
| Style Name | Font Family | Weight | Size | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|
| Footer Wordmark | `Instrument Serif` | 400 | `440px` | `1.0` | `-17.6px` | Oversized footer `lumé.` wordmark |
| Rating Hero Stat | `Instrument Serif` | 400 | `112px` | `1.0` | `-3.36px` | PDP `4.8` review score |
| Hero Display | `Instrument Serif` | 400 / Italic | `96px` | `1.0` | `-2.88px` | Homepage hero headline |
| `Display/L` | `Instrument Serif` | 400 / Italic | `72px` | `1.05` | `-1.44px` | Section titles, Shop/Cart titles, Footer CTA |
| PDP Stat / Title | `Instrument Serif` | 400 / Italic | `60px–64px` | `1.05` | `-1.2px` / `-1.28px` | PDP product title (`60px`), Bento stats (`64px`) |
| Checkout Title | `Instrument Serif` | 400 / Italic | `56px` | `1.05` | `-1.12px` | Checkout page heading |
| `Display/M` | `Instrument Serif` | 400 | `48px` | `1.1` | `-0.48px` | Stat badge `-30%`, Order total `$527.31` |
| Wordmark / Promo | `Instrument Serif` | 400 | `40px–44px` | `1.1` | `-0.4px` / `-0.44px` | Header/Footer `lumé.` logo (`40px`), Promo tiles (`44px`) |
| `Heading/H3` | `DM Sans` | 600 | `24px` | `1.3` | `-0.24px` | Checkout section headers, Cart item titles, Order summary |
| PDP Price | `DM Sans` | 600 | `28px` | `1.3` | `-0.28px` | PDP main price |
| `Heading/H4` | `DM Sans` | 600 | `18px` | `1.4` | `-0.09px` | Product Card title/price, Filters header, Accordions |
| `Body/L` | `DM Sans` | 400 | `18px` | `1.6` | `0` | Hero subtitle, PDP description, Sale banner copy |
| `Body/M` | `DM Sans` | 400 | `16px` | `1.5` | `0` | Standard body text, form inputs, footer links |
| `Body/S` | `DM Sans` | 400 | `14px` | `1.5` | `0` | Breadcrumbs, card category/rating, helper text |
| `Label/M` | `DM Sans` | 500 | `15px` | `1.2` | `0` | Nav links, buttons, filter chips, stepper labels |
| `Label/S` | `DM Sans` | 500 | `13px` | `1.2` | `0` | Announcement bar, badges, form field labels, underlined links |
| `Overline` | `DM Sans` | 600 | `12px` | `1.2` | `0.96px` (`8%`) | Uppercase section eyebrows (`BROWSE`, `CURATED FOR YOU`) |
| Micro Badge | `DM Sans` | 500 | `11px` | `1.2` | `0` | Cart & checkout thumbnail count badges |

---

## 4. Layout Dimensions & Spacing System

- **Desktop Canvas Width**: `1440px`
- **Horizontal Page Padding**: `64px` (`px-16`) across Header, all main page sections, and Footer.
- **Section Vertical Gaps**:
  - Standard section bottom padding: `96px` (`pb-24`)
  - Section header to content gap: `40px` (`gap-10`)
  - Grid / Bento / Card gaps: `16px` (Hero, Category bento, Service highlights, Reviews), `28px × 48px` (Shop 3-col product grid), `32px` (Cart 2-col layout), `56px` (PDP 2-col layout), `64px` (Checkout 2-col layout).
- **Key Container Widths**:
  - `Product Card`: `312px` wide (`380px` image height)
  - `Filters` sidebar (Shop): `280px` wide
  - `Order summary` (Cart): `440px` wide
  - `Order summary` (Checkout): `480px` wide
  - `Hero copy` card: `600px` wide × `680px` tall

---

## 5. Border Radius & Shadows

### Border Radius
- **Pills / Circles / Icon Buttons**: `999px` (`rounded-full`)
- **Footer Top Corners**: `40px` (`rounded-t-[40px]`)
- **Large Cards / Hero / Banners / Summary**: `32px` (`rounded-[32px]`)
- **Medium Cards / Category Bento / Checkout Sections**: `24px`–`28px`
- **Product Card Image / Feature Cards / Gift Card**: `24px`
- **Inputs / Dropdowns / Promo Code / Thumbnails**: `12px`–`16px` (`14px` standard checkout input)
- **Checkboxes**: `6px`

### Shadows
- **Cart `Order summary` card** (`11:890`): `0px 12px 32px -8px rgba(18, 15, 10, 0.08)`
- All other cards rely on flat surface contrast (`#ffffff` on `#f4f1ea`) or `1px`–`1.5px` `#e2ddd2` borders rather than drop shadows.

---

## 6. Component Specifications

### `Button` (`2:76`)
- Pill shape (`rounded-[999px]`), padding `pl-[24px] pr-[8px] py-[8px]` (when icon shown), `gap-[14px]`, `DM Sans Medium 15px`.
- Optional circular trailing icon (`36 × 36px`, `rounded-full`) with `16px` arrow icon.
- **Variants**:
  - `Primary`: `#111111` bg, `#ffffff` text, `#d2f25c` icon circle
  - `Accent`: `#d2f25c` bg, `#111111` text, `#111111` icon circle
  - `Outline`: `1.5px solid #e2ddd2` border, `#111111` text, `#111111` icon circle
  - `Light`: `#ffffff` bg, `#111111` text, `#111111` icon circle

### `Product Card` (`2:77`)
- Width `312px`, vertical stack `gap-[14px]`.
- Image container: `312 × 380px`, `rounded-[24px]`, `object-cover`.
  - Top-left optional `Badge` (`px-3 py-1.5 rounded-full`, `#d2f25c` + `#111111` text for `New in`/`Best seller`, or `#e5484d` + `#ffffff` text for `-20%`/`-15%`).
  - Top-right `Wishlist` circle button (`40 × 40px`, `#ffffff` bg, `18px` heart icon).
  - Bottom-left optional `Quick add` pill (`#111111` bg, `#ffffff` text, `16px` plus icon).
- Info block (`pt-1 px-1 gap-2`):
  - Title row: Product name + price (`DM Sans SemiBold 18px`).
  - Meta row: Category + variant count (`DM Sans Regular 14px #6b675f`) + Star icon & rating (`4.9 (212)`).
  - Swatches row (`h-[20px]` color dots).

### `Header` (`8:368`)
- Top `Announcement bar`: `#111111` bg, `px-16 py-2.5`, `13px` `#ffffff` (`EN · USD $`, centered promo with arrows, `Track order · Help`).
- `Navigation` bar: `px-16 py-5`, `lumé.` wordmark (`40px Instrument Serif`), centered `#ffffff` pill menu (`p-1.5 rounded-full`, active item `#111111` pill with `#ffffff` text; `Sale` in `#e5484d`), right action cluster: `Search products…` pill (`220 × 44px`), `Account`, `Wishlist`, and `Cart` (`44 × 44px`, `#111111` bg with `#d2f25c` `18 × 18px` count badge).

### `Footer` (`8:489`)
- `#111111` bg, `rounded-t-[40px]`, `pt-20 px-16`, `gap-14`.
- Top newsletter row: `72px Instrument Serif` headline + `520 × 64px` pill input with `#d2f25c` `Subscribe` button.
- 4 link columns (`Shop`, `Help`, `Company`, `Get in touch`) + brand bio & 4 social icon circles.
- Legal row + 6 payment method pills (`VISA`, `Mastercard`, `Amex`, `Apple Pay`, `G Pay`, `PayPal`).
- Bottom clipped `440px` `lumé.` wordmark in `#d2f25c`.

---

## 7. Image & Visual Assets

All 14 raster/editorial assets are defined on the `🧩 Components` page under `Image assets` (`2:102`):
- `img/hero`, `img/sneaker`, `img/tote`, `img/headphones`, `img/watch`, `img/home`, `img/apparel`, `img/accessories`, `img/shirt`, `img/sweater`, `img/sunglasses`, `img/vase`, `img/toteDetail`, `img/toteLifestyle`.
- **Important**: Temporary Figma MCP asset URLs expire after 7 days. During implementation, download all required PNGs/SVGs locally into `public/images/` and `public/icons/` (or replace UI icons with `lucide-react`).

---

## 8. Responsive Breakpoints & Behavior (Implementation Adaptation)

Because Figma only provides `1440px` desktop frames, the following breakpoints will be used during implementation:
- **Mobile (`< 768px`)**: Single-column layouts, `px-4` (`16px`) horizontal padding, collapsible mobile menu drawer, filter drawer/sheet on `/shop`, stacked gallery + buy box on `/products/[slug]`, stacked summary below line items on `/cart` and `/checkout`.
- **Tablet (`768px – 1279px`)**: `px-8` (`32px`) padding, 2-column product grids, condensed header actions.
- **Desktop (`>= 1280px` / `1440px` max container)**: Exact Figma `px-16` (`64px`) padding and multi-column layouts.

---

## 9. Unknowns / Not Specified in Figma

- Exact hex values of individual color dots inside the `Swatches` SVG (`2:98`) and `Group/Color` SVG (`9:385`) — must be sampled or inspected from the SVG assets when downloaded.
- Hover, focus-visible, active, error, and empty-state visual styles.
- Dropdown menu contents for `Collections` in Header and `Sort by` in Shop.
- Exact modal/drawer designs for `Size guide`, `Write a review`, `Track order`, and `Account`.
