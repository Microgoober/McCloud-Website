# <McCloud-Website>

> I'm building a long-term web project to showcase projects and hobbies I am working on.

## Overview

This project is in its early stages. The plan is to create a website that allows me to showcase all of my coding projects and current Hobbies. Allowing for a place to point towards to look at for recruiters and job applications.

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