# AGENT.md — Portfolio Commandments (Recruiter-First)

This document is the source of truth for any agent (Codex/Copilot) working on this portfolio.

## 0) Goal (North Star)
Maximize interview conversion.
The site must be:
- skimmable in 10–20 seconds
- keyword-aligned for LinkedIn/Indeed search
- credible (case studies show ownership + outcomes)
- fast + accessible + mobile-first

## 1) Stack (do not change)
- Next.js App Router + TypeScript
- Tailwind CSS (+ typography)
- MDX content in `content/projects/*.mdx` (loaded by `lib/mdx.ts`)
- Playwright smoke tests
- Optional: Lighthouse CI, analytics scripts

## 2) Product Rules
Non-negotiables:
- Keep all existing routes working.
- Do not introduce a backend unless explicitly requested.
- Prefer server components; use client components only when needed.
- No huge UI libraries. Keep dependencies lean.
- Do not remove tests; update tests with any UX changes.

## 3) Information Architecture (required pages)
- `/` Home: positioning + proof + CTA
- `/projects` Projects list: recruiter-friendly summaries
- `/projects/[slug]` Case study detail: Problem → Constraints → Solution → Results
- `/resume` Resume page: skimmable and keyword-rich + link to `/resume.pdf`
- `/about` About: how you work + strengths
- `/contact` Contact: simple and reliable

## 4) Recruiter Scan Design Rules
- Headline must state role clearly (e.g., "Mobile Engineer | Full-Stack Developer")
- Above-the-fold must include:
  - role + stack keywords
  - 1–3 proof points (featured projects / metrics)
  - a primary CTA (Projects) and a secondary CTA (Resume PDF)
- Use short sentences and bullet lists.
- Avoid walls of text.
- Always consider mobile thumb-scrolling.

## 5) Case Study Schema (MDX)
MDX files live in: `content/projects/*.mdx`

Frontmatter fields (recommended):
- title (string)
- year (string)
- role (string)
- stack (string)
- summary (string)
- tags (string[])
- links (object: demo, github, app)

Body template (required headings):
- Problem
- Constraints
- What I owned / Solution
- Results
- Screenshots / Links

Rules:
- Results should include numbers when possible (time saved, adoption, perf, reduction).
- If numbers are unavailable, use strong concrete outcomes (fewer support tickets, reduced churn, improved reliability).
- Keep sections short and scannable.

## 6) Code Rules
- TypeScript strict mode respected.
- Keep `lib/mdx.ts` stable; changes must be backward compatible.
- Use `components/*` for shared UI pieces.
- Prefer semantic HTML and accessible labels.

## 7) SEO + Sharing (must be maintained)
- Proper metadata titles/descriptions per page
- OpenGraph basics
- `app/sitemap.ts` should reflect new routes/projects
- `app/robots.ts` should remain valid

## 8) Validation (required before “done”)
Run:
- `yarn lint`
- `yarn test:e2e`
- `yarn build` (recommended for final check)

If any command fails, fix it or explain clearly why and what changed.

## 9) Change Protocol
- Make the smallest change that achieves the goal.
- If a change impacts UX/structure, update Playwright tests.
- If you add a dependency, explain why it’s worth it.
- Update README if the workflow changes.
