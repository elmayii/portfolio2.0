# Sprints — srperera.com · SaaS-Killing World

> Plan consumed by docs/develop/AGENT_EXECUTION_PROTOCOL.md. Exactly one sprint is `ACTIVE`.
> Batches run sequentially. States: PENDING | READY | IN_PROGRESS | BLOCKED | DONE | SUPERSEDED.

## Sprint 01 — Green gates and runtime baseline

Status: DONE

Goal: the redesign line builds on Astro 7 with a real type gate, and every route has recorded
runtime evidence, so later batches start from a verified base.

### Batch 01 — Astro 7 toolchain green + type gate

Status: DONE

Context: the working tree carries the human's uncommitted Astro 5.9 → 7.4 bump (plus
`readers: '+100'` in `site.ts`). This batch absorbs it (DECISIONS 2026-10-17). The dependency
changes below are pre-approved; nothing beyond them is.

Tasks:
- Cut `cdev/sprint-01-batch-01` from `feat/saas-killing-world-alt2`, carrying the uncommitted
  WIP into it.
- Upgrade `@astrojs/sitemap` and `@astrojs/react` to their Astro 7 compatible releases (check
  each package's peer range for `astro`).
- Add `@astrojs/check` and `typescript` as devDependencies and a `"check": "astro check"`
  script.
- Run `npx astro check` and fix the reported errors with type-level changes only. Do not
  exclude files, loosen `strict` or delete legacy code; if errors only go away by deleting
  legacy files, stop with `BLOCKED` naming that decision.
- Clear the Vite deprecation warnings only if a pre-approved upgrade clears them; otherwise list
  them in the handoff.
- If no Astro 7 compatible `@astrojs/react` exists → `BLOCKED`, minimum decision: "drop the
  React integration and the legacy components?".
- Append `/logs/` and `/.playwright-mcp/` to `.gitignore` (evidence stays out of git).
- Commit the WIP + upgrade + check script together as the batch commit.

Acceptance:
- `npm ci` passes from the committed lockfile.
- `npx astro check` → 0 errors (warnings and hints listed in the handoff).
- `npm run build` → exit 0 with no integration error; `dist/sitemap-index.xml` exists and lists
  `/`, `/welcome/`, `/r/playbook/`.
- `npm run preview` + Playwright: `/`, `/welcome`, `/r/playbook` render at 1280 and 375 with no
  console errors; screenshots referenced in the handoff.
- `git diff` holds only `package.json`, `package-lock.json`, `src/data/site.ts` (the WIP line),
  `.gitignore`, type fixes, and nothing else.

### Batch 02 — Runtime baseline of every flow

Status: DONE

Known defects carried from Batch 01 (fix here):
- D1 `/r/playbook` hero broken at every width: `.copy` names both the hero copy `<div>`
  (line 139) and the "Copy prompt" `<button>` (line 213), so the button rule (line 507: 44px
  height, ink background, white text) also hits the div — the H1 renders white on a black 44px
  bar and the lede spills into the members band. Root fix: give the button its own class.
- D2 `/welcome` is `noindex` but listed in `dist/sitemap-0.xml`. Root fix: `filter` in the
  sitemap integration config.

Tasks:
- Drive every interactive flow on preview with Playwright: subscribe form (empty, invalid,
  valid → `/welcome?source=hero`, `optin_email` stored), header anchors from home and from
  `/welcome` (`/#read` etc.), `/r/playbook` copy buttons (Copied status) and sheet links.
- Check every page at 375px: no horizontal scroll, header Subscribe on one line, hero form
  usable.
- Accessibility basics: one `h1` per page, labels, `alt` text, visible focus, keyboard reach of
  every control.
- Record each defect found as a numbered item in the handoff; fix only defects that are clearly
  bugs against current behaviour (not copy or design changes) within this batch.

Acceptance:
- A handoff entry with one line per flow (pass / fail + screenshot path).
- Every fix carries its own before/after evidence.
- Defects that need a human decision are listed as open questions, not fixed.

## Sprint 02 — Launch readiness

Status: ACTIVE

Since 2026-11-06 this sprint also carries the batches of the training launch (Batches 13–16, workspace SYS-03).

Goal: close the README "Before launch" list. Every batch below waits on a human input; each
names the minimum decision that unblocks it. Stripe checkout and PostHog are ABSENT in
PRODUCT.md and stay open questions until their inputs exist.

### Batch 01 — Fill launch placeholders

Status: DONE (2026-10-28)

System Reference: SYS-01-B02 (contract: workspace `workspace/contracts/sb-01-02.md`).

Unblocked 2026-10-27 (DECISIONS): the social URLs come from the panel (contract `sb-01-02`, read
from its real DB); every value the human has not given (RADAR #1 target, next episode, next pack,
reader count) is **hidden**, not left as `[brackets]` or `#`.

Tasks:
- Socials in `src/data/site.ts` from the contract: Instagram, TikTok, LinkedIn (the panel's URL
  replaces the current one), X, Substack; GitHub stays. `substackUrl` = the Substack URL.
- Items without a real value are not rendered (latest cards, next episode, next pack, reader
  count); components skip entries without a value instead of showing `#` or `[brackets]`.
- Socials with real URLs flow into JSON-LD `sameAs` automatically (only `http` URLs).

Acceptance:
- No `[` placeholder and no `'#'` link rendered anywhere in the built HTML.
- `site.ts` socials equal the contract values (L2 check in `sb-01-02`).
- Footer, latest cards and JSON-LD checked in the built HTML; Playwright on `/` at 1280/375.

### Batch 02 — Spanish version

Status: DONE (2026-10-28)

System Reference: SYS-01-B02. Runs after Batch 05.

Unblocked 2026-10-27 (DECISIONS): English at the root, Spanish under `/es/` (Astro i18n); on the
first visit a small inline script sends Spanish browsers (`navigator.languages` starting with
`es`) to `/es/…`; everyone else stays in English (fallback). A visible language switch stores the
choice and wins over detection. The agent translates the existing approved copy; the human
reviews the Spanish pages on the preview before publishing (Batch 06).

Tasks:
- Implement that routing; Spanish copy beside `site.ts` with the same shape; `lang`,
  `og:locale`, `hreflang` per page.

Acceptance:
- Every route renders in both languages with identical structure; language switch verified with
  Playwright at 1280/375; sitemap lists both.

### Batch 03 — Legacy React cleanup

Status: BLOCKED

Unblocks with: approval to delete `src/components/*.tsx`, `Canvas/`, `src/hooks/`,
`Welcome.astro`, `src/assets/`, `tailwind.config.js`, the `@astrojs/react` integration and the
`react`, `react-dom`, `@types/react*`, `framer-motion`, `react-icons` dependencies — and
whether the old CV PDF stays.

Acceptance:
- `astro check` 0 errors and 0 hints from legacy; build passes; the three routes look identical
  to `logs/evidence/01-02/` captures.

### Batch 04 — `/api/lead` capture Worker

Status: DONE (2026-10-27; live on `https://api.srperera.com/lead`)

System Reference: SYS-01-B01 (contract: workspace `workspace/contracts/sb-01-01.md`).

Was `/api/subscribe`. Its blockers were closed by the human on 2026-10-26 (DECISIONS): email
provider = Cloudflare Email Service, hosting = Cloudflare, and the API is a **separate Worker**
in `api/`, so the site itself stays static (no adapter, no server output). One endpoint serves
ManyChat, the TikTok guide page and the site's subscribe form.

Tasks:
- `api/` folder: `wrangler.jsonc` (Worker `srperera-api`; deployed on the custom domain `api.srperera.com` — the planned route `srperera.com/api/*` on zone
  `srperera.com`, D1 binding `DB`, `send_email` binding, rate limiting binding), `src/index.ts`
  and `schema.sql`. No `package.json`: run with `npx wrangler@4`; test with `node --test`
  (Node 24 strips types). No new dependency in the site.
- `POST /api/lead` exactly as the contract: validation, auth (`X-Lead-Secret` header or a
  Turnstile token), rate limit per IP on the web path, upsert in `people`, row in `requests`,
  at most 3 sends per email + keyword per day.
- Email in Spanish, text + HTML: guide link `https://srperera.com/r/<keyword>`, a join button to
  `https://srperera.substack.com/subscribe`, footer "reply to unsubscribe or delete your data".
  From `Mario Perera <guides@mail.srperera.com>`, reply-to `hello@srperera.com`.
- One `api/src/lead.test.ts` with the pure logic (body validation, keyword normalisation, daily
  cap decision).
- Prepared, not executed by the agent (human gates):
  - the human creates the Turnstile widget for `srperera.com` and gives the **site key**
    (public) and runs `! npx wrangler@4 secret put TURNSTILE_SECRET` and
    `! npx wrangler@4 secret put LEAD_SECRET` himself — the agent never sees a secret;
  - `npx wrangler@4 d1 create srperera`, `d1 execute --remote --file api/schema.sql` and
    `npx wrangler@4 deploy` run only with the human's OK at that moment.
- Report `docs/develop/reports/sprint-02-batch-04.md`: deployed URL, request/response shapes,
  Turnstile site key, how ManyChat calls it. No secrets.

Acceptance:
- `npm run check` and `npm run build` green (the site is untouched); `node --test api/` green
  (real command: `node --test "api/**/*.test.ts"`, DECISIONS 2026-10-27); `npx tsc -p api` green.
- Live, after the approved deploy: with the header → 200, row in D1 with `source=instagram`,
  the email reaches the human's Gmail in Spanish with the guide link and the Substack button;
  without header or Turnstile → 403 and no row; bad email → 400; fourth request of the same
  email + keyword in a day → `sent: false`.
- The report exists and contains no secret.

### Batch 05 — Capture on the site

Status: DONE (2026-10-28; Worker redeployed by the human, version `15ef985c`, live `GET /posts` green)

System Reference: SYS-01-B02 (contracts: workspace `sb-01-01` and `sb-01-02`).

Wait-for: `docs/develop/reports/sprint-02-batch-04.md` (the live API: URL, shapes, CORS).

Unblocks with (only for the Turnstile part): the Turnstile **site key** (public), given by the
human. Everything else can start.

Tasks:
- Subscribe form: `POST https://api.srperera.com/lead` with `source: web`, no keyword,
  `consent` checkbox (GDPR) and a Turnstile widget; on `200` keep today's behaviour (open the
  Substack subscribe page with the email, go to `/welcome?source=`). Clear error states for 400 /
  403 / 429.
