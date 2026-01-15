# Adnin Portfolio — Next.js + TS + Tailwind + shadcn-style UI + MDX

This is a clean, recruiter-friendly portfolio skeleton:
- **Next.js (App Router) + TypeScript**
- **Tailwind CSS**
- **shadcn-style UI components** (Button/Card)
- **MDX case studies** stored in `content/projects/*.mdx`
- **Playwright** smoke tests
- **Lighthouse CI** (optional)

## Quick start

```bash
yarn install
yarn dev
```

Open http://localhost:3000

## Where to edit

- Home: `app/page.tsx`
- Projects list: `app/projects/page.tsx`
- Project detail (MDX): `app/projects/[slug]/page.tsx`
- MDX content: `content/projects/*.mdx`
- UI components: `components/ui/*`, `components/*`

## Contact form (Formspree)

Create a Formspree form and set:

- `NEXT_PUBLIC_FORMSPREE_FORM_ID`

Copy `.env.example` to `.env.local`.

## E2E tests

```bash
yarn test:e2e
```

## Lighthouse CI (optional)

```bash
yarn build
yarn start
# in another terminal:
yarn lhci
```

---

## Recruiter-first checklist (high interview conversion)

1) Replace placeholders with **real metrics** (time saved, adoption, revenue, performance improvements).
2) Each case study should include:
   - Problem
   - Constraints
   - Solution (what you did)
   - Results (numbers if possible)
3) Add links:
   - GitHub repo
   - Demo / screenshots
   - App store / play store (if any)
4) Keep the homepage skimmable:
   - clear title (your role)
   - top stack keywords
   - 2–3 strongest proofs
5) Ensure keywords match your target roles (LinkedIn/Indeed search):
   - React Native, Expo, TypeScript, Laravel, RBAC, SSO, etc.

## Add a new project

Create `content/projects/<slug>.mdx`:

- `title`, `year`, `role`, `stack`, `summary`
- `tags: []`
- `links: { demo, github, app }`

Then it appears automatically on `/projects`.
