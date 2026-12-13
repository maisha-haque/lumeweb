# Project Setup — lumé. E-Commerce

> **Note**: Do NOT run these installation or configuration commands during the planning phase. This document defines the exact setup procedure for the implementation phase.

---

## 1. Current Workspace Baseline

The repository is already initialized with:
- **Next.js**: `16.5.0` (App Router)
- **React / React DOM**: `19.3.1`
- **Tailwind CSS**: `4.3.3` + `@tailwindcss/turbopack` `4.3.3`
- **TypeScript**: `^5`
- **ESLint**: `^10` + `eslint-config-next` `16.5.0`

---

## 2. Dependencies to Install

When ready to begin implementation, install the agreed frontend packages:

```bash
npm install zustand lucide-react framer-motion react-hook-form zod @hookform/resolvers
```

### Package Summary
- `zustand` — Global client state for Cart, Wishlist, and Order Confirmation with `persist` middleware (`localStorage`).
- `lucide-react` — Crisp UI icons matching Figma's icon slots.
- `framer-motion` — Smooth transitions for category tabs, accordions, drawers, and product cards.
- `react-hook-form` + `zod` + `@hookform/resolvers` — Type-safe form handling and schema validation on Checkout and Newsletter forms.

---

## 3. Font & Tailwind v4 Configuration

### `app/layout.tsx`
Replace the starter `Geist` / `Geist_Mono` fonts with Google Fonts via `next/font/google`:
- `Instrument_Serif` (weight `"400"`, styles `["normal", "italic"]`, variable `--font-serif`)
- `DM_Sans` (weights `["400", "500", "600"]`, variable `--font-sans`)

### `app/globals.css`
Define `@theme inline` tokens in Tailwind CSS v4 matching `design.md`:
- `--color-canvas: #f4f1ea`
- `--color-surface: #ffffff`
- `--color-inverse: #111111`
- `--color-muted: #eae6dc`
- `--color-text-primary: #111111`
- `--color-text-secondary: #6b675f`
- `--color-text-inverse: #ffffff`
- `--color-border-default: #e2ddd2`
- `--color-accent: #d2f25c`
- `--color-clay: #e8d5c4`
- `--color-sale: #e5484d`
- `--color-success: #218c45`
- `--font-sans` and `--font-serif` mapped to `DM Sans` and `Instrument Serif`.

---

## 4. Next.js & TypeScript Configuration

- **TypeScript (`tsconfig.json`)**: Keep `"strict": true` enabled; ensure `@/*` path alias resolves to project root.
- **Next.js (`next.config.ts`)**: Configure `images` if any local or static asset optimization options are needed (all Figma assets will be stored locally in `public/images/`).
- **Environment Variables**: None required (frontend-only project with no external APIs or secrets).

---

## 5. Development & Verification Commands

```bash
npm run dev       # Start local Next.js dev server
npx tsc --noEmit  # Run TypeScript type check
npm run lint      # Run ESLint
npm run build     # Verify production build
```