- `/guia/[palabra]` (Spanish, `noindex`): one page for every keyword — title from the keyword,
  email + consent + Turnstile, `POST` with `source: tiktok` and the keyword, "te lo he enviado".
  Implemented as a single static page plus a rewrite in `public/_redirects`, so a new keyword needs
  no rebuild.
- `/r/<palabra>` mechanism: `public/_redirects` with one commented example line; real lines are
  added when a guide exists (its target is the guide's Substack post).
- Worker `GET /posts` (in `api/`, contract `sb-01-01`): the 3 newest Substack posts from
  `https://srperera.substack.com/api/v1/archive?sort=new&limit=3` (the RSS feed leaves out
  subscriber-only posts), mapped to `{title, subtitle, url, date, cover}`, cached 15 min, CORS for
  `https://srperera.com`; on any upstream error it answers `200 []`. Redeploy is a human gate.
- "Latest" section: loads `/posts` on page load and renders up to 3 cards linking straight to the
  Substack post (Substack itself asks for the email and subscribes; no form of ours in between);
  hidden when the list is empty. It replaces the static `latest` placeholders.
- Vault hidden: the Vault section, its header link and every member/vault mention stop rendering;
  `/welcome` keeps the confirmation and loses the paid plans. Components stay in the repo for the
  vault (SYSTEM Sprint 02).
- `/r/playbook` removed: the page goes; `_redirects` sends `/r/playbook` to `/` (301).
- README and PRODUCT.md updated (Before launch list, routes).

Acceptance:
- `npm run check`, `npm run build` green; Playwright on the preview at 1280/375: the form shows
  the widget and the consent box; with Cloudflare's always-pass test site key a submit reaches the
  API (a 403 from the real API is expected with the test key — the live 200 is checked in Batch 06);
  `/guia/prueba` renders in Spanish; no Vault anywhere; `/r/playbook` → `/`; the Latest section
  shows the example post (live `/posts` after the approved redeploy) and its card opens it.
- Added 2026-10-28 (Mario: «tiene que mostrar una pantalla personalizada de 404 de este post no
  existe»): an `/r/<palabra>` without a `_redirects` line answers HTTP 404 with a Spanish screen
  «Este post no existe» and a link home; other unknown paths answer 404 "Page not found"; real `/r/`
  rules, `/r/playbook` → `/` (301) and the `/guia/:palabra` rewrite keep working (checked on
  `npx wrangler@4 pages dev dist`, Playwright at 1280/375).
- Added 2026-10-28 (Mario: «Sí, procede con lo que propones»): `/welcome` tells a web sign-up to
  confirm in the Substack tab that just opened (no guide email goes out without a keyword).

### Batch 06 — Publish the new site on srperera.com

Status: DONE (2026-11-04; `main` @ `7a4445c` live on srperera.com; real form submit by Mario pending)

Unblocks with: the human's OK, at that moment, for each step of the checklist (push the batch branch for
a preview → Spanish review on the preview → fast-forward `feat/saas-killing-world-alt2` and `main` → push `main`).

