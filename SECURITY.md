# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

## About This Project

McCloud-Website is a **static portfolio site** — it exports to plain HTML,
CSS, and JavaScript via Next.js `output: 'export'` and is hosted on GitHub
Pages. There is no backend, no database, no user authentication, and no
server-side data processing.

Because of this, the security surface is small. The realistic areas where
an issue could occur are:

- A vulnerability in a **dependency** (Next.js, React, Tailwind, etc.)
- An **exposed secret** accidentally committed to the repository
- A **content** or **asset** issue (e.g., a misconfigured redirect or a
  maliciously crafted link)

## Reporting a Vulnerability

**Please do not open a public issue for security problems.** Public issues
are visible to everyone and can put users at risk before a fix is available.

Instead, report security concerns by email to:

**silasmccloud@gmail.com**

Please include:

- A description of the issue and where it occurs (which page, which file,
  which dependency)
- Steps to reproduce, if applicable
- Any potential impact you can foresee
- Your preferred attribution (name/handle) if you'd like credit — or tell
  me you'd prefer to remain anonymous

### What to Expect

- **Acknowledgment** within ~3–5 business days.
- **Assessment** — I'll confirm whether the issue is valid and what the
  expected fix timeline looks like.
- **Fix and disclosure** — if the issue is confirmed, a fix will be made as
  soon as is practical, and you'll be credited (unless you asked to remain
  anonymous). I'll coordinate disclosure timing with you if the issue is
  serious enough to warrant it.

## Out of Scope

The following are **not** considered security vulnerabilities for this
project and are better reported as normal issues:

- Broken links, typos, or content errors
- Visual/layout bugs
- Accessibility suggestions
- "Missing" security headers on a static site — GitHub Pages controls
  response headers, not this repository
- Findings from generic scanners that don't demonstrate actual impact

## Scope

This policy covers:

- The source code in this repository
- The deployed site at
  `https://microgoober.github.io/McCloud-Website/`

It does **not** cover:

- Third-party sites linked from this site (e.g., the itch.io game page,
  GitHub repos of other projects, external docs)
- The GitHub platform itself

## Attribution

Security reports are welcome and appreciated. If you'd like credit for a
valid report, let me know the name/handle you'd like used, and I'll
acknowledge it here or in the relevant commit message.