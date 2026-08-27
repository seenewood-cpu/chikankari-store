# Noor Chikankari Store — Architecture

## Overview

Noor is a premium international e-commerce website selling authentic Lucknowi Chikankari hand-embroidered dresses. It targets USA, UK, and Arab/GCC customers. The site is a fully client-side rendered Next.js application deployed to Cloudflare Pages as a static export. Data is stored in Supabase (PostgreSQL). An admin panel allows managing products, images, orders, and settings — all persisted to Supabase via client-side API calls.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.3.1 |
| UI Library | React | 19.2.8 |
| Language | TypeScript | ^5 |
| Styling | Tailwind CSS v4 + `@tailwindcss/postcss` | ^4 |
| State Management | Zustand | ^5.0.15 |
| Database | Supabase (PostgreSQL + REST API) | — |
| Auth | Supabase Auth (email/password) | — |
| Animations | Framer Motion | ^13.1.0 |
| Icons | Lucide React | ^1.31.0 |
| Utility | clsx | ^2.1.1 |
| Fonts | Inter (body) + Cormorant Garamond (heading) | via `next/font/google` |
| Linting | ESLint 9 + eslint-config-next | ^9 |
| Hosting | Cloudflare Pages (static export) | — |
| Deploy Tool | Wrangler CLI | ^4.123.0 |

---

## Project Structure

```
chikankari-store/
├── public/
│   └── images/              # SVG placeholder images
│       ├── hero.svg
│       ├── craft-artisan.svg
│       ├── collection-bridal.svg
│       ├── collection-everyday.svg
│       ├── product-ethereal.svg
│       └── placeholder.svg
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── layout.tsx        # Root layout (fonts, Navbar, Footer)
│   │   ├── page.tsx          # Homepage
│   │   ├── globals.css       # Tailwind v4 theme + global styles
│   │   ├── shop/page.tsx     # Product listing with filters + grid + ProductModal
│   │   ├── product/          # Product detail (static page + client component)
│   │   │   ├── page.tsx      # Reads slug from query params, renders ProductPageClient
│   │   │   └── ProductPageClient.tsx  # Full product detail (gallery, size/color, related)
│   │   ├── collections/[slug]/ # Collection detail (SSG + client)
│   │   ├── cart/page.tsx     # Shopping cart
│   │   ├── checkout/page.tsx # Multi-step checkout
│   │   ├── account/page.tsx  # Login + account tabs
│   │   ├── about/page.tsx    # Brand story
│   │   ├── our-craft/page.tsx # Embroidery process + styles
│   │   ├── contact/page.tsx  # Contact form
│   │   ├── faq/page.tsx      # Accordion FAQs
│   │   ├── shipping-returns/page.tsx
│   │   ├── size-guide/page.tsx
│   │   └── admin/            # Admin panel (Supabase Auth)
│   │       ├── layout.tsx    # Auth guard + sidebar navigation
│   │       ├── login/page.tsx # Admin login page
│   │       ├── page.tsx      # Dashboard (stats, recent orders)
│   │       ├── products/page.tsx  # Product CRUD + ImageManager
│   │       ├── images/page.tsx    # Site image manager
│   │       ├── orders/page.tsx    # Order management
│   │       └── settings/page.tsx  # Store settings
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Fixed top nav (mobile menu, currency, cart)
│   │   │   └── Footer.tsx         # 4-column footer
│   │   ├── product/
│   │   │   ├── ProductCard.tsx    # Grid card (shows images[0], opens modal or links)
│   │   │   └── ProductModal.tsx   # Quick-view modal (image carousel, add to cart)
│   │   └── ui/
│   │       ├── Button.tsx         # forwardRef button with variants
│   │       └── ImageWithFallback.tsx  # <img> with error fallback + src sync
│   └── lib/
│       ├── supabase.ts        # Supabase client singleton
│       ├── db.ts              # Data access layer (CRUD via Supabase REST API)
│       ├── data.ts            # Product/Collection/Review types + seed data
│       ├── images.ts          # Centralized image URL config
│       ├── image-utils.ts     # Google Drive link converter
│       ├── hooks.ts           # useProducts, useCollections, useProduct
│       ├── store.ts           # Cart store (Zustand — localStorage)
│       ├── admin-store.ts     # Admin store (Zustand — Supabase-backed)
│       ├── auth-store.ts      # Admin auth store (Supabase Auth)
│       ├── currencies.ts      # USD/GBP/AED/SAR conversion
│       └── utils.ts           # cn() helper (clsx)
├── supabase/
│   ├── config.toml            # Supabase project config
│   ├── migrations/            # Database migrations
│   │   └── 20260819140232_init_schema.sql
│   └── seed.sql               # Additional seed data
├── supabase-schema.sql        # Full schema + seed + RLS policies
├── .env.local                 # Supabase credentials (gitignored)
├── next.config.ts             # output: "export", images: { unoptimized: true }
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── package.json
├── architecture.md            # This file
├── credentials.md             # All keys and credentials (gitignored)
├── CLAUDE.md                  # Points to AGENTS.md
└── AGENTS.md                  # Next.js agent rules
```