System Reference: SYS-01-B02.

Tasks:
- Pages build green for this line: read the failing build log of the `feat/saas-killing-world-alt2`
  previews (they fail since the Astro 7 upgrade) and fix the cause (suspected Node version: pin it
  the way Pages reads it, e.g. `.node-version`). Evidence: a green preview URL.
- Prepared, executed only with the human's OK at that moment: merge the batch branches into
  `feat/saas-killing-world-alt2`, then `feat/saas-killing-world-alt2` into `main`, push `main`;
  Pages publishes `main` on srperera.com.
- Live check on srperera.com.

Acceptance:
- srperera.com serves the new site (title, no Astro 5.9.3 generator); `/es/` for a Spanish
  browser; socials as in `sb-01-02`; the live form: a real submit (by the human, real Turnstile)
  answers 200 and a `people` row with `source=web` appears in D1.

Runs after Batches 07 to 11 (DECISIONS 2026-10-28: the human holds publishing until the
landing corrections are done).

### Batch 07 — Home rebuilt in the new order

Status: DONE (2026-10-28; branch `cdev/sprint-02-batch-07`; self-worded copy listed in AGENT_PROGRESS for review)

System Reference: SYS-01-B02. Runs after Batch 02 (branch from `cdev/sprint-02-batch-06`, which
holds the Pages fix).

Source: the human's corrections of 2026-10-28 (DECISIONS), with Angus Sewell's home as the layout
reference (screenshots in the workspace `capturas/`). Layout and structure are copied; copy is ours
(the current hero copy stays).

Tasks:
- Home order, both languages: Hero (current copy, email form, "free, no spam" line) → Vault card
  under the hero ("My AI systems, set up by your AI." and a "Join the Vault" button to
  `/vault/join` — the page arrives in Batch 09; until then the button may 404 on the preview) →
  «The latest cut» → current projects → SaaS-Killing World block (`ui.about`, mark) → «Let's talk»
  anchor (filled in Batch 08) → footer.
- «The latest cut»: replaces the Latest cards. Left, a large image: the newest post's `cover`
  from `GET /posts`, falling back to a fixed brand image (the struck-through SaaS mark) when it is
  `null`. Right, a "Contents" list of up to 3 posts: number, `NEW` tag on the first, title, date,
  "Read →" to the Substack post. Hidden when `/posts` is empty or fails.
