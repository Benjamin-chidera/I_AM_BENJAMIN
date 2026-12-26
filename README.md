# Benjamin Benjamin Chidera — Portfolio

[![CI](https://github.com/Benjamin-chidera/I_AM_BENJAMIN/actions/workflows/ci.yml/badge.svg)](https://github.com/Benjamin-chidera/I_AM_BENJAMIN/actions/workflows/ci.yml)

Production source for **[discoverbenix.com](https://discoverbenix.com)** — the personal engineering portfolio of Benjamin Benjamin Chidera, Software & AI Engineer based in Glasgow, UK.

Built as a fast, zero-backend static React + TypeScript application designed for immediate first paint, strict type safety, accessibility, and low maintenance overhead.

---

## Architectural Decisions

- **Static-first data layer (`src/data/`):** Portfolio content (profile, bio, experience, open-source & collaborative contributions, skills, and verified credentials) is compiled directly from strongly typed TypeScript modules rather than fetched from a backend API. Eliminating runtime database calls removed cold-start latency entirely and keeps page loads instantaneous on CDN edge hosting.
- **Route-level code splitting:** Secondary routes (`/about`, `/contributions`, `/experience`, `/skills`, `/certifications`, `/contact`) are lazy-loaded via `React.lazy`, with `<Suspense>` scoped inside `PageLayout` around `<Outlet />` so top-level navigation remains mounted across transitions.
- **Zero-rerender ambient animation:** `FloatingSkillBubbles` animates background skill orbs via direct `translate3d` updates inside a single `requestAnimationFrame` loop (zero React re-renders per frame), pauses automatically when `document.hidden` is true, and respects `prefers-reduced-motion`.
- **Security & delivery hardening:** Zero `dangerouslySetInnerHTML` usage, server-side contact delivery via a Vercel Serverless Function (`api/contact.ts`) with Resend and React Email (so API keys never ship to the browser), honeypot spam filtering, per-IP rate limiting, and production HTTP security + immutable `/assets/*` cache headers configured in `vercel.json`.
- **Automated quality gates:** Strict TypeScript (`noEmit`, `strict`, `noUnusedLocals`, `noUnusedParameters`), ESLint (`--max-warnings 0`), Vitest + React Testing Library integration tests, and production bundle verification run on every push and pull request via GitHub Actions on Node 26 LTS.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI & Language | React 18, TypeScript 5.9 |
| Build & Bundling | Vite 5 |
| Styling & Motion | Tailwind CSS 3, Framer Motion |
| Routing | React Router 6 |
| Contact Delivery | Vercel Functions (`api/contact.ts`), Resend, React Email |
| Testing | Vitest, React Testing Library, jsdom |
| CI & Hosting | GitHub Actions (Node 26 LTS, pnpm 11), Vercel |

---

## Project Structure

```text
.
├── .github/workflows/ci.yml    # Typecheck, lint, test, and build pipeline
├── api/                        # Vercel Serverless Functions (contact.ts)
├── emails/                     # React Email templates (owner notification + visitor auto-reply)
├── public/                     # Static assets, robots.txt, sitemap.xml
├── src/
│   ├── __tests__/              # Vitest + RTL integration & data integrity tests
│   ├── assets/                 # Optimized local brand, company, and skill icons
│   ├── components/             # Navbar, Footer, BackToTop, FloatingSkillBubbles, modals
│   ├── data/                   # Strongly typed static portfolio content
│   ├── lib/                    # Shared layout and icon mappers
│   ├── pages/                  # Route views (Hero, About, Contributions, Experience, Skills, Certifications, Contact)
│   ├── test/                   # Test environment setup
│   └── types/                  # Shared domain TypeScript interfaces
├── tsconfig.json
├── vercel.json                 # SPA rewrites, security headers, asset caching
└── vite.config.ts
```

---

## Local Development

**Prerequisites:** Node.js `>= 22.0.0` (Node 26 LTS recommended) and `pnpm`.

```bash
# Install dependencies
pnpm install

# Configure environment variables for the contact form
cp .env.example .env

# Start development server
pnpm dev
```

### Verification Commands

```bash
pnpm typecheck   # Strict TypeScript check (tsc --noEmit)
pnpm lint        # ESLint with zero warnings allowed
pnpm test        # Vitest integration and data integrity suite
pnpm build       # Production bundle build
pnpm preview     # Preview production build locally
pnpm email:dev   # Preview React Email templates at http://localhost:3001
```

---

## Environment Variables

Configure the following keys in `.env` locally and in your Vercel project settings for production:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend API key used by `api/contact.ts` |
| `CONTACT_TO_EMAIL` | Destination inbox (`discoverbenix@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Verified sender address (defaults to `Benjamin Chidera <onboarding@resend.dev>`; set to e.g. `Benjamin Chidera <hello@discoverbenix.com>` after verifying your domain in Resend) |

---

## Deployment

Deployed automatically to Vercel on pushes to `main`. `vercel.json` handles:
- SPA fallback rewrites (`/(.*) -> /index.html`)
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Long-lived immutable caching for hashed `/assets/*` bundles

---

## Contact

- **Website:** [discoverbenix.com](https://discoverbenix.com)
- **GitHub:** [github.com/Benjamin-chidera](https://github.com/Benjamin-chidera)
- **LinkedIn:** [linkedin.com/in/benjamin-chidera](https://www.linkedin.com/in/benjamin-chidera)
- **Email:** [discoverbenix@gmail.com](mailto:discoverbenix@gmail.com)
