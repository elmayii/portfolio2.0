# srperera.com · SaaS-Killing World

Personal site of Mario Perera (sr_perera): the free newsletter, the guides and the two ways companies work with him.
Sign-ups go to the `srperera-api` Worker in `api/` (`https://api.srperera.com`); the site itself stays static.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, the training card (→ `https://juniorroadmap.com/`), «The latest cut» (from `GET /posts`), current projects, about, «Let's talk» (form → `POST /contact`, emailed to `hello@srperera.com`) |
| `/welcome` | Shown after the email form: confirmation and the Substack link (noindex) |
| `/privacy` | Privacy policy (GDPR): who, what is collected, processors, rights. Linked from the footer and every subscribe form |
| Language | One URL per page. `/`, `/welcome` and `/privacy` come in English and Spanish at the same address: `functions/_middleware.ts` (a Pages Function, language only) serves the Spanish build (`dist/es/…`, copy from `src/data/site.es.ts`) when the `lang` cookie is `es`, or, without a cookie, when the browser's first `Accept-Language` entry is Spanish; any other language gets English. The header `ES`/`EN` switch sets the cookie (1 year) and reloads. Old `/es/…` links answer 301 to the unprefixed URL and set `lang=es` |
| `/guia/<palabra>` | Spanish keyword guide form (noindex): one static page, served for every keyword by a rewrite in `public/_redirects` |
| `/r/<palabra>` | Redirect to the guide's Substack post: one line per guide in `public/_redirects` (`/r/playbook` → `/`, 301) |
| any other path | HTTP 404: "Página no encontrada" for a Spanish visitor (the middleware serves `dist/es/404/`), "Page not found" otherwise, "Este post no existe" under `/r/` |

There is no Vault (removed 2026-11-04): the paid product is a training that lives on its own site, `https://juniorroadmap.com/` (its own repo), linked from the home card and the header (`site.trainingUrl`).

Copy, links and prices live in `src/data/site.ts`; the Spanish copy in `src/data/site.es.ts` (same shape). Components are in `src/components/site/`.

## Environment

| Variable | Use |
| --- | --- |
| `PUBLIC_SUBSTACK_URL` | Overrides `site.substackUrl` (`https://srperera.substack.com`): after a sign-up the form opens its subscribe page. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Overrides the Turnstile site key. For a local preview use Cloudflare's always-pass test key `1x00000000000000000000AA` (the real key only works on srperera.com). |

`_redirects` only works on Cloudflare Pages: preview it locally with `npx wrangler@4 pages dev dist`.

## Before launch

- [x] Placeholders without a value are hidden (reader count, next episode, next pack)
- [x] Real links for TikTok, X and Substack in `src/data/site.ts`
- [x] Email form posts to `https://api.srperera.com/lead` (Turnstile + consent); Latest reads the Worker's `GET /posts`
- [x] «Let's talk» form live: `POST /contact` answers on api.srperera.com (checked 2026-11-04)
- [x] Vault removed (2026-11-04); its D1 migration and welcome email are dropped
- [x] Privacy policy at `/privacy`
- [ ] Legal notice (LSSI): needs Mario's NIF and address
- [ ] Training linked from srperera.com: the card and the header link are built (Batch 15); publish only once `https://juniorroadmap.com/` answers 200
- [ ] PostHog with UTM capture and the event list from the plan
- [x] Spanish version by browser language (same URL, Pages Function; Mario reviews the Spanish copy on the preview before publishing)

The previous portfolio components (React) are still in `src/components/` but no longer used by any page.