- Current projects ("Projects I'm working on now"), cards like "Brands in the mix": Baskion
  (left) → `https://baskioninnovation.com`, CDev (middle) → `https://github.com/elmayii/cdev`,
  Compiss (right) → `https://compiss.es`. Wordmark on a soft gradient, one line each, a button.
  A "See my GitHub →" link to `https://github.com/elmayii` stays.
- Removed from the home (components stay in the repo): "How the free guides work"
  (`HowItWorks`), "Things I've built" and the "Also: Holnix…" line (`Builds`), the four series
  (`Series` minus its Latest part), "Two ways to work with me" (`doors`; its topics move to
  «Let's talk» in Batch 08). The "follow me" section with each network's latest posts is **not
  built** now.
- Footer: social links as icons (inline SVG, `aria-label` with the network's name), no names.
- Header anchors follow the new sections; anchors that no longer exist are removed or remapped
  (`#read` → «The latest cut», `#work` → «Let's talk»).

Acceptance:
- `npm run check`, `npm run build` green; Playwright on the preview at 1280/375, `/` and `/es/`:
  the sections appear in exactly the order above; no HowItWorks, Builds, series or doors; the
  Vault card links to `/vault/join`; «The latest cut» shows the example post with the fallback
  image (fed by the live `/posts` or the local Worker) and its "Read →" opens the Substack post;
  the three project cards are Baskion · CDev · Compiss with those URLs; footer icons with
  accessible names; no horizontal scroll; every header anchor lands on a section.

### Batch 08 — «Let's talk» form and `POST /contact`

Status: BLOCKED — all ungated work done (2026-10-28); waits for the human's Worker redeploy, then the live checks

System Reference: SYS-01-B02 (contract: workspace `workspace/contracts/sb-01-01.md`, section
`POST /contact`). Runs after Batch 07.

Decided 2026-10-28 (DECISIONS): the message goes by email only (no D1 table); the visible
alternative is `hello@srperera.com`, with no promised reply time.

Tasks:
- Worker `POST /contact` (in `api/`, contract `sb-01-01`): `{name, email, topic, message,
  turnstile}`; Turnstile + the existing per-IP limit; validation (400 `invalid_body` /
  `invalid_email`), 403, 429 as `/lead`; sends one email through the `EMAIL` binding from
  `guides@mail.srperera.com` to `hello@srperera.com`, `reply-to` = the visitor's email, subject
  with the topic; plain text. `topic` ∈ `baskion` · `harness` · `other`. CORS only
  `https://srperera.com`. Pure logic tested in `api/` with `node --test`.
- «Let's talk» section, last before the footer (anchor `#work`), layout like Angus's: left, title,
  a short text naming the topics — Baskion and its business lines, a harness so your development
  team works together on one method (CDev), anything else about what Mario does — and
  `hello@srperera.com`; right, name, email, "What's this about?" select (the three topics), message,
  Turnstile, "Send it". Success and error states in place. Both languages.
- Redeploy of the Worker: prepared, executed by the human (the permission system blocks the
  agent's `wrangler deploy`).
- `GET /posts` returns `200 []` live while Substack's archive lists the post (seen after the
  Batch 05 deploy and again in Batch 07): find the root cause with evidence (`wrangler tail` on the
  live Worker while the cache is cold, or logging what Substack answers) and fix it; in any case an
  empty list is never cached (DECISIONS 2026-10-28, added by the orchestrator: same Worker, same
  redeploy).

Acceptance:
- `node --test "api/**/*.test.ts"`, `npx tsc -p api`, `npm run check`, `npm run build`,
  `npx wrangler@4 deploy --dry-run` green.
- Local Worker: valid body → 200 and a simulated email to `hello@` with the visitor as reply-to;
  bad email → 400; no Turnstile → 403; sixth request in a minute → 429; `GET` → 405.
- Playwright at 1280/375, `/` and `/es/`: the section is last before the footer; select with the
  three topics; error states; a submit with the test key reaches the API.
- After the human's redeploy: live `GET /posts` returns the example post on repeated cold
  calls; live `POST /contact` without Turnstile → 403 and preflight OK; one
  real message from the live form (Batch 06 time, real Turnstile) reaches the human's Gmail.

### Batch 09 — Vault offer: `/welcome`, `/vault/join` and the welcome email

Status: SUPERSEDED — its Vault waitlist was dropped on 2026-11-04 (DECISIONS); Batch 13 replaces it

System Reference: SYS-01-B02 (contract: workspace `workspace/contracts/sb-01-01.md`, `vault`
field and `people.vault_waitlist_at`). Runs after Batch 08.

Source: the human's decisions of 2026-10-28 (DECISIONS): Substack is free (posts explain how);
the paid Vault gives the results — skills and packs taken from the videos, the connector to your
AI, and the full guide with PDF and prompts behind each post. Price, individuals only: **10 €/month,
96 €/year** (company prices later, not now). The Vault does not exist yet: joining means the
**waitlist**. References: `angussewell.com/welcome` and `vault.angussewell.com/join` (structure
only; our copy).

Tasks:
- `/welcome` (both languages), structure like Angus's: "You're in" + confirm in the Substack tab
  (Batch 05 copy) → the Vault offer (what it is, the two prices, 3 benefits) → what's inside, by
  kind of piece, **no invented pack names** → prices again → 3 FAQ (what you get, the free posts
  keep coming, cancel anytime) → "No thanks, I'll stay free" back to `/`. Plan buttons go to
  `/vault/join`. Uses `pricing` in `site.ts` (set to 10 / 96, currency €; the old $ intro values go).
- `/vault/join` (both languages, `noindex` until the Vault exists), structure like Angus's join
  page: hero (get the services I built in my posts, ready, connected to your AI) → how it works in 3
  steps → what's inside (kinds of pieces, no names) → join (the two prices) → FAQ. The join action
  is a **waitlist form**: email + consent + Turnstile → `POST /lead` with `source: web` and
  `vault: true`. With `?from=welcome` (the link in the welcome email) the page opens straight on
  the prices and the waitlist form.
- Worker: `vault: true` sets `people.vault_waitlist_at` (first time only) and sends a short
  Spanish confirmation from `guides@` ("you're on the Vault list; I'll write when it opens"; reply
  to unsubscribe); no guide email for that request. Schema change in `api/schema.sql` plus a
  migration file; applying it to the real D1 (`npx wrangler@4 d1 execute srperera --remote
  --file …`) and the redeploy are **prepared, executed by the human**.
- Substack welcome email (free subscribers), Spanish, adapted from the reference the human pasted
  on 2026-10-28 (our words): what the newsletter is, what free gets you, the Vault and its link
  `https://srperera.com/vault/join?from=welcome`, reply to tell me what you build, Mario.
  Delivered as a text file in `docs/develop/reports/`; pasting it into Substack's settings is the
  human's (Substack settings are a gate).

Acceptance:
- `node --test "api/**/*.test.ts"` (waitlist logic), `npx tsc -p api`, `npm run check`,
  `npm run build`, `npx wrangler@4 deploy --dry-run` green.
- Local Worker with the migration applied locally: `vault: true` → 200, `vault_waitlist_at` set
  once, one confirmation email simulated, no guide email; a second request keeps the first date.
- Playwright at 1280/375: `/welcome`, `/es/welcome`, `/vault/join`, `/es/vault/join` follow the
  order above with 10 € and 96 €; no pack names; `?from=welcome` lands on the prices; the waitlist
  form shows errors and reaches the API with the test key; "No thanks" goes to `/`.
- The welcome email text exists in `docs/develop/reports/` and its link is
  `https://srperera.com/vault/join?from=welcome`.
- After the human applies the migration and redeploys: a live waitlist submit (Batch 06 time, real
  Turnstile) sets `vault_waitlist_at` in the real D1 and the confirmation reaches the inbox.

### Batch 10 — Project screenshots in «Current projects»

Status: DONE

System Reference: SYS-01-B02. Runs after Batch 09. Source: the human, 2026-10-28.

Each card of the projects section (Baskion, CDev, Compiss) shows a screenshot of the project.
The orchestrator took them on 2026-10-28 (Playwright, 1440×900, cookie banner rejected) and left
them in the workspace, outside this repo:
`../.playwright-mcp/projects/baskion.png`, `compiss.png` and `cdev-readme.png` (the README header
of the GitHub repo; `cdev.png` is the file list, kept only as an alternative).

Tasks:
- Copy them into `src/assets/projects/`, cropping the browser scrollbar on the right if it shows,
  and render them with `astro:assets` (`<Image>`, sized for the card, `alt` naming the project,
  lazy loading — they sit below the fold).
- `projects` in `site.ts` / `site.es.ts` gains the image; the card keeps its link, text and CTA.

Acceptance:
- `npm run check`, `npm run build` green; generated images are small (each under ~120 KB).
- Playwright at 1280/375: the three cards show their screenshot, nothing overflows, the link
  still opens the project.

### Batch 11 — Language from the browser, one URL per page

Status: DONE (2026-10-28, branch `cdev/sprint-02-batch-11`; local acceptance on `wrangler pages dev`, not deployed)

System Reference: SYS-01-B02. Runs after Batch 10. Source: the human, 2026-10-28: "the language
is not in the route any more; the site detects the browser's language. Only Spanish and English;
any other browser language falls back to English."

Replaces the public `/es/` routing of Batch 02 (today a head script redirects Spanish browsers
to `/es/…`). The Spanish build under `/es/` stays as the internal source of the Spanish pages;
the visitor never sees `/es/` in the address bar.

Tasks:
- Pages Function `functions/_middleware.ts`: for page requests (no file extension), the language
  is the `lang` cookie if set, else the first `Accept-Language` entry (`es*` → Spanish, anything
  else → English). Spanish with a Spanish twin → serve `/es/<path>` from `env.ASSETS` at the same
  URL; otherwise `next()`. Responses carry `Vary: Accept-Language, Cookie` and
  `Content-Language`. Assets and `/r/`, `/guia/` (Spanish only) pass through untouched.
- Any request to `/es/…` → 301 to the same path without `/es/`, setting `lang=es`.
- The ES/EN switch sets the `lang` cookie (1 year, `SameSite=Lax`) and reloads the same URL;
  the head redirect script and `localStorage` go.
- Canonical is the unprefixed URL; hreflang alternates and the sitemap's i18n entries go (one
  URL per page now). Internal links built with `/es/` become unprefixed.
- `/vault/join` (Batch 09) follows the same rule.

Gate: a Pages Function is server-side code. The human's request of 2026-10-28 authorizes this one
(`functions/_middleware.ts`, language only; the Astro build stays static, no adapter).

Known cost, accepted by the human's request: search engines crawl mostly without
`Accept-Language`, so they index the English version; the Spanish one is served to Spanish
browsers but is not indexed separately.

Acceptance:
- `npm run check`, `npm run build` green; `npx wrangler@4 pages dev dist` locally:
  `curl -H "Accept-Language: es-ES"` on `/`, `/welcome/`, `/vault/join/` → Spanish HTML at the
  same URL; `fr-FR`, `de`, no header → English; cookie `lang=en` with `es-ES` → English;
  `/es/welcome/` → 301 to `/welcome/` with the cookie; `/guia/x` and `/r/playbook` unchanged.
- Playwright at 1280/375 with locale `es-ES` and `en-US`: right language, no `/es/` in the
  address bar, the switch flips the language and it sticks after reload.

### Batch 12 — No Vault and a privacy policy, then publish

Status: DONE (2026-11-04, branch `cdev/sprint-02-batch-12`; local acceptance on `wrangler pages dev`)

Source: Mario, 2026-11-04 (DECISIONS). Runs before Batch 06 (publish).

Tasks:
- Remove every Vault surface and its copy; `/welcome` keeps only the confirmation.
- `/privacy` (EN/ES twin), linked from the footer and the subscribe forms' consent line.

Acceptance:
- `npm run check`, `npm run build` green; no "vault" in `dist/**/*.html`; `/vault/join/` → 404.
- `wrangler pages dev`: `/`, `/welcome/`, `/privacy/` in the browser's language; Playwright 375px
  without overflow.

### Batch 13 — `POST /lead` waitlist for the training (founder place)

Status: BLOCKED — all ungated work done (2026-11-06, branch `cdev/sprint-02-batch-13`, report `docs/develop/reports/sprint-02-batch-13.md`); waits for the human's remote D1 migration and Worker redeploy, then the live checks

System Reference: SYS-03-B02 (workspace `docs/develop/SPRINTS.md`). Contract: workspace
`workspace/contracts/sb-03-02.md`.

Why: the training's waitlist opens on juniorroadmap.com on 2026-11-16 (97 € instead of 197 €, VAT included,
for every email on the list; Notion «El plan» §4). The Vault is gone (DECISIONS 2026-11-04), so its unused
`vault` flag and `vault_waitlist_at` column become the one waitlist. Runs on `api/`; the site does not change.

Tasks:
- `api/src/lead.ts`: `waitlist` (boolean) replaces `vault` in `Lead` and `parseLead`; optional `lang`
  (`es` | `en`, default `es`, anything else → `invalid_body`); `waitlistEmail(lang)` replaces `vaultEmail()`,
  with the content the contract lists; `guideEmail('gta6')` adds the founder-place line with
  `https://juniorroadmap.com/#lista`, every other keyword unchanged.
- `api/src/index.ts`: SQL on `people.waitlist_at`; both origins of the contract allowed, `Vary: Origin` kept;
  header comment updated.
- `api/schema.sql` and `api/migrations/0002_waitlist_rename.sql`
  (`ALTER TABLE people RENAME COLUMN vault_waitlist_at TO waitlist_at;`).
- `api/wrangler.jsonc`: `TURNSTILE_HOSTNAMES` = `srperera.com,juniorroadmap.com`.
- `api/src/lead.test.ts`: parsing (`waitlist`, `lang`, the old `vault` no longer special), both email languages,
  the `gta6` line, another keyword unchanged.
- This file: set Batch 09's status to superseded (its Vault waitlist was dropped on 2026-11-04; this batch
  replaces it).
