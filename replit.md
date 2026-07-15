# Kanz Bakery

A full-stack web app for Kanz Bakery — artisan breads, pastries, cakes, and more. Users can browse the menu, add items to cart, rate items, and schedule bulk or catering orders.

## Run & Operate

- `pnpm --filter @workspace/kanz-bakery run dev` — frontend (port 5000, main preview)
- `pnpm --filter @workspace/api-server run dev` — API server (port 8080, serves `/api`)
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend**: React 19, Vite 7, Tailwind CSS 4, wouter (routing), TanStack Query
- **API**: Express 5, runs on port 8080
- **DB**: PostgreSQL + Drizzle ORM (`lib/db`)
- **Fonts**: Playfair Display (serif headings) + Inter (body)

## Where things live

- `artifacts/kanz-bakery/` — React/Vite frontend app
  - `src/pages/` — HomePage, MenuPage, OrderPage
  - `src/components/` — Navbar, Hero, MenuCard, CartDrawer, RatingModal, StarRating, Footer
  - `src/hooks/useCart.tsx` — cart state (React context)
  - `src/lib/api.ts` — typed API client functions
  - `src/lib/utils.ts` — cn(), formatPrice(), formatRating()
- `artifacts/api-server/src/routes/` — menu.ts, ratings.ts, orders.ts, health.ts
- `lib/db/src/schema/` — menuItems.ts, ratings.ts, orders.ts (Drizzle schema)

## DB Tables

- `menu_items` — bakery items (name, category, price, imageEmoji, isAvailable)
- `ratings` — per-item star ratings with optional comment and customer name
- `orders` — bulk/catering orders with JSONB items array, event details, status

## Architecture decisions

- Vite proxies `/api` → `http://localhost:8080` in dev; path-based routing works in production
- Cart is client-side only (React context); items are pre-populated into the order form
- `formatPrice`/`formatRating` helpers live in `utils.ts`, not `api.ts`
- `zod` must be listed as a direct dependency in `api-server/package.json` (not just transitively via workspace libs) for esbuild to bundle it

## Product

- **Home**: Hero + About section + Featured menu + Testimonials + Catering CTA
- **Menu**: Full 20-item menu, category tabs (Breads/Pastries/Cakes/Cookies/Beverages), search, add to cart, star rating submission
- **Order / Catering**: Bulk or catering order form, live item selector, cart pre-fill, order submission to DB

## User preferences

_Populate as you build._

## Gotchas

- `zod` direct dep required in `api-server/package.json` — see Architecture decisions
- DB tables already seeded with 20 menu items; re-running seed uses `ON CONFLICT DO NOTHING`
- esbuild cannot resolve `zod/v4` subpath — use `"zod"` in server-side route files
