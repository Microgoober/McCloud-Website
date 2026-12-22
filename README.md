# McCloud-Website

> A personal portfolio and project showcase — built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This is my long-term web project: a place to showcase the coding projects and hobbies I'm working on, and a central link to point to for recruiters and job applications.

The site is built with a **TypeScript-first** approach — typed interfaces over `any`, strict mode, and Next.js App Router conventions throughout. Styling is done **exclusively with Tailwind CSS utility classes** (no CSS-in-JS, no separate stylesheet files). There is no database yet — data is currently mocked or held in memory, with persistence planned for a later milestone.

## Status

**Active development — approaching v1.0.**  
Core layout, navigation, and project pages are in place. The site is functional and deployed, with continued refinement and new projects being added.

## Tech Stack

| Layer       | Choice                                      |
|-------------|---------------------------------------------|
| Language    | TypeScript (strict)                         |
| Framework   | Next.js (App Router)                        |
| UI          | React (server components by default)        |
| Backend     | Next.js API routes / server actions         |
| Styling     | Tailwind CSS (utility classes only)         |
| Persistence | None yet — mocked / in-memory               |

## Site Structure

The app uses a persistent four-region layout wrapped around a single content pane:

1. **Top bar** — site title, current page title, right-aligned navigation buttons.
2. **Left sidebar** — primary wayfinding. Full height below the header, narrow by default and expanding on hover. Links are grouped into labeled clusters: **Games**, **Projects**, and **Other**.
3. **Main content** — renders the active route's page.
4. **Bottom bar** — documentation, resume, and legal links.

## Projects

The site currently showcases the following projects:

- **BVB-System** — Python-based personal finance tool built for a Clark College service-learning project.
- **BRogue** — 2D pixel-art roguelike dungeon crawler, built in Godot as a loose homage to Rogue (1980).
- **MNIST Digit Clustering** — CS 437 machine learning final project, clustering handwritten digits with scikit-learn.

Each project page includes an overview, downloadable documentation, and links to its source repository.

## Games

The Games section currently hosts:

- **Tic-Tac-Toe** — two-player local game with a Matrix theme.

Additional games will be added over time.

## File Tree
.
├── app/
│ ├── layout.tsx # Root layout: wraps ALL pages with chrome
│ ├── page.tsx # Homepage (intro content)
│ ├── globals.css # Tailwind directives only
│ │
│ ├── games/
│ │ ├── page.tsx # Games index
│ │ └── tic-tac-toe/
│ │ └── page.tsx # Tic-Tac-Toe game page
│ │
│ ├── projects/
│ │ ├── page.tsx # Projects index
│ │ └── [slug]/
│ │ └── page.tsx # Individual project page (dynamic route)
│ │
│ ├── other/
│ │ └── page.tsx # "Other" index (Resume, etc.)
│ │
│ ├── docs/
│ │ └── page.tsx # Documentation page
│ │
│ ├── resume/
│ │ └── page.tsx # Resume page
│ │
│ └── legal/
│ ├── terms/
│ │ └── page.tsx
│ └── privacy/
│ └── page.tsx
│
├── components/
│ ├── games/
│ │ └── TicTacToe.tsx # Tic-Tac-Toe client component
│ ├── layout/
│ │ ├── Header.tsx # Top bar: title + page title + right nav
│ │ ├── Sidebar.tsx # Collapsible nav with grouped link clusters
│ │ ├── Footer.tsx # Bottom bar: docs, resume, legal links
│ │ ├── AppShell.tsx # Composes Header + Sidebar + main + Footer
│ │ ├── PageTitleContext.tsx # Context for dynamic page titles
│ │ └── SetPageTitle.tsx # Helper to register a page's title
│ └── ui/ # (optional reusable UI components)
│
├── lib/
│ ├── navigation.ts # Typed config: sidebar groups + footer links
│ └── types.ts # Shared interfaces
│
├── data/
│ ├── games.ts # Game metadata
│ └── projects.ts # Project metadata
│
├── public/ # Static assets (images, PDFs, DOCX, etc.)
│
├── .github/ # Community health files & workflows
│ ├── workflows/
│ └── ... # (Code of Conduct, Contributing, Security, etc.)
│
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── package.json
└── README.md


## Getting Started

### Prerequisites

- Node.js `>=20`
- npm (or pnpm / yarn — choose one)

### Install & Run

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# generates a static export into out/
npm run build
```
### Can Be Reached At
http://localhost:3000/McCloud-Website/
or 
https://microgoober.github.io/McCloud-Website/

## Deployment

The site is deployed to GitHub Pages via GitHub Actions. Pushing to main triggers a build and deploy workflow.
Contributing

I am the sole contributor to this website. I am not looking for outside help or public pull requests at this time.

However:

    Looking at the code is welcome.

    Opening an issue or leaving a comment is welcome.

    Branching off and building on the code is allowed — but if you use any part of it, please give credit to this repository, and I request that anything you build from it be shared back as well.

See CONTRIBUTING.md for more details. (To be added as part of the community standards checklist.)

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](.github/CODE_OF_CONDUCT.md).

## Security

For security concerns, please see [SECURITY.md](.github/SECURITY.md).

## License

This project is licensed under the [MIT License](LICENSE).

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md) for more details.

## Credits & Thanks

    VEXED — used one of their asset packs (Mini Medieval v2.1). You can support them on Patreon: https://www.patreon.com/V3X3D
    BVB-System — Clark College Service Learning Project.
    BRogue — built with Alexander Tattersall, Eric Holtz, and Gabriel Martin.
    MNIST Digit Clustering — built with Alexander Tattersall and Matthew John.