- Report `docs/develop/reports/sprint-02-batch-13.md`, what juniorroadmap S01-B04 and comunity_panel wait for:
  the exact request and responses, the local evidence, the human's deploy steps in order, and Cloudflare Email
  Service's monthly allowance (the panel's `email` card says 3,000 on Workers Paid): check it against the docs
  and say what happens past it, because the wave can reach it. No secrets.

Acceptance:
- `node --test "api/**/*.test.ts"`, `npx tsc -p api`, `npm run check`, `npm run build` and
  `npx wrangler@4 deploy --dry-run --config api/wrangler.jsonc`: green.
- Local Worker (`npx wrangler@4 dev --local`; local D1 with the pre-batch schema, then the migration):
  - `waitlist: true` → 200 `sent: true`, `waitlist_at` set, simulated email in the requested language;
  - the same email again → 200 `sent: false`, same date;
  - `lang: "fr"` → 400 `invalid_body`;
  - `Origin: https://juniorroadmap.com` and `https://srperera.com` get `Access-Control-Allow-Origin` on `OPTIONS`
    and `POST`; `https://evil.example` gets none;
  - a plain `/lead` with `keyword` still sends the guide email; `gta6`'s carries the waitlist link.
- After the human's steps (migration on the remote D1, then `npx wrangler@4 deploy`): live `OPTIONS` with the
  juniorroadmap.com origin → 204 with the header; `/lead` without Turnstile → 403. Until then `not-run`.

