# AGENTS.md - Tienda Lázaro Context

## Project Overview
Modern E-commerce store for keychains and pendants ("Llaveros y Colgantes").
**Goal**: Premium aesthetic, fast load times, smooth checkout.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Shadcn/UI (Zinc theme)
- **State Management**: Zustand (Cart w/ persistence)
- **Database**: Supabase (Planned - currently using mock data)
- **Payments**: Stripe (Currently in Mock Mode for dev/testing without keys)

## Current Status (as of Feb 2026)
- **Frontend**: Fully scaffolded. Homepage, Product Catalog, Product Details, Cart Drawer, Checkout Page, Success Page implemented.
- **Backend/API**: 
  - `/api/checkout`: Handles Stripe session creation. Includes a "Mock Mode" if no keys are present.
- **Data**: Static mock data in `lib/placeholder-data.ts`.

## Architecture Decisions
1.  **Mock Mode**: To facilitate development without sharing secrets, the checkout API mocks a successful response if `STRIPE_SECRET_KEY` is missing or contains "dummy".
2.  **Client-Side Cart**: Cart state is 100% client-side with local storage persistence to avoid complex server state sync for now.
3.  **Component Library**: Using Shadcn/UI for consistent, accessible components.
4.  **Skills**: We use `web-design-guidelines` for UI review and `vercel-react-best-practices` for performance.

## Known Issues/Todos
- [ ] Connect to real Supabase database.
- [ ] Add real Stripe keys for production.
- [ ] **Design Fix**: Content needs more horizontal padding on mobile/desktop (container margins).
