# CLAUDE.md — Murmr Website

This file provides guidance for AI assistants working on this codebase.

## Project Overview

Murmr is a community-focused social platform. This repository is a **Next.js marketing website** — a scroll-snapping 7-slide pitch deck that collects waitlist signups and co-op membership applications, backed by a PostgreSQL database (Neon).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| UI | React 19, shadcn/ui, Radix UI, Lucide icons |
| Styling | Tailwind CSS v4 with CSS variables |
| Database | PostgreSQL via Neon (`postgres` npm package) |
| Deployment | Self-hosted VPS (not Vercel) |

## Repository Structure

```
murmr-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (logo, metadata, global styles)
│   ├── page.tsx            # Home page — 7-slide SlideContainer
│   ├── globals.css         # Tailwind directives + CSS theme tokens + custom fonts
│   ├── actions/
│   │   ├── join_waitlist.ts  # Server action: waitlist signup → leads table
│   │   └── join_coop.ts      # Server action: co-op signup → coop_signups table
│   ├── about/page.tsx
│   ├── privacy/page.tsx
│   └── terms/page.tsx
├── components/
│   ├── ui/                 # shadcn/ui components (button, input, label, field, separator)
│   ├── sections/           # The 7 marketing slides
│   │   ├── HeroSlide.tsx
│   │   ├── ProblemSlide.tsx
│   │   ├── SolutionSlide.tsx
│   │   ├── CommunitiesSlide.tsx
│   │   ├── DifferenceSlide.tsx
│   │   ├── WhyMurmrSlide.tsx
│   │   └── WaitlistSlide.tsx
│   ├── slides/             # Slide system infrastructure
│   │   ├── SlideContainer.tsx    # Fixed full-viewport scroll-snap wrapper
│   │   ├── Slide.tsx             # Individual slide wrapper
│   │   ├── SlideNav.tsx          # Dot navigation + progress bar
│   │   └── useSlideInView.ts     # IntersectionObserver hook
│   ├── HomeLink.tsx        # Logo — scrolls to top
│   ├── SignupModal.tsx      # Global signup modal (rendered outside scroll container)
│   ├── footer.tsx
│   └── menu.tsx
├── lib/
│   ├── db.ts               # Postgres client (uses DATABASE_URL env var)
│   ├── utils.ts            # `cn()` helper for merging Tailwind classes
│   ├── waitlist_table.sql  # DDL for leads table
│   └── join_coop_table.sql # DDL for coop_signups table
├── public/
│   ├── fonts/              # SpaceMono, HedvigLettersSans, HedvigLettersSerif
│   └── *.svg, *.jpg, *.png # Illustration and image assets
├── next.config.ts
├── tsconfig.json
├── components.json         # shadcn config (style: new-york, base color: neutral)
└── eslint.config.mjs
```

## Development Workflow

### Setup

```bash
npm install
```

Create a `.env.local` file:
```
DATABASE_URL=postgres://<user>:<password>@<host>/<db>?sslmode=require
```

Run the SQL migrations from `lib/` to create the database tables:
```sql
-- lib/waitlist_table.sql
-- lib/join_coop_table.sql
```

### Common Commands

```bash
npm run dev    # Start development server (http://localhost:3000)
npm run build  # Production build
npm start      # Start production server
npm run lint   # Run ESLint
```

There is **no test suite**. There are no test files or testing frameworks in this project.

### Deployment

Deployed to a self-hosted VPS. Not on Vercel. Deployment is manual:
1. Pull latest changes
2. `npm run build`
3. `npm start` (or restart the process manager)

The `DATABASE_URL` environment variable must be set in the production environment.

## Key Conventions

### TypeScript

- Strict mode is enabled — no `any` types, no implicit nulls
- Path alias `@/*` resolves to the repository root
- Use `.tsx` for all React components, `.ts` for non-JSX files

### Styling

- **Tailwind CSS v4** — use `@theme` and CSS variables in `globals.css`, not `tailwind.config.ts`
- CSS theme tokens are defined in `app/globals.css` under `@theme`
- Merge classes with the `cn()` utility from `lib/utils.ts` (wraps `clsx` + `tailwind-merge`)
- Custom fonts are loaded in `globals.css` via `@font-face` and referenced as `font-mono`, `font-sans`, `font-serif`
- **Mobile:** On small screens the slide layout switches to natural document flow (no scroll-snap)

### Components

- UI primitives live in `components/ui/` — these are shadcn components, extend carefully
- Page content lives in `components/sections/` — one file per slide
- shadcn config: style `new-york`, base color `neutral`, icon library `lucide`
- Add new shadcn components with: `npx shadcn add <component>`

### Server Actions

- Located in `app/actions/`
- Both actions validate that at least one of email or phone is provided
- Both include a **honeypot field** (`company`) — if populated the action silently succeeds without writing to the database (spam protection)
- Phone numbers have leading zeros stripped before storage

### Database

- Connection in `lib/db.ts` using the `postgres` npm package with `ssl: "require"`
- Always use `process.env.DATABASE_URL!` — the `!` is intentional (required env var)
- Two tables: `leads` (waitlist) and `coop_signups` (co-op applications)
- No ORM — raw SQL via tagged template literals (`sql\`SELECT ...\``)

### Import Order Convention

Follow Next.js/React conventions:
1. React / Next.js imports
2. Third-party libraries
3. Internal components (`@/components/...`)
4. Internal lib/utils (`@/lib/...`)

## Architecture Notes

### Slide System

The home page is a full-viewport scroll-snapping presentation:
- `SlideContainer` sets `overflow-y: scroll; scroll-snap-type: y mandatory`
- Each `Slide` sets `scroll-snap-align: start; height: 100dvh`
- `SlideNav` uses `useSlideInView` (IntersectionObserver) to track active slide and render dot navigation
- `SignupModal` is rendered **outside** the `SlideContainer` to avoid scroll-snap interference

### Forms and Spam Protection

Both server actions use a honeypot pattern — a hidden `company` field. Bots fill it; humans don't. If it's populated, the action returns a success response without saving data. Do not remove or rename this field.

## What to Avoid

- Do not add a test framework unless explicitly requested
- Do not switch to Vercel-specific APIs (e.g., `@vercel/postgres`) — the project targets a self-hosted VPS
- Do not enable `output: 'export'` in `next.config.ts` — server actions require a Node.js server
- Do not use `any` types — TypeScript strict mode is enforced by ESLint
- Do not bypass the honeypot logic in server actions
- Do not commit `.env*` files — they are gitignored