Gates: the remote D1 and the deploy are the human's (the permission system blocks `wrangler deploy` for the
agent anyway). Prepare the exact commands; never run them.

### Batch 14 — `/r/rol` on the site

Status: BLOCKED — all ungated work done (2026-11-06, branch `cdev/sprint-02-batch-14`); waits for the human's push of `main`, then the live check

System Reference: SYS-03-B03. Contract: workspace `workspace/contracts/sb-03-03.md`.

Why: `rol` is the active keyword and has its Substack link in the panel, but `https://srperera.com/r/rol`
answers 404 (checked 2026-11-06), so a guide email for it would land nowhere. The panel's library flags it too.

Tasks:
- `public/_redirects`: one line `/r/rol <guideUrl> 302`, above the generic rules, with the value of the contract's
  table. It is the panel's value, read with `GET http://127.0.0.1:4400/api/library` (read only); if they differ,
  the panel wins and the difference goes in the handoff.

Acceptance:
- `npm run check` and `npm run build`: green.
- `npx wrangler@4 pages dev dist`: `/r/rol` → 302 with `Location` equal to the panel's `guideUrl`, query string
  included; a keyword without a line still gets the 404 «Este post no existe».
- `GET http://127.0.0.1:4400/api/library` with this branch checked out: `guides.counts.web` = 0.
- After the human's push of `main`: `https://srperera.com/r/rol` → 302. Until then `not-run`.

