# <McCloud-Website>

# Silas McCloud
12/1/2026

> I'm building a long-term web project to showcase projects and hobbies I am working on.

## Overview

This project is in its early stages. The plan is to create a website that allows me to showcase all of my coding projects and current Hobbies. Allowing for a place to point towards to look at for recruiters and job applications.

Introduction to the Project: I'm building a long-term web project using TypeScript throughout. The frontend is built with React via Next.js (App Router), and the backend is also Node.js — currently handled through Next.js API routes / server actions rather than a separate backend service. Styling is done exclusively with Tailwind CSS (no CSS-in-JS, no separate stylesheet files). There is no database yet — data is mocked or held in memory for now, and I'll introduce persistence later. Please treat this as an early-stage, TypeScript-first, type-safe codebase: prefer typed interfaces over any, follow Next.js conventions for routing and data fetching, and keep styling consistent with Tailwind utility classes. When I share code, assume the above stack and help me continue the project within these constraints.

Site Structure & Layout: The site uses a four-region layout. (1) A full-width top bar containing the site title on the left, the current page title beside it, and a few right-aligned navigation buttons (e.g., a link back to the homepage). (2) A left sidebar that spans the full height of the viewport below the header — it's the site's primary navigation, kept narrow by default and expanding on hover, and it groups links into labeled clusters (e.g., a "Games" group with several buttons, a "Projects" group with several buttons) that route to different pages. (3) The main content area, occupying the center and right of the screen, which renders whatever page is currently active (an introduction on the homepage, page-specific content elsewhere). (4) A full-width bottom bar with a more professional tone — it holds documentation links, a link to my resume, and legal/legalese links. The overall feel is a persistent chrome (header, collapsible sidebar, footer) wrapped around a single changing content pane, with the sidebar as the primary wayfinding element.

## Status

**Early development.** The core layout and navigation are in place. Data is
currently mocked or held in memory — persistence has not been introduced yet.
Expect breaking changes.

## Tech Stack

| Layer       | Choice                                   |
| ----------- | ---------------------------------------- |
| Language    | TypeScript (strict)                      |
| Framework   | Next.js (App Router)                     |
| UI          | React (server components by default)     |
| Backend     | Next.js API routes / server actions      |
| Styling     | Tailwind CSS (utility classes only)      |
| Persistence | None yet — mocked / in-memory            |

## Site Structure

The app uses a persistent four-region layout wrapped around a single content pane:

1. **Top bar** — site title, current page title, right-aligned navigation buttons.
2. **Left sidebar** — primary wayfinding. Full height below the header, narrow by
   default and expanding on hover. Links are grouped into labeled clusters
   (e.g. "Games", "Projects").
3. **Main content** — renders the active route's page.
4. **Bottom bar** — documentation, resume, and legal links.

## File Tree
my-project/
├── app/
│   ├── layout.tsx                 # Root layout: wraps ALL pages with chrome
│   ├── page.tsx                   # Homepage (intro content)
│   ├── globals.css                # Tailwind directives only (@tailwind base/components/utilities)
│   │
│   ├── games/
│   │   ├── layout.tsx             # Optional: section-specific layout if needed
│   │   ├── page.tsx               # Games index
│   │   └── [slug]/
│   │       └── page.tsx           # Individual game page (dynamic route)
│   │
│   ├── projects/
│   │   ├── page.tsx               # Projects index
│   │   └── [slug]/
│   │       └── page.tsx           # Individual project page
│   │
│   ├── docs/
│   │   └── page.tsx               # Documentation page (linked from footer)
│   │
│   ├── resume/
│   │   └── page.tsx               # Resume page (linked from footer)
│   │
│   └── legal/
│       ├── terms/
│       │   └── page.tsx
│       └── privacy/
│           └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx             # Top bar: title + page title + right nav buttons
│   │   ├── Sidebar.tsx            # Collapsible nav with grouped link clusters
│   │   ├── SidebarGroup.tsx       # One labeled cluster (e.g., "Games")
│   │   ├── SidebarLink.tsx        # Individual nav button (handles active state)
│   │   ├── Footer.tsx             # Bottom bar: docs, resume, legal links
│   │   └── AppShell.tsx           # Composes Header + Sidebar + main + Footer
│   │
│   └── ui/
│       ├── Button.tsx             # Reusable Tailwind button (used in sidebar/footer)
│       └── PageTitle.tsx          # Optional: consistent page-heading component
│
├── lib/
│   ├── navigation.ts              # Typed config: sidebar groups + footer links
│   ├── types.ts                   # Shared interfaces (NavGroup, NavLink, etc.)
│   └── utils.ts                   # Small helpers (e.g., cn() class merger if you add it)
│
├── data/                          # Mock data (later swapped for DB layer)
│   ├── games.ts
│   └── projects.ts
│
├── public/
│   └── ...                        # Static assets (favicon, images, resume PDF)
│
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── package.json
└── .eslintrc.json                 # or eslint.config.mjs

## Getting Started

### Prerequisites

- Node.js (version — e.g. `>=20`)
- A package manager (npm / pnpm / yarn — pick one)

### Install & Run

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

## Thanks To The Following Peaple
-- VEXED
   I used one of there assets packs.
   Mini Medieval v2.1
   You can also support there Patreon for just a $1 each month.
   https://www.patreon.com/V3X3D
