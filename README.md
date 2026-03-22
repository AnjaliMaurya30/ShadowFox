# Craftoria

Craftoria is a premium handmade ecommerce frontend built for an internship task focused on better product discovery, filtering, sorting, and checkout UX.

The storefront is designed as a boutique handmade brand with warm visuals, responsive layouts, wishlist and cart persistence, a multi-step checkout flow, Supabase-powered product loading, and a graceful local fallback catalog.

## What This Project Includes

- Boutique multi-page ecommerce experience for handmade products
- Fully responsive UI across desktop, tablet, and mobile
- Home, shop, product detail, wishlist, cart, checkout, order success, about, contact, and 404 pages
- Product search, sorting, active filter chips, and layered filtering
- Wishlist, cart, recently viewed products, and coupon support
- Multi-step checkout with validation and sticky order summary
- Online product imagery with local artwork fallback if remote images fail
- Supabase product fetching with automatic fallback to local curated product data
- INR-based storefront pricing and totals

## Product Categories

- Handmade candles
- Jewelry
- Organic soaps
- Crochet items
- Resin art

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router 7
- TypeScript
- Supabase JavaScript client
- Lucide React

## Key UX Highlights

- Premium visual direction with warm boutique styling
- Fast-feeling product browsing with clear discovery controls
- Desktop sidebar filters and mobile filter drawer
- Strong product cards with quick add, wishlist, badges, and hover motion
- Product detail experience with gallery, quantity controls, customization input, related products, and recently viewed support
- Checkout split into clear shipping, delivery/payment, and review steps

## Pages

- `/`
- `/shop`
- `/shop/:productId`
- `/wishlist`
- `/cart`
- `/checkout`
- `/order-success`
- `/about`
- `/contact`
- `*` for 404

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create the environment file

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 3. Add Supabase credentials if you want live product data

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Supabase is optional. If the variables are missing or Supabase is unavailable, the app still works using the local product dataset.

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

### 6. Preview the production build locally

```bash
npm run preview
```

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` runs TypeScript checks and creates the production build
- `npm run preview` previews the production build locally

## Supabase Setup

The frontend reads from the `products` table when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured.

Schema file:

- `supabase/schema.sql`

Required columns:

- `id`
- `title`
- `category`
- `price`
- `rating`
- `description`
- `images`
- `customizable`
- `availability`

Optional supported columns:

- `old_price`
- `reviews_count`
- `badge`
- `short_description`
- `popularity`
- `is_new`
- `material`
- `featured`
- `best_seller`
- `created_at`

## Data and Fallback Behavior

- Live products are fetched from Supabase when configured
- If Supabase is not configured, empty, or unavailable, the app automatically falls back to the local curated catalog
- Filtering, sorting, cart, wishlist, and checkout behavior remain the same in both modes
- Cart, wishlist, coupon code, recently viewed products, and the latest placed order are stored in local storage

## Pricing Notes

- The storefront displays prices in Indian Rupees
- Shipping, coupon totals, and filter ranges are also shown in INR
- If incoming product prices look USD-like, they are normalized for INR display in the frontend

## Coupon Codes

- `HAVEN10` for 10% off
- `FREESHIP` for free standard shipping

## Project Structure

```text
src/
  assets/
  components/
    cart/
    checkout/
    home/
    layout/
    product/
    shop/
    ui/
  context/
  data/
  hooks/
  lib/
  pages/
  types/
  utils/
public/
supabase/
```

## Important Files

- `src/lib/productService.ts` handles Supabase fetching and local fallback
- `src/lib/supabase.ts` configures the Supabase client
- `src/data/fallbackProducts.ts` stores the curated fallback catalog
- `src/data/onlineProductImages.ts` stores product-specific online image assignments
- `src/utils/productFilters.ts` contains filtering and sorting utilities
- `src/utils/order.ts` contains shipping, coupon, and order helpers
- `src/context/` contains cart, wishlist, filters, products, and recently viewed state

## Final Notes

- This is a frontend-first ecommerce project with no live payment processing
- Authentication and persistent order storage are outside the current scope
- The project is ready to run immediately after installing dependencies
- The internship focus is reflected in the strongest parts of the build: filtering, sorting, discovery UX, and checkout flow