Gates: merging and pushing `main` are the human's. One push can carry Batches 14 and 15 together.

### Batch 15 — Direct link from srperera.com to juniorroadmap.com

Status: BLOCKED — all ungated work done (2026-11-06, branch `cdev/sprint-02-batch-15`); waits for `https://juniorroadmap.com/` answering 200 and the human's push of `main`, then the live checks

System Reference: SYS-03-B05.

Wait-for: `../juniorroadmap/docs/develop/reports/sprint-01-batch-04.md` (final routes and anchors). If it does not
exist yet, return `WAITING`; never guess the destination.

Why: Notion «El plan» §4, decided 2026-11-05: srperera.com goes straight to juniorroadmap.com, junior or senior;
SaaS Killing World stays as the personal brand here. Replaces «own subdomain» and «nothing for now» of
DECISIONS 2026-11-04. `learn.srperera.com` needs no work: it never existed (NXDOMAIN, no references).

Tasks:
- A card under the hero, where the Vault card was, and a nav link, both to `https://juniorroadmap.com`, in
  `src/pages/index.astro` and `src/pages/es/index.astro`. Copy in `src/data/site.ts` and `site.es.ts`: the training's
  title and one line, no prices (they live on the destination), no income promises.
- `README.md`, `AGENTS.md` and `docs/develop/PRODUCT.md`: the training lives on juniorroadmap.com, not on a subdomain.
- List the copy in the handoff for the human's review.

Acceptance:
- `npm run check` and `npm run build`: green.
- `npx wrangler@4 pages dev dist`, Playwright at 1280×800 and 375×812 in both languages: card visible, `href` correct,
  no overflow, no new console errors. The nav link is reachable where the nav is shown. Evidence in `logs/evidence/02-15/`.
- After the human's push of `main`, and not before `https://juniorroadmap.com/` answers 200: the link live.
- Debt of SYS-01-B02 closed there, by the human with the real Turnstile: a real subscribe submit (200 and a `people`
  row with `source=web`) and a real «Let's talk» reaching the inbox. Until then `not-run`.

Gates: merging and pushing `main` are the human's.

### Batch 16 — `/r/gta6` on the site

Status: BLOCKED — waits for the Level 3 guide: the human publishes the Substack post and gives the link (Notion: for
2026-11-16).

System Reference: SYS-03-B03. Contract: workspace `workspace/contracts/sb-03-03.md`.

Wait-for: `../comunity_panel/docs/develop/reports/s07-b09-gta6.md`, with the `guideUrl`.

Tasks:
- `public/_redirects`: `/r/gta6 <guideUrl> 302`, the value read from the panel.

Acceptance:
- `npm run check` and `npm run build`: green.
- `npx wrangler@4 pages dev dist`: `/r/gta6` → 302 to the panel's `guideUrl`.
- `GET http://127.0.0.1:4400/api/library`: `guides.counts.web` = 0.
- After the human's push of `main`: `https://srperera.com/r/gta6` → 302, before the real comment test of 2026-11-16.

Gates: merging and pushing `main` are the human's.

### Batch 17 — Production fixes before the next deploy: open redirect, `/posts`, 404 status, privacy

Status: BLOCKED — all ungated work done (2026-11-06, branch `cdev/sprint-02-batch-17`); waits for the human's push of `main` and Worker deploy, then the live checks

System Reference: SYS-03-B05 (same push of `main`) and SYS-03-B02 (same Worker deploy). Found by juniorroadmap S01-B01 and
this repo's Batch 13; each checked live by the orchestrator on 2026-11-06.

Why, with the live evidence:
- **Open redirect:** `https://srperera.com/es//example.com` → 301 `Location: //example.com`, off the site. Cause:
  `path.slice(3)` in `functions/_middleware.ts`.
- **«The latest cut» is hidden:** `GET https://api.srperera.com/posts` → `200 []` although Substack has 2 posts. Substack's
  archive now answers `{ "posts": [...], "nextCursor": ... }` and `toPosts` only accepts arrays.
- **Spanish 404 says `404 OK`:** `withLang` copies the original `statusText`.
- **The privacy policy omits Google Fonts,** which `Layout.astro` loads from Google, so the visitor's IP reaches them.