---

## Data Architecture

### Data Layer

All data is stored in **Supabase** (hosted PostgreSQL). The cart remains in browser localStorage (per-user, no sync needed).

1. **Supabase Database** — 6 tables: `products`, `collections`, `orders`, `reviews`, `site_images`, `settings`
2. **Client-side stores** — Zustand stores that fetch from Supabase on mount:
   - `useAdminStore` — Products, collections, orders, site images (fetched from Supabase)
   - `useCartStore` — Cart items, currency (persisted to localStorage)
   - `useAuthStore` — Admin session (Supabase Auth)
3. **Data access layer** — `src/lib/db.ts` contains all Supabase REST API calls

### Database Schema

| Table | Purpose | RLS |
|---|---|---|
| `products` | Product catalog | Public read, admin write |
| `collections` | Collection groupings | Public read, admin write |
| `orders` | Customer orders | Public read, admin write |
| `reviews` | Product reviews | Public read, admin write |
| `site_images` | CMS image URLs | Public read, admin write |
| `settings` | Store configuration | Public read, admin write |

### Data Flow

```
Admin Panel (add/edit/delete)
    ↓
Zustand admin-store (set state)
    ↓
Supabase REST API (POST/PUT/DELETE to database)
    ↓
useProducts() hook (fetches from Supabase on mount)
    ↓
fixProductImages() → convertGoogleDriveLink() on all image URLs
    ↓
Shop / ProductCard / ProductModal / ProductPageClient / Cart (renders products)
```

### Key Types

```typescript
// src/lib/data.ts
interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;              // USD base price
  compareAtPrice?: number;    // Original price (shown as strikethrough)
  description: string;
  shortDescription: string;
  images: string[];            // Array of image URLs
  category: string;
  fabric: string;
  embroideryStyle: string;
  hoursOfHandwork: number;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  collection?: string;         // "bridal-chikankari" | "everyday-elegance"
}

interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}
```

---

## Image Architecture

### Strategy

- All images use `<img>` tags (NOT `next/image`) because `output: "export"` disables image optimization.
- `ImageWithFallback` component wraps every `<img>` with error fallback to `/images/placeholder.svg`.
- Google Drive share links are auto-converted to `lh3.googleusercontent.com/d/{FILE_ID}` CDN URLs.
- Product image URLs are stored in the Supabase `site_images` table.

### Google Drive Link Conversion (`src/lib/image-utils.ts`)

| Input Format | Converted To |
|---|---|
| `https://drive.google.com/file/d/{ID}/view?usp=sharing` | `https://lh3.googleusercontent.com/d/{ID}` |
| `https://drive.google.com/open?id={ID}` | `https://lh3.googleusercontent.com/d/{ID}` |
| `https://drive.google.com/uc?id={ID}&export=view` | `https://lh3.googleusercontent.com/d/{ID}` |
| Already contains `lh3.googleusercontent.com` | Returned as-is |
| Non-Google-Drive URL | Returned as-is |

### ImageWithFallback (`src/components/ui/ImageWithFallback.tsx`)

- Uses `useState(src)` + `useEffect([src])` to sync with parent prop changes.
- Sets `crossOrigin="anonymous"` and `referrerPolicy="no-referrer"` for Google Drive CDN compatibility.
- On error, falls back to `/images/placeholder.svg` (one-time fallback, resets when `src` changes).

### ImageManager (admin panel)

