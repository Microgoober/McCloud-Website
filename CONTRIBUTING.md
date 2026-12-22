# Contributing to McCloud-Website

First off, thank you for taking the time to look at this project and for any feedback you'd like to share!

## Project Ownership & Scope

**I am the sole contributor and maintainer of McCloud-Website.** This is a personal portfolio and project showcase site, and it is **not open to public contributions** to the main repository. I am not accepting unsolicited pull requests at this time.

However, you are very welcome to:

- **Read and explore the code**
- **Open an issue or leave a comment** with feedback, bug reports, or suggestions
- **Fork or branch off this repository** for your own projects or experiments

If you build on any part of this codebase, **please give credit** by linking back to this repository, and I kindly request that anything you build from it be shared back so everyone can see what you made!

## Reporting Bugs or Suggesting Features

Even though this is a solo project, I appreciate hearing about problems or ideas. If you'd like to share something:

1. Check the existing issues to see if it has already been reported.
2. Open a new issue using one of the provided issue templates (Bug Report or Feature Request).
3. Include as much detail as possible—especially how to reproduce the problem or a clear description of what you'd like to see improved.

> **Security issues:** Please do **not** open a public issue. See [SECURITY.md](SECURITY.md) for the private reporting process.

## Branching and Using the Code

You are welcome to fork this repository or create your own branch and build on it. If you do, please:

- **Credit this repository** (link to `https://github.com/Microgoober/McCloud-Website`) in your own README, about page, or wherever appropriate.
- **Share back**—if you build something interesting, I'd love to see it! (Optional, but encouraged.)
- **Keep the MIT license notice** intact (see [LICENSE](../LICENSE)).

## Code Style & Conventions

If you are experimenting with the codebase, here are the conventions used in this project:

- **TypeScript** — strict mode is enabled. Prefer typed interfaces over `any`.
- **Styling** — Tailwind CSS utility classes only. No CSS-in-JS, no separate stylesheet files (except `app/globals.css` for Tailwind directives).
- **Routing** — follow Next.js App Router conventions.
- **Data** — mock/typed data lives in `data/`; components read from it rather than hardcoding.

## Development Setup

If you want to run the project locally:

```bash
npm install
npm run dev