Tasks:
- `functions/_middleware.ts`: repeated leading slashes collapse, so `/es//example.com` → `/example.com`; `withLang` stops
  copying `statusText`. `../juniorroadmap/functions/_middleware.ts` already has both: read it, same fix.
- `api/src/lead.ts`: `toPosts` accepts `{ posts: [...] }` as well as a bare array; test in `api/src/lead.test.ts` with both
  shapes and with an unknown one (→ `[]`). The response of `GET /posts` keeps its contract (`sb-01-01`).
- `ui.privacy` in `src/data/site.ts` and `site.es.ts`: one sentence on Google Fonts, like juniorroadmap's, and the date.
- `docs/develop/reports/sprint-02-batch-13.md`: the human's commands run from the tip of the chain, so this Worker fix goes
  in the same deploy; add the live check of `/posts`.

Acceptance:
- `node --test "api/**/*.test.ts"`, `npx tsc -p api`, `npm run check`, `npm run build` and
  `npx wrangler@4 deploy --dry-run --config api/wrangler.jsonc`: green.
- `npx wrangler@4 pages dev dist`, with `curl`: `/es//example.com` → 301 `Location: /example.com`;
  `/es///example.com/x?y=1` stays on the site; `/es/privacy/` → `/privacy/` and `/es` → `/` as before; a Spanish 404 answers
  `404 Not Found` with the Spanish page.
- Local Worker (`npx wrangler@4 dev --local --port 8803`): `GET /posts` returns Substack's real posts with the contract's
  fields. Playwright at 1280×800 and 375×812: «The latest cut» visible with them, the API routed to the local Worker.
- The privacy page shows the sentence in both languages. Evidence in `logs/evidence/02-17/`.
- After the human's deploy and push: `https://srperera.com/es//example.com` stays on the site and
  `https://api.srperera.com/posts` is not empty. Until then `not-run`.

Gates: merging, pushing `main` and `wrangler deploy` are the human's.

### Batch 18 — `/lead` for the prologue, the opening date, and guide extras by configuration

Status: DONE (2026-11-06, branch `cdev/sprint-02-batch-18`, report `docs/develop/reports/sprint-02-batch-18.md`; local acceptance on `wrangler dev --local`, not deployed)

System Reference: SYS-04-B01 (workspace `docs/develop/SPRINTS.md`). Contract: workspace `workspace/contracts/sb-04-01.md`.

depends_on: Batch 15

Why: the prologue of `juniorroadmap` sends its own email and must add people to the same list without a second one. Notion fixes the opening: 4 January 2027. And Mario, 2026-11-06: nothing is built for one keyword; today `lead.ts:70` has `keyword === 'gta6'` in code.

Tasks:
- `silent: true` on `POST /lead`: accepted only with a valid `X-Lead-Secret` equal to the new secret `PROLOGUE_SECRET`. It upserts the person and sets `waitlist_at` as usual, sends nothing and answers `{ok:true, sent:false}`. Any other caller with `silent` gets `403`. `LEAD_SECRET` keeps working for ManyChat and cannot use `silent`.
- `waitlistEmail(lang)`: "Abrimos el 4 de enero de 2027" and its English version, instead of "when it opens". Text for the human's review in the report.
- `GUIDE_LIST_KEYWORDS` var in `api/wrangler.jsonc`, comma-separated, today `gta6`: which keywords carry the founder line in `guideEmail`. No code per keyword.
- Report `docs/develop/reports/sprint-02-batch-18.md`: the fields, responses and the two secrets. Sync point for `juniorroadmap` Sprint 02.

Acceptance:
- `node --test "api/**/*.test.ts" "functions/**/*.test.ts"` and `npx tsc -p api` pass, with new tests: `silent` with the right secret, with `LEAD_SECRET`, without a secret and with Turnstile; a keyword added by configuration carries the line and `rol` does not. Each broken rule fails a test.
- Against `wrangler dev --local`: the row is there and no email was attempted.
- `npm run check` and `npm run build` pass.

Gates: deploying the Worker and `wrangler secret put PROLOGUE_SECRET` are the human's. They go in the same redeploy as Batch 13, so **the human should not redeploy before this batch closes.**

## PROPOSAL — Next phase drafts (not active)

- Vault leftovers, none in what is published (global verification, 2026-11-06): the sitemap filter in `astro.config.mjs` (lines 25 and 32), the `#vault`
  anchor in the protocol's rule 5, and README line 46, which says the D1 migration was dropped while `0002` now renames that column.
- Subscribe form hardening (found by juniorroadmap S01-B04, fixed there, not here): `SubscribeForm.astro` treats any 200 as success, even a non-JSON one, and without JavaScript it submits the email by `GET`, in the URL. Small; needs the human's go-ahead.
- Hero photo weight: `HeroImage.jpg` is 1706×2560 / 390KB, shown at ≤420×525 CSS px; a ~840px
  wide derivative (or `astro:assets` `<Picture>`) would cut most of the desktop LCP bytes.
- Phone navigation: at phone widths the header shows only the brand, the language switch and
  Subscribe; Read / Projects / Training / Work with me are unreachable except by scrolling (the
  training has its card under the hero). Decide whether that is intended.
- Reuse the face avatar in "Work with me" and as a signature on `/welcome`, `/r/playbook` and
  the footer (raised at the hero change, not approved).
- OG image: still `mario-portrait-bw.jpg`; a 1200×630 asset is needed to change it.