- Shared between Add and Edit product modals.
- Features: live preview carousel, thumbnail strip with click-to-select, add/remove/reorder images, Google Drive URL input, move left/right buttons.
- On save, processes all URLs through `convertGoogleDriveLink()` and filters empty strings.

### Placeholder Images

SVG placeholders in `public/images/` with dark contrasting colors (visible against ivory background):
- `hero.svg` — Hero banner
- `craft-artisan.svg` — Artisan/craft section
- `collection-bridal.svg` — Bridal collection
- `collection-everyday.svg` — Everyday collection
- `product-ethereal.svg` — Default product image
- `placeholder.svg` — Error fallback

---

## State Management

### Cart Store (`src/lib/store.ts`)

- Persisted to localStorage as `chikankari-cart`.
- State: `items: CartItem[]`, `currency: Currency`.
- Actions: `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `setCurrency`.
- Cart items are keyed by `productId + size + color` (increments quantity on duplicate).

### Admin Store (`src/lib/admin-store.ts`)

- Fetches from Supabase on mount. No localStorage persistence.
- State: `products`, `collections`, `siteImages`, `orders`, `lastFetched`.
- Actions: `loadAll`, `addProduct`, `updateProduct`, `deleteProduct`, `updateCollection`, `updateSiteImage`, `updateOrderStatus`.
- 2-second debounce prevents rapid re-fetches across components.
- No fallback to default products — if Supabase has 0 products, store shows 0.

### Data Fetching Pattern (`src/lib/hooks.ts`)

```typescript
export function useProducts(): Product[] {
  const products = useAdminStore((s) => s.products);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll(); // Fetches from Supabase on component mount
  }, [loadAll]);

  return fixProductImages(products);
}
```

Every page that displays products calls `loadAll()` on mount. The 2-second debounce ensures only one fetch happens even if multiple components mount simultaneously.

### Admin Authentication (`src/lib/auth-store.ts`)

```typescript
interface AuthStore {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: { email: string; id: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}
```

- Uses Supabase Auth (`signInWithPassword` / `signOut` / `getSession`).
- No localStorage — session managed by Supabase client SDK.
- Admin layout checks session on mount, redirects to `/admin/login` if unauthenticated.

---

## Routing

### Static Export

`next.config.ts` sets `output: "export"` — all pages are pre-rendered as static HTML at build time.

### Routes

| Path | Type | Description |
|---|---|---|
| `/` | Static | Homepage (hero, bestsellers, categories, story, collections, testimonials, newsletter) |
| `/shop` | Static | Product grid with filters (category, fabric, embroidery, price) + ProductModal. Filters on LEFT, product grid on RIGHT. |
| `/product?slug={slug}` | Static | Product detail with image gallery, size/color selectors, add to cart. Works for ALL products. |
| `/collections/[slug]` | SSG | Collection page with hero + product grid (bridal-chikankari, everyday-elegance) |
| `/cart` | Static | Shopping cart with quantity controls, order summary |
| `/checkout` | Static | Multi-step checkout (Info → Payment → Confirmation) |
| `/account` | Static | Login form + account tabs (orders, wishlist, addresses) |
| `/about` | Static | Brand story, mission, values |
| `/our-craft` | Static | Embroidery process, 6 styles, artisan section |
| `/contact` | Static | Contact form + contact info sidebar |
| `/faq` | Static | 10 accordion FAQs |
| `/shipping-returns` | Static | Shipping zones + returns policy |
| `/size-guide` | Static | Size table (XS–XXL) + measurement guide |
| `/admin` | Static | Admin dashboard (requires Supabase Auth login) |
| `/admin/login` | Static | Admin login page |
| `/admin/products` | Static | Product CRUD with ImageManager (requires login) |
| `/admin/images` | Static | Site image URL manager (requires login) |
| `/admin/orders` | Static | Order list with status updates (requires login) |
| `/admin/settings` | Static | Store details, email, commerce settings (requires login) |

### Product Detail Pages

The product detail page is a single static page at `/product` that reads the product slug from the query string (`/product?slug={slug}`). This approach works for **all** products because product data is loaded client-side from Supabase via `useProducts()`.

All product links across the site use the format `/product?slug={slug}`:
- **ProductCard** — Product name links to `/product?slug={slug}`, image click opens ProductModal (or links if no `onClick`).
- **ProductModal** — "View Full Details" link navigates to `/product?slug={slug}`.
- **ProductPageClient** — "You May Also Like" section filters by `product.category` and links to `/product?slug={slug}`.
- **Cart page** — Product image and name link to `/product?slug={slug}`.

---

## Component Architecture

### Layout Components

- **Navbar** — Fixed top (h-[72px]), mobile hamburger menu, desktop nav links, centered "Noor" logo, currency switcher (USD/GBP/AED/SAR), search icon, cart badge.
- **Footer** — 4-column grid (Brand, Shop, About, Help) with social links and copyright.

### Product Components

- **ProductCard** — Displays `product.images[0]` with hover zoom. Shows "New" badge, wishlist heart icon. Product name always links to `/product?slug={slug}` (opens dedicated product page). Image click opens ProductModal if `onClick` prop is provided, otherwise also links to product page.
- **ProductModal** — Quick-view overlay with full image gallery (carousel with arrows + dots), size/color selectors, quantity picker, add-to-cart button. "View Full Details" link at bottom navigates to `/product?slug={slug}`. Uses `convertGoogleDriveLink()` on all images.
- **ProductPageClient** — Dedicated product detail page with image gallery (thumbnail strip), size/color selectors, quantity picker, add-to-cart, trust signals, accordion details (Product Details, Care Instructions, Shipping & Returns), customer reviews, and "You May Also Like" section filtered by `product.category`.

### UI Components

- **Button** — `forwardRef` button with variants: `primary` (charcoal bg), `secondary` (sage bg), `outline` (border), `ghost` (transparent). Sizes: `sm`, `md`, `lg`.
- **ImageWithFallback** — `<img>` with `crossOrigin="anonymous"`, `referrerPolicy="no-referrer"`, error fallback to placeholder SVG. Syncs `src` via `useEffect`.

### Admin Components

- **Admin Layout** (`src/app/admin/layout.tsx`) — Auth guard that checks `useAuthStore().isAuthenticated` on mount (with session check). Unauthenticated users are redirected to `/admin/login`. Renders the fixed sidebar (w-64, charcoal bg) with navigation links, "Sign Out" button, and "Back to Store" link. The login page renders without the sidebar.
- **Admin Login** (`src/app/admin/login/page.tsx`) — Email/password form with show/hide toggle, loading state, error message. Uses `supabase.auth.signInWithPassword()`.
- **ImageManager** — Shared between Add/Edit product modals. Manages `string[]` of image URLs with preview carousel, thumbnail strip, add/remove/reorder, Google Drive URL input.

---

## Styling

### Theme (`src/app/globals.css`)

Tailwind CSS v4 with `@theme inline` directive defining custom colors:

| Token | Hex | Usage |
|---|---|---|
| `ivory` | `#FAF8F5` | Page background |
| `ivory-dark` | `#F0EDE8` | Card backgrounds, borders |
| `sage` | `#A8B5A0` | Accent, buttons |
| `sage-light` | `#C5D1BE` | Hover states |
| `sage-dark` | `#8A9A80` | Active states |
| `dusty-rose` | `#D4A5A5` | Accent, categories |
| `dusty-rose-light` | `#E8C4C4` | Light accent |
| `charcoal` | `#2D2D2D` | Text, primary buttons |
| `charcoal-light` | `#4A4A4A` | Secondary text |
| `gold` | `#C9A96E` | Ratings, badges, links |
| `gold-light` | `#D4BC8B` | Hover gold |
| `cream` | `#FDFCFA` | White alternative |

### Typography

- **Heading font**: Cormorant Garamond (serif) — `--font-heading`
- **Body font**: Inter (sans-serif) — `--font-body`
- Applied via `font-heading` and `font-body` Tailwind classes.

### Text Direction

- The root `<html>` element in `layout.tsx` has `dir="ltr"` — this is the single source of truth for text direction.
- The site is LTR only. No RTL support is implemented.

---

## Currency System (`src/lib/currencies.ts`)

| Currency | Symbol | Rate (vs USD) |
|---|---|---|
| USD | `$` | 1.00 |
| GBP | `£` | 0.79 |
| AED | `د.إ` | 3.67 |
| SAR | `﷼` | 3.75 |

- All product prices are stored in USD.
- `convertPrice(priceUSD, currency)` converts at runtime.
- `formatPrice(amount, currency)` formats with appropriate symbol placement (AED/SAR use symbol-first with space).
- Currency is stored in the cart store and persisted across sessions.

---

## Deployment

### Build

```bash
npm run build    # next build → static export to out/
```

### Deploy to Cloudflare Pages

```bash
npx wrangler pages deploy out --project-name=chikankari-store --branch=main --commit-dirty=true
```

- Requires OAuth login via `wrangler login` (session stored in `~/.wrangler/config/default.toml`).
- Each deploy uploads to a new preview URL (e.g., `https://xxxxx.chikankari-store.pages.dev`).
- Production URL: `https://chikankari-store.pages.dev` (if custom domain configured).

### Environment Variables (`.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public API key |
| `NEXT_PUBLIC_SITE_URL` | (Optional) Metadata base URL, defaults to `https://noorchikankari.com` |

---

## Known Limitations

1. **No real payment** — Checkout has a placeholder card form. Needs Stripe/similar integration.
2. **No real customer authentication** — Customer account page has a login form UI but no real auth system.
3. **Hardcoded currency rates** — Exchange rates are static, not live.
4. **Image hosting** — Uses Google Drive CDN links. Products added with broken links show the placeholder SVG.
5. **Product URLs not SEO-friendly** — Product detail pages use query strings (`/product?slug=xxx`) instead of clean paths (`/product/xxx`) to support admin-added products under static export.
6. **Admin auth is client-side only** — Supabase Auth session is checked in the browser. No server-side middleware guard (static export limitation).

---

## File Inventory

### Source Files (39 total)

| Directory | Files |
|---|---|
| `src/app/` | `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico` |
| `src/app/shop/` | `page.tsx` |
| `src/app/product/` | `page.tsx` (query-param based), `ProductPageClient.tsx` |
| `src/app/collections/[slug]/` | `page.tsx`, `CollectionPageClient.tsx` |
| `src/app/cart/` | `page.tsx` |
| `src/app/checkout/` | `page.tsx` |
| `src/app/account/` | `page.tsx` |
| `src/app/about/` | `page.tsx` |
| `src/app/our-craft/` | `page.tsx` |
| `src/app/contact/` | `page.tsx` |
| `src/app/faq/` | `page.tsx` |
| `src/app/shipping-returns/` | `page.tsx` |
| `src/app/size-guide/` | `page.tsx` |
| `src/app/admin/` | `layout.tsx` (auth guard), `page.tsx` |
| `src/app/admin/login/` | `page.tsx` |
| `src/app/admin/products/` | `page.tsx` |
| `src/app/admin/images/` | `page.tsx` |
| `src/app/admin/orders/` | `page.tsx` |
| `src/app/admin/settings/` | `page.tsx` |
| `src/components/layout/` | `Navbar.tsx`, `Footer.tsx` |
| `src/components/product/` | `ProductCard.tsx`, `ProductModal.tsx` |
| `src/components/ui/` | `Button.tsx`, `ImageWithFallback.tsx` |
| `src/lib/` | `supabase.ts`, `db.ts`, `data.ts`, `images.ts`, `image-utils.ts`, `hooks.ts`, `store.ts`, `admin-store.ts`, `auth-store.ts`, `currencies.ts`, `utils.ts` |

### Public Assets (11 files)

| File | Purpose |
|---|---|
| `public/images/hero.svg` | Homepage hero banner |
| `public/images/craft-artisan.svg` | Craft/heritage section |
| `public/images/collection-bridal.svg` | Bridal collection cover |
| `public/images/collection-everyday.svg` | Everyday collection cover |
| `public/images/product-ethereal.svg` | Default product image |
| `public/images/placeholder.svg` | Error fallback for broken images |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Default Next.js assets |

### Config Files (8 total)

| File | Purpose |
|---|---|
| `package.json` | Dependencies, scripts |
| `tsconfig.json` | TypeScript config (path alias `@/*` → `./src/*`) |
| `next.config.ts` | Static export, unoptimized images |
| `postcss.config.mjs` | Tailwind CSS v4 PostCSS plugin |
| `eslint.config.mjs` | ESLint 9 flat config |
| `.env.local` | Supabase credentials (gitignored) |
| `architecture.md` | This document |
| `credentials.md` | All keys and credentials (gitignored) |
