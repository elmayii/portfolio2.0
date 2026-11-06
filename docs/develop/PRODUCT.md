# Product Summary — srperera.com · SaaS-Killing World

What: Static personal site of Mario Perera (sr_perera), built with Astro: the free SaaS-Killing
World newsletter, free guides delivered by keyword, the link to the paid training on
juniorroadmap.com and the "work with me" services for companies.

Areas / modules:
- Home (`/`): Hero + subscribe, training card (→ `https://juniorroadmap.com/`, Batch 15), «The latest cut» (Worker `GET /posts`), current projects (Baskion · CDev · Compiss), about, «Let's talk» (`#work`, form in Batch 08), footer with social icons
- Subscribe flow (`POST api.srperera.com/lead`, Turnstile + consent) and `/welcome` (confirmation)
- Free guides: `/guia/<palabra>` (Spanish form) and `/r/<palabra>` (redirect to the Substack post), both in `public/_redirects`
- SEO head, sitemap, JSON-LD
- Toolchain and gates (Astro 7 upgrade, type gate)
- Launch integrations (subscribe API, Stripe, PostHog)
- Spanish version
- Legacy React portfolio code

Scope authority: code + `src/data/site.ts` › `README.md` (routes, env, "Before launch") ›
external guide sources (outside the repo) › `Plan_SEO.md` (superseded) › `landing-plan.txt`
(obsolete). Full table in `AGENTS.md`.

## Clarity map

The boundary of self-directed work: the agent self-selects work only inside DEFINED/PARTIAL.
ABSENT areas produce open questions, never batches — inventing them is forbidden.

| Area | Level (DEFINED / PARTIAL / ABSENT) | Source | Open questions |
|---|---|---|---|
| Home sections (7) | DEFINED | Code, `site.ts` | — |
| SEO head, sitemap, JSON-LD | DEFINED | `Layout.astro`, `astro.config.mjs` | — |
| Subscribe form → `POST /lead` → Substack tab + `/welcome` | DEFINED | `SubscribeForm.astro`, contract `sb-01-01` | — |
| `/guia/<palabra>` + `/r/<palabra>` (+ 404 «Este post no existe») | DEFINED | `src/pages/guia/index.astro`, `src/pages/404.astro`, `public/_redirects`, DECISIONS 2026-10-27/28 | Which guides exist (one `/r/` line each, target = its Substack post)? |
| Latest section (Worker `GET /posts`) | DEFINED | `LatestCut.astro`, `api/src/index.ts`, contract `sb-01-01` | — |
| `/r/playbook` guide | Removed (2026-10-28) | DECISIONS 2026-10-27: PLAYBOOK discarded; 301 to `/` | — |
| Toolchain: Astro 7 upgrade + type gate | DEFINED | Gate audit, DECISIONS 2026-10-17 | — |
| Launch placeholders (`[brackets]`, `#` links) | PARTIAL | README "Before launch", `site.ts` | Real URLs for TikTok, X, Substack; next episode title; next pack name + line; "RADAR #1" target link |
| Spanish version | DEFINED | README "Spanish version by browser language"; DECISIONS 2026-10-27/28 | Spanish pages built (Sprint 02 / Batch 02), served at the same URL by browser language / `lang` cookie through `functions/_middleware.ts` (Batch 11, no public `/es/`); Spanish copy pending Mario's review on the preview (Batch 06). |
| Capture API (`api/`, Worker `srperera-api`) | DEFINED | Contract `sb-01-01`, Batch 04 report | Deploys stay human-run |
| Legacy React portfolio cleanup | PARTIAL — gated | README ("still in `src/components/` but no longer used") | Delete `*.tsx`, `Canvas/`, `hooks/`, `Welcome.astro`, `src/assets/`, `@astrojs/react`, React, framer-motion, react-icons, `tailwind.config.js`? Keep the old CV PDF? |
| Stripe checkout | ABSENT — not on this site | The training is sold on juniorroadmap.com | Where it is charged is open (Notion «El plan» §9.3) |
| PostHog analytics + UTM | ABSENT | README "event list from the plan" — the plan is not in the repo | The event list; project key; consent/cookie policy |
| Training (juniorroadmap.com) | DEFINED — here, only the link; the rest lives in the `juniorroadmap` repo | `site.trainingUrl`, `ui.training`, DECISIONS 2026-11-06 | The title is still an assumption («Descubre» or «Encuentra», Notion «El plan» §9.5) |
| Design direction alt1 vs alt2 | ABSENT | Branches only | Which alternative wins, and when does it merge to `main`? |
