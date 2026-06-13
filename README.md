# LearnFlow — Student Dashboard

A high-fidelity, animated learning dashboard built with Next.js 15 (App Router), Supabase, Tailwind CSS v4, and Framer Motion.

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 15** (App Router) | Framework + Server Components |
| **Supabase** | PostgreSQL database + real-time BaaS |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Spring-physics animations |
| **Lucide React** | Icons |
| **TypeScript** | Full type safety |

## Architecture

### Server / Client Split

- `app/page.tsx` — Server Component. Orchestrates the layout and passes static data (activity graph) down without any client bundle cost.
- `components/dashboard/courses-grid.tsx` — **Async Server Component** that calls Supabase directly via `@supabase/ssr`. Never exposes credentials to the browser.
- All animation components (`BentoCard`, `FadeUp`, `Sidebar`, etc.) are `'use client'` because they rely on Framer Motion and browser events.

### Data Flow

```
page.tsx (Server)
  └── <Suspense> (shows skeleton loaders while awaiting)
        └── CoursesGrid (Async Server Component)
              └── getCourses() → Supabase PostgreSQL
```

Supabase is called **server-side only**. The anon key is technically public, but never sent in a client fetch — it goes through `@supabase/ssr` via Next.js server infrastructure.

### Animation Strategy

- All enter animations use `opacity` + `transform` (translateY) exclusively — no layout-triggering properties.
- Hover states use Framer Motion's `whileHover` with `type: "spring", stiffness: 300, damping: 20`.
- Sidebar nav uses `layoutId="sidebar-active-bg"` for the sliding highlight.
- Course card progress bars animate from `width: 0%` to the fetched value on mount.
- Activity graph cells stagger in with per-cell delays (wi * 0.005 + di * 0.002).

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the SQL Editor:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'BookOpen',
  created_at timestamp with time zone default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Layers'),
  ('TypeScript Mastery', 48, 'Code2'),
  ('System Design', 92, 'Network'),
  ('Framer Motion Deep Dive', 30, 'Zap');
```

3. Copy your **Project URL** and **anon public key** from Settings → API.
4. Add them to `.env.local` (see `.env.example`).

> **Fallback:** If Supabase isn't configured, the dashboard renders with built-in mock data so you can see the full UI immediately.

## Getting Started

```bash
npm install
cp .env.example .env.local
# fill in your Supabase credentials
npm run dev
```

## Deployment (Vercel)

```bash
npx vercel
```

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as Environment Variables in the Vercel dashboard. Do **not** commit `.env.local`.

## Challenges & Decisions

- **Tailwind v4 + CSS variables**: v4 uses a new `@theme inline` API instead of `tailwind.config.js`. Design tokens live in `globals.css` as CSS custom properties, keeping them accessible to both Tailwind utilities and raw CSS.
- **Grain texture**: Implemented with a pure-SVG `feTurbulence` filter as a CSS `::before` pseudo-element — zero extra network requests, zero layout impact.
- **Activity graph performance**: 364 individual motion elements could be expensive. Each uses minimal props (`scale`, `opacity` only) and the stagger delay is sub-millisecond per cell, keeping the animation smooth.
