# Agent Progress — srperera.com · SaaS-Killing World

> Handoff log. One entry per meaningful step, **newest first** (the ordering is declared in the
> protocol; never mix orderings). Do not exaggerate progress.

## 2026-11-06 — Sprint 02 / Batch 18 — `/lead` for the prologue, the opening date, guide extras by configuration (SYS-04-B01)

Status: DONE locally (branch `cdev/sprint-02-batch-18`, cut from `cdev/sprint-02-batch-15` @ `3be1f31`). Not live: deploying the Worker and `wrangler secret put PROLOGUE_SECRET` are Mario's.
Report for `juniorroadmap` S02-B03: `docs/develop/reports/sprint-02-batch-18.md`.

Completed:
- `silent: true` on `POST /lead`: only with `PROLOGUE_SECRET`; joins the list, sends nothing, answers `{ok:true, sent:false}`. `LEAD_SECRET` and Turnstile get 403 with it. `PROLOGUE_SECRET` opens nothing else.
- `waitlistEmail`: the date instead of "when it opens", in both languages. For Mario's review, in the report.
- `GUIDE_LIST_KEYWORDS` in `api/wrangler.jsonc`, today `gta6`. No keyword in the code; `gta6`'s email is byte-identical to before.
- Without `silent`, nothing else changes for ManyChat or the form.

Files changed:
- `api/src/lead.ts`, `api/src/index.ts`, `api/src/lead.test.ts`, `api/src/index.test.ts` (new), `api/wrangler.jsonc`, `api/worker-configuration.d.ts` (regenerated, only the Env lines)
- `docs/develop/reports/sprint-02-batch-18.md` (new), `docs/develop/reports/sprint-02-batch-13.md` (a pointer), `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification (evidence in `logs/evidence/02-18/`, git-ignored):
- `node --test "api/**/*.test.ts" "functions/**/*.test.ts"`: pass, 33/33, 15 new.
- Each broken rule fails a test: pass, 20 mutations on a temp copy, 0 survived (`mutations.txt`).
- `npx tsc -p api`: pass. `npm run check`: pass, 0 errors, 0 warnings, 13 hints (legacy); 54 files. `npm run build`: pass, 9 pages, sitemap written.
- `guideEmail` against the previous code: pass, byte-identical for 6 keywords (`compare.txt`).
- `wrangler dev --local`, test values: pass. Row with `waitlist_at`, 0 email attempts on every `silent` case, 1 on each control; a keyword added with `--var` carries the line (`local-run1.txt`, `emails-run1.txt`, `emails-run2.txt`).
- `wrangler deploy --dry-run`: not-run, nothing with `deploy` in this batch; `wrangler dev` printed the same bindings.
- Live `/lead`, real row, real inbox: not-run, wait for Mario's steps. Playwright: not-run, no route of the site changed. `npm ci`: not-run, no dependency changed.

Blockers (none for this batch; what comes next is Mario's, commands in the report):
1. Redeploy, once, together with SYS-03-B02: migration `0002`, `wrangler secret put PROLOGUE_SECRET`, `wrangler deploy`, from `cdev/sprint-02-batch-18`.
2. The same secret value in `juniorroadmap-api`, different from `LEAD_SECRET`.
3. Review of the two lines of the confirmation.

Noticed, not this batch:
- The email now promises a date and a message on it, and how that message goes out to the whole list is still undecided: Cloudflare's binding is transactional only.
- `sb-03-02` still says the confirmation goes "without a date".

Next:
- Batch 16 waits for the Level 3 guide's link.

## 2026-11-06 — Planned Batch 18

Status: READY · SYS-04-B01, contract `sb-04-01`. No code yet. **Do not redeploy the Worker before this batch closes.**

## 2026-11-06 — Sprint 02 / Batch 15 — Direct link from srperera.com to juniorroadmap.com (SYS-03-B05)

Status: BLOCKED — human gate: the push of `main`, not before `https://juniorroadmap.com/` answers 200 (branch
`cdev/sprint-02-batch-15`, cut from `cdev/sprint-02-batch-17` @ `cd4cd50`). Every local acceptance check passes; only the live checks
are left.

Completed:
- Wait-for read: `../juniorroadmap/docs/develop/reports/sprint-01-batch-04.md`. Destination `https://juniorroadmap.com/`, one URL, no `/es/`.
- `src/components/site/TrainingCard.astro` (new): Batch 12's `VaultCard`, same layout and same place, first in `<main>`, under the hero.
- Header link, where the Vault one was, on every page with the header; hidden on phones like its siblings, so there the card is the way.
- `site.trainingUrl` (one value, the Spanish copy inherits it), `ui.training` and `ui.header.training` in `src/data/site.ts` and `site.es.ts`.
- `README.md`, `AGENTS.md`, `docs/develop/PRODUCT.md` (its Vault rows too) and a comment in `welcome.astro`: the training lives on
  juniorroadmap.com, not on a subdomain. `learn.srperera.com` needs nothing: no reference in `src`, `public`, `functions`, `api/src`, README or AGENTS.

The copy, for Mario's review (no price, no income promise, no «Vault»):

| Where | English | Español | From |
|---|---|---|---|
| Eyebrow | A training by Mario Perera | La formación de Mario Perera | juniorroadmap, word for word |
| Title | Discover your role of the future | Descubre tu rol del futuro | juniorroadmap, word for word; the name is still an assumption (Notion «El plan» §9.5) |
| Line | Junior or senior, it doesn't matter: it isn't an AI course, it's learning to use AI on a foundation of knowledge. | Da igual si eres junior o senior: no es un curso de IA, es aprender a utilizarla con una base de conocimiento. | «da igual si eres junior o senior» (Notion §4) plus the first half of juniorroadmap's description |
| Button | See the training → | Ver la formación → | The agent's |
| Header | Training | Formación | The agent's |

The English of juniorroadmap, and so of this card, is a translation nobody has reviewed. Changing any line is one edit in each of the two files.

Files changed:
- `src/components/site/TrainingCard.astro` (new), `src/components/site/SiteHeader.astro`, `src/data/site.ts`, `src/data/site.es.ts`,
  `src/pages/index.astro`, `src/pages/welcome.astro`
- `README.md`, `AGENTS.md`, `docs/develop/PRODUCT.md`, `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification (evidence in `logs/evidence/02-15/`, git-ignored):
- `npm run check`: pass, 0 errors, 0 warnings, 13 hints (legacy); 53 files.
- `node --test "api/**/*.test.ts" "functions/**/*.test.ts"`: pass, 18/18.
- `npm run build`: pass, 9 pages, sitemap written.
- `dist/` (`dist-checks.txt`): the home has 2 links to the destination (card and header), every other page with the header 1; the URL has only
  that form; no «vault» in its HTML, JS or XML: pass.
- `npx wrangler@4 pages dev dist --port 8802`, with `curl` (`curl.txt`): `Accept-Language: es-ES` and `lang=es` get the Spanish card and link;
  `en-US`, `fr` and `lang=en` the English ones; `/welcome/`, `/privacy/`, `/guia/rol` and a 404 carry the link; `/r/rol` 302, `/r/playbook` 301,
  `/es/privacy/` 301 and `/es//example.com` 301 on the site, as before: pass.
- Playwright at 1280×800 and 375×812 in both languages (`home-*.png`, `top-*.png`, `card-*.png`, `snapshot-*.yml`): the card visible right under
  the hero, its text equal to `site.ts` / `site.es.ts`, `href` correct, overflow 0, the button inside the viewport. Clicking the card lands on
  `https://juniorroadmap.com/`, and so does the header link at 1280; at 375 that link is hidden like its siblings. **The destination was
  stubbed in the browser:** the domain does not resolve yet, so this proves where the click goes, not what it finds: pass.
- `/welcome/`, `/privacy/`, `/guia/rol` and a 404 in both languages: link visible at 1280, hidden at 375, overflow 0: pass (`header-widths.txt`).
- Header from 320 to 1440 px, with and without the link, in both languages: overflow 0 at every width: pass. Two rows at more tablet widths, a
  side effect recorded in DECISIONS (`header-widths.txt`, `tablet-*.png`).
- Console, 4 combinations: only Turnstile's `110200`, its 400s and its `postMessage` warnings, because the production key does not allow
  `127.0.0.1` (`console-home-es-375.txt`); with `/posts` not answered locally, also its CORS line, because the Worker allows only the real
  origins. This batch adds no script: pass, no new errors.
- `https://juniorroadmap.com/` answering 200, the link live on srperera.com: not-run, human gates. Today: `curl: (6) Could not resolve host`.
- Debt of SYS-01-B02, a real subscribe submit and a real «Let's talk» with the real Turnstile: not-run, the human's after the push.
- `npm ci`: not-run (no dependency changed). `npx tsc -p api`, Worker dry run: not-run (not on this batch's list, `api/` untouched).

Blockers (the commands are ready; each one is the human's):
1. The domain. `https://juniorroadmap.com/` does not resolve: it comes from the human's steps in juniorroadmap's reports S01-B04 and S01-B03, the
   Worker first. Publishing this branch before that puts a dead link under the hero. Check: `curl -sI https://juniorroadmap.com/ | head -1` → 200.
2. The push. Minimum decision: the OK, with step 1 done. `main` and the line fast-forward to this branch, which carries Batches 13 to 15 and 17:
   `git checkout feat/saas-killing-world-alt2 && git merge --ff-only cdev/sprint-02-batch-15 && git push origin feat/saas-killing-world-alt2`
   `git checkout main && git merge --ff-only cdev/sprint-02-batch-15 && git push origin main`
   If Batch 17's fixes cannot wait for the domain, its own commands go first (its tip has no link) and these later: both are fast-forwards.
3. Then the live checks, no secrets, an agent can run them, and the SYS-01-B02 debt, which is the human's:
   ```bash
   curl -s -H 'Accept-Language: en' https://srperera.com/ | grep -o 'href="https://juniorroadmap.com/"' | wc -l   # 2
   curl -s -H 'Accept-Language: es' https://srperera.com/ | grep -o 'Descubre tu rol del futuro'                  # the Spanish title
   ```
   A real subscribe (200 and a `people` row with `source=web`) and a real «Let's talk» reaching the inbox.

Noticed, not this batch:
- At 320 and 360 px the phone header already takes two rows, with or without this link, which is hidden there. 360 px is a common Android width.
- `docs/develop/AGENT_EXECUTION_PROTOCOL.md` rule 5 still lists `#vault`, gone since Batch 12.

Next:
- Batch 16 waits for the Level 3 guide's link.

## 2026-11-06 — Sprint 02 / Batch 17 — Production fixes before the next deploy (SYS-03-B05, SYS-03-B02)

Status: BLOCKED — human gates: the push of `main` and the Worker deploy (branch `cdev/sprint-02-batch-17`, cut from
`cdev/sprint-02-batch-14` @ `5678f0f`). Every local acceptance check passes; only the two live checks are left.

Completed:
- Open redirect, `functions/_middleware.ts`: repeated leading slashes collapse in the one line that builds the `/es/…`
  `Location`. Same fix as `../juniorroadmap/functions/_middleware.ts` (read only).
- Spanish 404, same file: `withLang` stops copying `statusText`, so the runtime writes the text of the real status.
- `functions/_middleware.test.ts` (new): drives the real `onRequest`, nothing extracted, no dependency. Red before the fix:
  `'//example.com'` instead of `'/example.com'`, and `'OK'` instead of `''`.
- `GET /posts`, `api/src/lead.ts`: `toPosts` takes `{ posts: [...] }` as well as a bare array; any other shape is `[]`. The
  answer of `GET /posts` keeps contract `sb-01-01`. `api/src/lead.test.ts`: both shapes and unknown ones.
- Privacy, `ui.privacy` in `src/data/site.ts` and `site.es.ts`: juniorroadmap's sentence on Google Fonts, date 6 November 2026.
- `docs/develop/reports/sprint-02-batch-13.md`: deploy from the tip of the chain, live check of `/posts`, its note closed.
- The test command grows (DECISIONS): `AGENTS.md` and the protocol.

Files changed:
- `functions/_middleware.ts`, `functions/_middleware.test.ts` (new), `api/src/lead.ts`, `api/src/lead.test.ts`,
  `src/data/site.ts`, `src/data/site.es.ts`
- `docs/develop/reports/sprint-02-batch-13.md`, `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`,
  `docs/develop/AGENT_EXECUTION_PROTOCOL.md`, `docs/develop/AGENT_PROGRESS.md`, `AGENTS.md`

Verification (evidence in `logs/evidence/02-17/`, git-ignored):
- `node --test "api/**/*.test.ts"`: pass, 15/15. `node --test "functions/**/*.test.ts"`: pass, 3/3 (`node-test-red.txt` is
  the same run before the fixes: 3 failures, each for the reason above).
- `npx tsc -p api`: pass.
- `npm run check`: pass, 0 errors, 0 warnings, 13 hints (legacy); 52 files, the new test among them (51 in Batch 14).
- `npm run build`: pass, 9 pages, sitemap written.
- `npx wrangler@4 deploy --dry-run --config api/wrangler.jsonc`: pass.
- `npx wrangler@4 pages dev dist --port 8802`, 30 paths with and without `lang=es`, the raw request of each hop, every
  `Location` resolved as a browser does (`walk-before.txt`, `walk-after.txt`): before the fix 12 of the 30 left the site,
  after it none: pass.

  | Path | Before | After |
  |---|---|---|
  | `/es//example.com` | 301 `//example.com`, **off the site** | 301 `/example.com`, then 404 |
  | `/es///example.com/x?y=1` | 301 `///example.com/x?y=1`, **off the site** | 301 `/example.com/x?y=1`, then 404 |
  | `/es/\example.com` | 301 `//example.com`, **off the site** | 301 `/example.com`, then 404 |
  | `/es/%2F%2Fexample.com` | 301 `/%2F%2Fexample.com`, then 404 | the same: encoded, it stays a path of this site |

  Also off before and on the site now: `/es//\example.com`, `/es/\/example.com`, `/es/\\example.com`, `/es/.//example.com`,
  `/es/%2e//example.com`, `/es/x/..//example.com`, `/es//example.com/`, `/es////example.com/?next=https://example.org`,
  `/es//@example.com`. `/es//` and `/es///` were an unusable `//`; now `/`. Never off: `/es/%5Cexample.com`, `/es/%09/example.com`,
  `/es/https://example.com`, `/es/..//example.com`, `//example.com`, `//privacy` (the asset server's own 308 to `/privacy/`).
- The same in a real browser (Playwright, final URL): `/es//example.com`, `/es///example.com/x?y=1`, `/es/\example.com`,
  `/es/%2F%2Fexample.com`, `/es//\example.com`, `/es/.//example.com` all end on `127.0.0.1:8802`: pass.
- Unchanged, with `curl`: `/es/privacy/` → `/privacy/`, `/es` → `/`, `/es?x=1` → `/?x=1`, `/es/welcome/?source=web` keeps its
  query, `lang=es` still set: pass.
- Spanish 404, with `curl` and in the browser: `HTTP/1.1 404 OK` before, `404 Not Found` now, Spanish page,
  `Content-Language: es`; the English 404 and `/r/nope` as before: pass.
- Local Worker (`npx wrangler@4 dev --local --port 8803`, temporary `--persist-to`): `GET /posts` → 200 with Substack's 2 real
  posts and only the contract's fields; log `raw: 'object', mapped: 2`; both contract origins get the header,
  `https://evil.example` none; `POST` 405: pass. `api/src/index.ts` is untouched, so `/lead` and `/contact` stay as Batch 13
  checked them.
- Playwright at 1280×800 and 375×812, `api.srperera.com/posts` routed to the local Worker, in both languages: «The latest cut» /
  «Lo último» visible, both posts, the real cover, links to Substack (`latest-*.png`, `home-en-*.png`,
  `snapshot-latest-*.yml`): pass.
- Privacy in both languages at both widths: the sentence and the date on the page and in `dist/` (`privacy-*.png`,
  `privacy-dist.txt`): pass.
- Console: `/privacy/` clean. The home shows only Turnstile's `110200`, its 400s from `challenges.cloudflare.com` and one
  `postMessage` warning to that origin, because the production site key does not allow `127.0.0.1` (`console-home.txt`), not
  this batch. The 404s logged are the ones asked for.
- The compiled Function holds the fix and neither the test nor `node:test`; `/_middleware.test` is a 404: pass.
- Live `https://srperera.com/es//example.com` stays on the site, live `https://api.srperera.com/posts` not empty: not-run,
  human gates.
- `npm ci`: not-run (no dependency changed).

Blockers (the commands are ready; each one is the human's):
1. Worker, from `api/` on this branch or a later one on top of it: steps 1–4 of `docs/develop/reports/sprint-02-batch-13.md`, which
   end in `npx wrangler@4 deploy` and now carry the `/posts` fix. Minimum decision: the OK for that deploy.
2. Site: minimum decision, the OK for the push; `main` and the line fast-forward to this branch (Batch 15 can go in the same push):
   `git checkout feat/saas-killing-world-alt2 && git merge --ff-only cdev/sprint-02-batch-17 && git push origin feat/saas-killing-world-alt2`
   `git checkout main && git merge --ff-only cdev/sprint-02-batch-17 && git push origin main`
3. Then the live checks, no secrets, an agent can run them:
   ```bash
   curl -si 'https://srperera.com/es//example.com' | grep -iE '^(HTTP|location)'         # 301, Location: /example.com
   curl -si 'https://srperera.com/es///example.com/x?y=1' | grep -iE '^(HTTP|location)'  # 301, Location: /example.com/x?y=1
   curl -si --http1.1 -H 'Accept-Language: es' https://srperera.com/nope-xyz | head -1   # HTTP/1.1 404 Not Found (HTTP/2 has no such text)
   curl -s https://api.srperera.com/posts                                                # Substack's posts, not []
   ```

Noticed, not this batch:
- With `/posts` back, the English home lists the Spanish titles, because the newsletter's posts are in Spanish. Only the
  labels around them change with the language.
- The shared Playwright browser asks for Spanish by default: an English check needs the `lang=en` cookie.

Next:
- Batch 15 in the order of the workspace's waves; Batch 16 waits for the Level 3 guide's link.

## 2026-11-06 — Sprint 02 / Batch 14 — `/r/rol` on the site (SYS-03-B03)

Status: BLOCKED — human gate: the push of `main` (branch `cdev/sprint-02-batch-14`, on top of Batch 13's). Every local
acceptance check passes; only the live check is left.

Completed:
- `public/_redirects`: `/r/rol <guideUrl> 302`, above the generic rules. The value is the panel's (`GET /api/library`,
  read only) and equals the contract's table: no difference.

Files changed:
- `public/_redirects`, `docs/develop/SPRINTS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification (evidence in `logs/evidence/02-14/`, git-ignored: `check.txt`, `build.txt`, `pages-dev.txt`, `curl.txt`,
`library-before.json`, `library-after.json`):
- `npm run check`: pass, 0 errors, 0 warnings, 13 hints (legacy).
- `npm run build`: pass, 9 pages, sitemap written; the line reaches `dist/_redirects`.
- `npx wrangler@4 pages dev dist --port 8802` («Parsed 3 valid redirect rules»), with `curl`:
  - `/r/rol` → 302, `Location` byte-equal to the panel's `guideUrl`, query string included; the same with
    `Accept-Language: es`, with `Cookie: lang=es` and with `?x=1` on the request: pass.
  - `/r/nope` → 404, body byte-identical to `dist/404.html`, with «Este post no existe» and the inline script that shows it
    under `/r/`: pass, with a caveat: that switch runs in the browser, and `404.astro` was not touched.
  - `/r/playbook` → 301 `/`, `/guia/rol` → 200, `/` → 200: pass, unchanged.
- `GET http://127.0.0.1:4400/api/library` with this branch checked out: `guides.counts.web` 1 → key absent, which is 0
  (`comunity_panel/lib/library/guides.ts` only tallies gaps that exist); `webMissing: false`, so the file was read; the flag
  «La web no redirige /r/rol a este post.» on `BSK-REEL-20261020-02` is gone: pass.
- The destination: `guideUrl` → 302 → `https://srperera.substack.com/p/como-evitar-el-rechazo-en-las-ofertas?…` → 200: pass.
- Live `https://srperera.com/r/rol` → 302: not-run, human gate.
- `npm ci`: not-run (no dependency changed, not on this batch's list). Playwright: not-run (one redirect line, no UI touched;
  the evidence is `curl`, as the orchestrator set for this batch).

Blockers:
- The human pushes `main`, then the live check. Minimum decision: the OK for that push; it can carry Batches 14, 15 and 17.

Noticed, not this batch:
- `/r/rol/`, with a trailing slash, answers 404 locally, and so does the older `/r/playbook/`: the rule matches the exact path.
  The guide emails and the contract use no slash, so nothing changes here.

Next:
- Batch 15 or 17, in the order of the workspace's waves; Batch 16 repeats this line when the Level 3 guide has its link.

## 2026-11-06 — Sprint 02 / Batch 13 — `POST /lead` waitlist for the training (SYS-03-B02)

Status: BLOCKED — human gates: migration on the remote D1 and Worker redeploy (branch `cdev/sprint-02-batch-13`). All
ungated work is done and the report is published for `juniorroadmap` S01-B04 and `comunity_panel` S01-B10 and S04-B03.

Completed:
- `api/src/lead.ts`: `waitlist` replaces `vault`; optional `lang` (`es` | `en`, default `es`, anything else `invalid_body`);
  `waitlistEmail(lang)` replaces `vaultEmail()`; `guideEmail('gta6')` adds the founder-place line with
  `https://juniorroadmap.com/#lista`. Every other keyword is byte-identical to the pre-batch code.
- `api/src/index.ts`: SQL on `people.waitlist_at`; both origins of the contract allowed; `Vary: Origin` on every answer.
- `api/schema.sql`, `api/migrations/0002_waitlist_rename.sql`, `api/wrangler.jsonc` (`TURNSTILE_HOSTNAMES`) and
  `api/worker-configuration.d.ts` regenerated (literal and hash only).
- `api/src/lead.test.ts`: parsing, the old `vault` no longer special, both email languages, the `gta6` line, others unchanged.
- `docs/develop/SPRINTS.md`: Batch 09 is SUPERSEDED, the state added to the legend. Report
  `docs/develop/reports/sprint-02-batch-13.md`. Decisions in `docs/develop/DECISIONS.md`.
- Cloudflare's allowance checked against the docs: the panel's 3,000 a month on Workers Paid is right, then $0.35 per
  1,000. The limit the wave can hit is the daily quota, whose number is not published (report, with the URLs).

Copy for the human's review (the agent's text on his facts, no date, no income promises; full text in the report):
- Confirmation, es, subject «Tienes plaza de fundador»: «Ya estás en la lista de espera de la formación, así que tienes
  plaza de fundador: 97 € en vez de 197 €, IVA incluido.» «Te voy a escribir a este correo cuando abra.» «Y aquí tienes la
  página de la formación: https://juniorroadmap.com» + reply footer.
- Confirmation, en, subject «You have a founder's place»: «You're on the training's waitlist, so you have a founder's
  place: €97 instead of €197, VAT included.» «I'll write to you at this address when it opens.» «And here is the
  training's page: https://juniorroadmap.com» + reply footer.
- Guide email, `gta6` only, after the guide link: «Y si quieres plaza de fundador en la formación (97 € en vez de 197 €,
  IVA incluido), apúntate a la lista de espera: https://juniorroadmap.com/#lista»

Files changed:
- `api/src/lead.ts`, `api/src/index.ts`, `api/src/lead.test.ts`, `api/schema.sql`, `api/wrangler.jsonc`,
  `api/worker-configuration.d.ts`, `api/migrations/0002_waitlist_rename.sql` (new)
- `docs/develop/reports/sprint-02-batch-13.md` (new), `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`,
  `docs/develop/AGENT_PROGRESS.md`

Verification (evidence in `logs/evidence/sprint-02-batch-13/`, git-ignored; the rows are in the report):
- `node --test "api/**/*.test.ts"`: pass, 14/14.
- `npx tsc -p api`: pass.
- `npm run check`: pass, 0 errors, 0 warnings, 13 hints (legacy).
- `npm run build`: pass, 9 pages, sitemap written.
- `npx wrangler@4 deploy --dry-run --config api/wrangler.jsonc`: pass.
- Local D1, pre-batch schema with a seeded person, then the migration: pass, date kept; a second run fails and changes nothing.
- Local Worker (`--port 8803`, temporary `--persist-to`): `waitlist: true` 200 `sent:true`, date set, email in the requested
  language; repeated 200 `sent:false`, same date; `lang: "fr"` 400; `Access-Control-Allow-Origin` on `OPTIONS` and `POST` for both
  origins, none for `https://evil.example`; plain `/lead` sends the guide, and only `gta6`'s carries the link: pass.
- Failed send: 200 `sent:false`, date set, no second try: pass.
- Both deploy orders, with the real old code: old Worker on the renamed column keeps every path in use; new Worker on the
  old column answers `waitlist: true` with 500 and stores nothing: pass, migration first confirmed.
- Live before the deploy, read only: `OPTIONS /lead` with the juniorroadmap origin 204 without the header.
- Live after the deploy (`OPTIONS` with the header, `/lead` without Turnstile 403): not-run, human gate.
- Real sign-up from juniorroadmap.com: not-run, waits for the deploy and for that site.
- `npm ci`: not-run (no dependency changed, not on this batch's list). Playwright: not-run (Worker batch, no UI).

Blockers:
- The human runs the migration and the redeploy (steps in the report), adds the Turnstile hostname, then the live checks.
  Minimum decision: run those steps; the form goes live only after them.

Noticed, not this batch:
- **`GET /posts` answers `200 []`, live and locally, so «The latest cut» is hidden on the site.** Root cause of the long-open
  empty list: Substack's archive JSON now answers `{"posts":[…],"nextCursor":…}` and `toPosts` only accepts an array (local
  log `posts_upstream { status: 200, raw: 'object', mapped: 0 }`). The fix is a line in `toPosts` plus a test. It is left out
  because it is not in this batch; planned before the redeploy, the same deploy would carry it.
- `lang` is not stored and Email Service is transactional only («Can I use Email Service for marketing emails? No.», FAQ):
  the future "it's open" email to the list needs its own sending tool and will not know each person's language.
- Batch 08 still lacks a real «Let's talk» message, and Batch 03 its go-ahead (from the previous entry).

Next:
- The human's steps in the report; then `juniorroadmap` S01-B04 can consume the contract as written.
- `/cdev` → Sprint 02 / Batch 14.

## 2026-11-06 — Plan: Batches 13–16 for the training launch (SYS-03)

Status: DONE (planning only; no code)

Completed:
- Sprint 02 gets Batch 13 (waitlist on `POST /lead`, SYS-03-B02), Batch 14 (`/r/rol`, SYS-03-B03), Batch 15 (direct link to
  juniorroadmap.com, SYS-03-B05) and Batch 16 (`/r/gta6`, SYS-03-B03, blocked on the human's guide).
- Decisions in `docs/develop/DECISIONS.md`. Contracts: workspace `workspace/contracts/sb-03-02.md` and `sb-03-03.md`.
- Noticed, left for Batch 13: Batch 09 is still BLOCKED here although its Vault waitlist was dropped on 2026-11-04.
- Noticed, left to the human: Batch 08 still lacks a real «Let's talk» message, and Batch 03 (legacy cleanup) its go-ahead.

Files changed:
- `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification:
- Workspace `scripts/verify-monorepo-bootstrap.ps1`: pass.
- `npm run check`, `npm run build`: not-run (no code changed).

Blockers:
- None for Batches 13 and 14. Batch 15 waits for juniorroadmap S01-B04's report; Batch 16 for the Level 3 guide.

Next:
- `/cdev` → Sprint 02 / Batch 13.

## 2026-11-04 — Sprint 02 / Batch 06 — Published on srperera.com

Status: DONE (Mario: "Hazle push ya")

Completed:
- `feat/saas-killing-world-alt2` and `main` fast-forwarded to `7a4445c` (batch 12) and pushed; Pages deployed in ~2 min.

Verification (live, https://srperera.com):
- Generator `Astro v7.4.0`; es-ES: `/` "Bienvenido al", `/welcome/`, `/privacy/` 200, `/vault/join/` 404,
  `/guia/prueba` 200, `/r/playbook` 301; en-US `/` English: pass.
- Playwright 375px: both Turnstile widgets issue a token (730 chars), no overflow, no "vault"; Latest shows the
  2 Substack posts: pass. Console: only Turnstile iframe noise.
- `/posts` answered a stale `[]` (`max-age=900`, edge copy) for the plain URL at first; a fresh query returned the
  posts and the edge copy refreshed minutes later. The zone caches the API at the edge (`max-age=14400`).
- Not run: a real form submit (Mario, real Turnstile) → 200 and a `people` row in D1.

## 2026-11-04 — Sprint 02 / Batch 12 — No Vault and a privacy policy

Status: DONE (branch `cdev/sprint-02-batch-12`, cut from `cdev/sprint-02-batch-11` @ `8b8afe4`)

Completed:
- Vault removed: `VaultCard` off the home, nav link, `/welcome` offer (only the confirmation stays),
  `src/pages/{,es/}vault/join.astro`, `Vault*.astro` components, `ui.vault/offer/join`, `pricing`,
  `packs`, `checkout`, the form's `vault` prop. Twins: `/`, `/welcome`, `/privacy`.
- `/privacy` + `/es/privacy` (copy `ui.privacy`, traced to `api/` and `functions/`); footer link and
  a privacy link after each subscribe consent line (web and `/guia`).
- README, AGENTS.md, DECISIONS, SPRINTS updated.

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (9 pages; sitemap `/`, `/privacy/`).
- `grep -ril vault dist --include=*.html`: none.
- `wrangler pages dev dist` (:8812), curl es-ES / en-US: `/`, `/welcome/`, `/privacy/` 200 in the right language;
  `/vault/join/` 404; `/es/privacy/` 301: pass.
- Playwright 375×812: `/privacy` (es) renders, `/` no overflow, nav Leer · Proyectos · Trabaja conmigo · EN ·
  Suscríbete, no "vault" text. Console: only the pre-existing local-origin errors (CORS `/posts`, Turnstile).
- Live `api.srperera.com`: `GET /posts` 200, `POST /contact` answers (400 `invalid_body` on `{}`) → Batch 08's
  Worker is deployed.
- Evidence: workspace `logs/evidence/02-12/privacy-es-375.png`.

Turnstile key fix (Mario saw "Invalid site key" on the preview):
- The value shipped as `turnstileSiteKey` since Batch 04 was the widget's **secret** (35 chars; API
  comparison, value never printed) → error 400020 on every host, srperera.com included (probe: page routed at
  `https://srperera.com/tt-probe` in Playwright). Now the public key `0x4AAAAAAFnzmA4SBYec9Uqi` (`e8ec484`);
  the same probe gets a real token, no error.
- Secret exposed in the public GitHub repo → rotated by API (old one valid 2 h more), set as the Worker's
  `TURNSTILE_SECRET` (`wrangler secret put`) and in `comunity_panel/.env.local`; siteverify with the new
  secret answers `invalid-input-response` (secret accepted). Done with Mario's OK.
- On `*.pages.dev` previews the widget still warns (hostname not in the widget; Mario: leave it).

Copy from Mario (`230241b`): hero lede + meta description "teach you to work with AI and build systems,
services and products with it"; consent "emails from the organization"; about without CUJAE.

Next:
- Batch 06: Mario reviews the preview → fast-forward `feat/saas-killing-world-alt2` and `main` → push → live check.

## 2026-10-28 — Sprint 02 / Batch 11 — Language from the browser, one URL per page (SYS-01-B02)

Status: DONE (branch `cdev/sprint-02-batch-11`, cut from `cdev/sprint-02-batch-10` @ `2a2b89a`; not pushed, not deployed)

Completed:
- `functions/_middleware.ts` (the only Pages Function; gate authorized by Mario's request of 2026-10-28, DECISIONS):
  `/es` and `/es/…` → 301 to the unprefixed path (query kept) + `Set-Cookie: lang=es` (1 year, `SameSite=Lax`).
  Page requests (no extension, not `/guia`, not `/r`): language = `lang` cookie, else first `Accept-Language` entry
  `es*` → Spanish, anything else → English. Spanish → `env.ASSETS` `/es<path>` served at the same URL (200/304 only,
  else the English route); Spanish + no page → `dist/es/404/` with HTTP 404. Page responses carry
  `Vary: Accept-Language, Cookie` and `Content-Language`. Hand-typed context (no `@cloudflare/workers-types`), no
  new dependency, no adapter; the build stays static.
- Head (`Layout.astro`): the redirect script, hreflang alternates and `og:locale:alternate` removed; canonical and
  `og:url` are the unprefixed URL on the Spanish build too (`publicPath()` in `i18n.ts`).
- Header switch: `<button>` that sets the `lang` cookie and reloads the same URL (no `localStorage`); shown on the
  twinned pages (`hasTwin()`). Brand link and nav are unprefixed.
- Unprefixed links: Spanish Vault card / plan buttons (`/vault/join`), web form landing (`/welcome?source=`),
  «No thanks» (`/`), 404 home link. `/guia/` and `/r/` untouched.
- 404: renders its language at build time; `src/pages/es/404.astro` is the Spanish one (Spanish header/footer).
- Sitemap: `i18n` option removed, `/es/` URLs filtered out → only `https://srperera.com/`.
- AGENTS.md, README, protocol rule 9, PRODUCT, DECISIONS (agent details) describe the new i18n.

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (9 pages incl. `es/404`,
  sitemap written; built heads: canonical unprefixed on `es/*`, no `hreflang`, no `/es` href anywhere).
- `npx wrangler@4 pages dev dist` (:8811), curl: `/`, `/welcome/`, `/vault/join/` with `es-ES` → Spanish
  (`lang="es"`, `Content-Language: es`); `fr-FR`, `de`, no header → English; `es-ES` + `lang=en` → English;
  `en-US` + `lang=es` → Spanish; `/welcome/?source=web` es → Spanish; `/es/welcome/`, `/es/`, `/es`,
  `/es/vault/join?from=welcome` → 301 unprefixed + `lang=es`; `/guia/x` (es/en) 200 Spanish, no Vary;
  `/r/playbook` 301 `/`; `/r/nope` 404 English build (client "post" message, unchanged); `/nope` es → 404
  Spanish, en → 404 English; `/favicon.svg`, `/sitemap-0.xml` untouched; ETag: same-language 304, cross-language
  200: pass.
- Playwright, contexts `es-ES` and `en-US` at 1280×800 and 375×812, `/`, `/welcome/?source=web`, `/vault/join/`:
  right language, URL without `/es/`, no `/es` hrefs, no horizontal overflow, switch on the header line (375: EN/ES
  between name and Subscribe). Switch on `/welcome/?source=web` flips the language at the same URL, sticks after
  reload and on `/`; cookie `lang` 365 days `Lax`. `/es/vault/join?from=welcome` lands on `/vault/join/?from=welcome`
  in Spanish. `/no-such-page` → 404 "Página no encontrada" for Spanish: pass.
- Console: only the pre-existing local-origin errors (Turnstile `400020`, CORS on `api.srperera.com/posts` from
  127.0.0.1) and the intended 404; none from this batch.
- Evidence: `logs/evidence/02-11/{home,welcome,join,welcome-switched}-{es-ES,en-US}-{1280,375}.png`.

Notes (before publishing):
- SEO cost accepted by Mario: crawlers send no `Accept-Language` → only English is indexed; no hreflang now.
- Cloudflare edge cache ignores `Vary` for HTML; Pages does not cache HTML at the edge by default, but a
  "Cache Everything" rule on srperera.com would serve one language to everyone — there must be none for HTML.
- The function runs on every request (no `_routes.json`); counts toward the Pages Functions free quota.
- `npm run preview` has no function: language checks need `wrangler pages dev`.

## 2026-10-28 — Sprint 02 / Batch 10 — Project screenshots in «Current projects» (SYS-01-B02)

Status: DONE (branch `cdev/sprint-02-batch-10`, cut from `cdev/sprint-02-batch-09` @ `b66cb1c`; not pushed)

Completed:
- `src/assets/projects/`: `baskion.png` and `compiss.png` (orchestrator's 1440×900 captures, browser scrollbar
  cropped → 1425×900, done with the `sharp` Astro already ships, from a temporary script outside the repo) and
  `cdev.png` (copy of `cdev-readme.png`, README header, 886×620). Sources stay in the workspace's `.playwright-mcp/`.
- `projects` in `site.ts` gains `image` (imported `ImageMetadata`); `site.es.ts` inherits it through the spread.
  `ui.projects.shot` = "Screenshot of" / "Captura de" for the `alt`.
- `Projects.astro`: the wordmark-on-gradient `.art` block is replaced by `<Image>` from `astro:assets` (`width` 800,
  `widths` 400/800, `sizes`, `loading="lazy"`), 16:10 `object-fit: cover` from the top, rule border, 12px radius.
  Link, text and CTA untouched. No new dependency.
- `AGENTS.md`: `src/assets/projects/` excluded from the "legacy, do not extend" note (the batch puts assets there).

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (8 pages, sitemap written).
- Generated images (webp): baskion 13.7 KB (400w) / 37.4 KB (800w); cdev 12.5 KB / 40.2 KB; compiss 9.5 KB /
  24.6 KB — all under 120 KB.
- Playwright on `astro preview` (:4341), 1280×800 and 375×812, `/` (context locale `en-US`) and `/es/`: the three
  cards show their screenshot (loaded, `alt` "Screenshot of …" / "Captura de …"), each image inside its card
  (337×210 at 1280, 278×174 at 375), no horizontal overflow; CTAs keep their hrefs; clicking them navigates to
  `https://baskioninnovation.com/`, `https://github.com/elmayii/cdev`, `https://compiss.es/`: pass.
- Console: only the pre-existing local-origin errors (CORS on `api.srperera.com/posts` from 127.0.0.1, Turnstile
  `400020` — Batch 05/08); none from this batch.
- Evidence: `logs/evidence/02-10/projects-{en,es}-{1280,375}.png`.

Notes:
- The browser in the evidence session is Spanish, so `/` redirects to `/es/` without an `en-US` locale (Batch 02
  head script; Batch 11 replaces it).
- Repo-side PNG sources are 309 KB / 67 KB / 492 KB (not shipped; only the webp derivatives are).

## 2026-10-28 — Sprint 02 / Batch 09 — Vault offer: `/welcome`, `/vault/join` and the welcome email (SYS-01-B02)

Status: BLOCKED — human gates: remote D1 migration, Worker redeploy, pasting the welcome email in Substack (branch
`cdev/sprint-02-batch-09`, cut from `cdev/sprint-02-batch-08` @ `a5e30c5`; not pushed)

Completed:
- Worker (`api/`, contract `sb-01-01`): `POST /lead` accepts optional `vault` (boolean). With `true`, the same batch
  that upserts the person runs `UPDATE people SET vault_waitlist_at = now WHERE … AND vault_waitlist_at IS NULL`; only
  when that changed a row is the Spanish confirmation (`vaultEmail()` in `lead.ts`, subject "Estás en la lista del
  Vault", text + HTML, reply to unsubscribe) sent; never a guide email. `sent` = confirmation sent. Same auth,
  validation and answers as `/lead`. `schema.sql` has the column; migration `api/migrations/0001_vault_waitlist.sql`.
- `pricing` = `{ monthly: 10, yearly: 96, currency: '€' }` (old `$` intro values gone; unused `Vault.astro` updated).
- `/welcome` + `/es/welcome`: "You're in" (Batch 05 copy) → offer card (what it is, 3 benefits, "opening soon" note,
  both prices with "Join the Vault →" to `/vault/join`) → what's inside by kind (skills and packs · the connector ·
  the full guides) → prices again → FAQ (what you get · free posts keep coming · cancel) → "No thanks, I'll stay
  free" to `/` (`/es/`). Fixed the missing space in the lede ("opened.No new tab?").
- `/vault/join` + `/es/vault/join` (noindex, out of the sitemap, hreflang twins): hero → how it works (3 steps) →
  what's inside → `#join` (title, "not open yet" text, waitlist form, both prices) → FAQ ("When does it open?" + the
  three above). `?from=welcome` scrolls to `#join` once the fonts are ready. Waitlist form = `SubscribeForm` with
  `vault` (email + consent + Turnstile → `POST /lead` `{source: web, vault: true}`, confirmation in place).
- Shared pieces: `VaultPlans.astro`, `VaultInside.astro`, `VaultFaq.astro`. Copy in `ui.offer` / `ui.join`
  (`site.ts` + `site.es.ts`). README routes and launch checklist updated.
- Substack welcome email (Spanish): `docs/develop/reports/sprint-02-batch-09-welcome-email.txt`, link
  `https://srperera.com/vault/join?from=welcome`.

Copy worded by the agent (Mario reviews; all in `ui.offer` / `ui.join` of `src/data/site.ts` and `site.es.ts`):
- Offer: "The posts show you how. The Vault gives you the result." / "Los posts te enseñan cómo. El Vault te da el
  resultado."; benefits "Take the finished piece, not the tutorial." · "Your AI sets it up with you, for your
  business." · "New pieces arrive as the posts come out." (ES mirrors); "Opening soon…" note; plans "One price.
  Everything inside." / "Un precio. Todo dentro.", "For individuals. Cancel anytime."
- Inside: "Skills and packs" · "The connector" (Claude or ChatGPT, as the old Vault copy) · "The full guides" (PDF
  with every prompt).
- FAQ answers, including "Cancel anytime… You keep access until the end of the period you paid for." (a promise for
  when Stripe exists — confirm it).
- Join: hero "Get the services I build in my posts. Ready, and connected to your AI." / "Los servicios que construyo
  en mis posts. Listos y conectados a tu IA."; steps Connect · Pick a piece · Your AI sets it up; button "Join the
  list" / "Únete a la lista"; success "You're on the list. I've sent you a confirmation email." / repeat "You're
  already on the list…".
- Confirmation email (ES) in `api/src/lead.ts` `vaultEmail()`; welcome email in the reports file above.

Verification:
- `node --test "api/**/*.test.ts"`: pass (11/11; new: vault flag parsing, confirmation content without a guide link).
- `npx tsc -p api`: pass. `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass
  (8 pages, sitemap only `/` and `/es/`). `npx wrangler@4 deploy --dry-run`: pass (EMAIL, DB, WEB_LIMIT, var).
- Local D1: pre-Batch-09 schema (from git) then the migration with `--local` → `people` gains `vault_waitlist_at`: pass.
- Local Worker (`wrangler dev --local` on :8791, temporary gitignored `api/.dev.vars` with the public always-pass
  Turnstile secret, removed afterwards): `vault: true` → 200 `{sent:true}`, date set, one simulated "Estás en la lista
  del Vault" email; second request → 200 `{sent:false}`, same date, no email; `vault` + `keyword` → confirmation only,
  no guide; `vault: "yes"` → 400 `invalid_body`; no Turnstile → 403; plain guide request unchanged ("Tu guía:
  playbook", date null): pass.
- Playwright on `astro preview` (:4331, build with the Turnstile test key, API routed to the local Worker), 1280×800
  and 375×812, `/welcome`, `/es/welcome`, `/vault/join`, `/es/vault/join`: order as planned; 10 € and 96 € on every
  price block; no pack names (PLAYBOOK/RADAR absent); plan buttons → `/vault/join` (`/es/vault/join`); "No thanks" →
  `/`; `?from=welcome` lands with `#join` at 16px from the top (all four); waitlist errors (bad email, no consent)
  in place; valid submit → `POST /lead {…, vault: true}` 200 and the success text, rows in local D1; a repeat shows
  "already on the list"; no horizontal scroll; console: no errors or warnings: pass. First run found the `#join`
  scroll landing short at 1280 (font reflow) and the EN button wrapping at 375; both fixed and re-checked.
- Evidence: `logs/evidence/02-09/{welcome,es-welcome,vault-join,es-vault-join}-{1280,375}.png`,
  `join{,-es}-{1280,375}-{from-welcome,error,sent}.png`.

Not run (live, after the human's steps): live waitlist submit (Batch 06 time, real Turnstile) setting
`vault_waitlist_at` in the real D1 and the confirmation reaching the inbox; the welcome email arriving from Substack.

Blockers (minimum human decision), in this order:
1. Migration on the real D1 (from `api/`): `npx wrangler@4 d1 execute srperera --remote --file migrations/0001_vault_waitlist.sql`
2. Redeploy the Worker (also carries Batch 08): `npx wrangler@4 deploy --config "C:/CodeWork/Nuevo Portfolio/landing/portfolio/api/wrangler.jsonc"`
3. Paste the welcome email from `docs/develop/reports/sprint-02-batch-09-welcome-email.txt` in Substack (Settings →
   Emails → welcome email for free subscribers).

Next:
- After 1–3: the live checks above; then Batch 10.

## 2026-10-28 — Sprint 02 / Batch 08 — «Let's talk» form and `POST /contact` (SYS-01-B02)

Status: BLOCKED — human gate: Worker redeploy (branch `cdev/sprint-02-batch-08`, cut from `cdev/sprint-02-batch-07` @ `acfb789`; not pushed)

Completed:
- Worker `POST /contact` (`api/src/index.ts`; pure logic `parseContact` / `contactEmail` in `api/src/lead.ts`, contract
  `sb-01-01`): `{name, email, topic, message, turnstile}`, validation before auth (400 `invalid_body` /
  `invalid_email`), no token → 403, shared per-IP `WEB_LIMIT` → 429, Turnstile → 403, one plain-text email from
  `guides@mail.srperera.com` to `hello@srperera.com`, `replyTo` = visitor, subject `Let's talk · <topic> · <name>`;
  200 `{ok:true}`; other methods 405; preflight 204; CORS only `https://srperera.com`. Nothing stored. Send failure →
  502 `send_failed` (DECISIONS). The Turnstile + limit block is now one `webGate` shared with `/lead` (same order).
- `GET /posts`: an empty or failed answer is never cached and goes out with `Cache-Control: no-store`; each cold
  fetch logs `posts_upstream` (status, Substack's `cf-cache-status`/`age`, raw and mapped counts).
- «Let's talk» (`LetsTalk.astro`, `#work`, last before the footer, `/` and `/es/`): left eyebrow, title, topics text,
  "Prefer email?" + `hello@srperera.com`; right name + email, "What's this about?" select (Baskion · harness (CDev) ·
  other), message, Turnstile, "Send it →". Errors in place (client checks + 400/403/429/other), success replaces the
  form. Copy in `ui.talk` (`site.ts` + `site.es.ts`). README and DECISIONS updated.

`/posts` root cause (evidence, 2026-10-28 18:13–18:40 UTC):
- The `200 []` seen after the Batch 05 deploy carried `Cache-Control: public, max-age=900` with no `CF-Cache-Status`:
  that is a **cold** answer, i.e. the Worker's own fetch to Substack's archive came back as a list `toPosts` mapped to
  nothing, and the old code then cached that empty list for 15 min (cache hits carry `CF-Cache-Status: HIT`, `Age` and
  the zone's `max-age=14400`, seen in this run's poll). So the Worker bug is "an empty upstream answer is cached";
  the trigger is upstream.
- Not reproducible today: ~25 min of minute-by-minute live polling (two cold Worker fetches at 18:13:09 and 18:28:43,
  `wrangler tail` attached, version `15ef985c`) and 10+ direct archive calls with Worker-like headers all returned the
  post. Substack's archive is edge-cached per colo for seconds (`CF-Cache-Status: HIT`, `Age` 0–16,
  `Cache-Control: no-cache`, `Vary: Accept-Encoding`), so a long-lived stale copy on their side is ruled out; the post
  is `hidden: true` / `only_subscribers`, the only unusual fields. Why Substack answered empty at those moments is
  **not proven**. The new `posts_upstream` log tells `raw: 0` (Substack sent nothing) from `raw > 0, mapped: 0` (our
  mapper dropped it) on the next occurrence.
- `wrangler dev --remote` probe (to see Substack's answer from Cloudflare's network) hung in this environment (no
  response in 45 s) — not-run. Workers Logs history via the Cloudflare API: not-run (token lacks
  `workers-observability`).

Copy worded by the agent (Mario reviews; EN / ES):
- Topics text: "Baskion and its business lines, a harness so your development team works together on one method
  (CDev), or anything else about what I do." / "Baskion y sus líneas de negocio, un harness para que tu equipo de
  desarrollo trabaje junto con un mismo método (CDev), o cualquier otra cosa sobre lo que hago."
- "Prefer email?" / "¿Prefieres escribir un email?"; fields "Name" / "Nombre", "Email", "What's this about?" / "¿De qué
  se trata?", "Tell me a bit more" / "Cuéntame un poco más"; button "Send it →" / "Enviar →".
- Options: "Baskion and its business lines" / "Baskion y sus líneas de negocio"; "A harness for your dev team (CDev)" /
  "Un harness para tu equipo de desarrollo (CDev)"; "Something else" / "Otra cosa".
- Success: "Sent. I'll reply from hello@srperera.com." / "Enviado. Te responderé desde hello@srperera.com." (no reply
  time promised). Errors: name/email/topic/message prompts, and "It didn't go through. Try again in a minute, or write to
  hello@srperera.com." / "No se ha podido enviar. Inténtalo en un minuto o escribe a hello@srperera.com."
- Email to hello@ (internal, English): `From: <name> <email>`, `Topic: <label>`, the message, footer "Sent from the
  «Let's talk» form on srperera.com. Reply to answer."

Verification:
- `node --test "api/**/*.test.ts"`: pass (10/10, 3 new contact tests). `npx tsc -p api`: pass.
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (6 pages, sitemap).
- `npx wrangler@4 deploy --dry-run`: pass (EMAIL, DB, WEB_LIMIT, var).
- Local Worker (`wrangler dev --local`, gitignored `api/.dev.vars` with the public always-pass Turnstile secret and
  `TURNSTILE_HOSTNAMES=example.com`, email simulated): valid body → 200 `{ok:true}` + simulated email `From: "Mario
  Perera" <guides@mail.srperera.com>`, `To: hello@srperera.com`, `Subject: Let's talk · Team harness (CDev) · Ana
  Test`, text with the visitor and message: pass. `replyTo` is passed in code but the simulator does not print it
  (same as Batch 04) — checked live in Gmail after the deploy. Bad email → 400 `invalid_email`; bad topic / not JSON →
  400 `invalid_body`; no Turnstile → 403; sixth request from one IP in a minute → 429; `GET /contact` → 405; preflight
  204 with ACAO for srperera.com, none for a foreign origin; `/lead` unchanged (400 / 403): pass.
- `/posts` local: real archive → 200 cached `max-age=900`; archive forced empty (temporary `offset=50`, reverted) → 200
  `[]`, `Cache-Control: no-store`, and a second call fetched Substack again (two `posts_upstream raw: 0` lines): pass.
- Playwright on `npm run preview` (build with the Turnstile test site key), `/` and `/es/` at 1280×800 and 375×812, API
  routed to the local Worker: «Let's talk» is the last section before the footer; select has the three topics; errors
  in place step by step (name → email → topic → message); a submit reaches the API (`POST /contact 200`) and shows the
  success state; mocked 403 / 429 / 502 show their messages; no horizontal scroll; console: no errors or warnings in the
  flow (only the mocked failures' resource errors): pass. A first 375 run showed the 300px Turnstile widget sticking out
  of the card; fixed with narrower card padding on phones and re-checked.
- Evidence: `logs/evidence/02-08/talk-{en,es}-{1280,375}{,-error,-sent}.png`, `talk-en-1280-api-error.png`.

Not run (live, after the redeploy): live `GET /posts` on repeated cold calls; live `POST /contact` without Turnstile →
403 and preflight; one real message from the live form reaching Gmail (Batch 06 time, real Turnstile).

Blockers (minimum human decision):
- Redeploy the Worker: `npx wrangler@4 deploy --config "C:/CodeWork/Nuevo Portfolio/landing/portfolio/api/wrangler.jsonc"`.

Next:
- After the redeploy: the live checks above; then Batch 09.

## 2026-10-28 — Sprint 02 / Batch 07 — Home rebuilt in the new order (SYS-01-B02)

Status: DONE (branch `cdev/sprint-02-batch-07`, cut from `cdev/sprint-02-batch-06` @ `fb56cd6`; not pushed)

Completed:
- Home order, `/` and `/es/`: Hero (copy unchanged, form, consent) → `VaultCard` (`#vault`, "My AI
  systems, set up by your AI.", "Join the Vault →" to `/vault/join`, `/es/vault/join` in Spanish) →
  `LatestCut` (`#read`) → `Projects` (`#built`) → `About` (`ui.about` + mark, moved out of
  `WorkWithMe`) → `LetsTalk` (`#work`, title + `hello@srperera.com`; form in Batch 08) → footer.
- «The latest cut»: left the newest post's `cover`, else `/favicon.svg` (struck-through SaaS mark) on
  `--blue-tint`; right "Contents": number, `NEW` tag on the first, title, date, "Read →", one link per
  post to Substack. Hidden while `/posts` is empty or fails (same script pattern as the old Latest).
- Projects: Baskion · CDev · Compiss cards (wordmark on a soft brand gradient, one line, dark button),
  data in `projects` (`site.ts` + `site.es.ts`); "See my GitHub →" kept.
- Off the home (files stay): `HowItWorks`, `Series`, `Builds`, `WorkWithMe`. "Follow me" not built.
- Footer socials as inline SVG icons (Simple Icons paths copied from the installed `react-icons/si`,
  no import, no new dependency), `aria-label` = network name, 44px targets.
- Header: Read `#read` · Projects `#built` · Vault `#vault` · Work with me `#work` (all anchors kept).
- Shared classes `.eyebrow-rule` and `.display-title` in `global.css`. README, PRODUCT.md, AGENTS.md
  (`projects` export) updated.

Copy worded by the agent (Mario reviews; EN / ES):
- Vault card text: "The skills and packs from my videos, connected to your AI. Tell it what your
  business does and it sets them up with you." / "Las skills y los packs de mis vídeos, conectados a tu
  IA. Cuéntale a qué se dedica tu negocio y los monta contigo." (from DECISIONS 2026-10-28 + the old
  Vault lede). Spanish headline: "Mis sistemas de IA, montados por tu IA." Eyebrow reuses "The Vault ·
  for members" / "El Vault · para miembros" (ES new).
- «The latest cut» ES title "Lo último."; eyebrow "From the newsletter" / "De la newsletter";
  "Contents" / "Contenido"; "New" / "Nuevo".
- Projects eyebrow "Projects" / "Proyectos"; ES title "Proyectos en los que trabajo ahora."
- Project lines (taken from each project's own site/README, translated where needed): Baskion "Cloud,
  AI and product projects that make your company more efficient." (baskioninnovation.com meta); CDev
  "Coding agents work in sessions. CDev turns those sessions into continuous development." (repo
  README); Compiss "Find a room by compatibility, list one for free or hand over its management."
  (compiss.es meta, ES original). Buttons "Visit Baskion" / "See it on GitHub" / "Visit Compiss" and
  their ES versions.
- «Let's talk»: eyebrow "Get in touch" / "Escríbeme", ES title "Hablemos.".

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (6 pages,
  sitemap written).
- `/posts` source: the live `https://api.srperera.com/posts` answered `200 []` at run time (the
  cached-empty case noted in Batch 05; Substack's archive itself lists the post), so the section was
  correctly hidden; evidence ran against the **local Worker** (`npx wrangler@4 dev --local`, real
  Substack upstream) → the example post, `cover: null`. Playwright routed the page's `/posts` to it,
  adding CORS for the local origin.
- Playwright on `npm run preview` (build with the always-pass Turnstile test key, as in Batch 05),
  `/` and `/es/` at 1280×800 and 375×812: pass — section order hero → vault → read → built → about →
  work → footer; no HowItWorks/series/Builds/doors text; Vault button `/vault/join` (`/es/vault/join`;
  404 on the preview until Batch 09, expected); latest cut shows `01 · NEW · Convierte una tarea
  repetitiva en una skill de Claude · OCT 27, 2026 · Read →` with the fallback mark, and clicking it
  opens `https://srperera.substack.com/p/convierte-una-tarea-repetitiva-en`; projects Baskion
  `baskioninnovation.com` · CDev `github.com/elmayii/cdev` · Compiss `compiss.es`; six footer icons
  with accessible names; every header anchor resolves to a section (click on Read lands at top 0); no
  horizontal scroll at either width.
- Console: no errors on `/` and `/es/` with the test key; only the expected 404 of `/vault/join`. With
  the real key on 127.0.0.1 the known Turnstile `400020` appears (pre-existing, Batch 05).
- Evidence: `logs/evidence/02-07/home-{en,es}-{1280,375}{,-full}.png`.

Not run: live `/posts` with a non-empty answer on the real domain (Batch 06, after publishing).

Known:
- Live `GET /posts` returned `[]` again today: the Worker caches an empty success for 15 min (and the
  zone stretches it to 4 h). Follow-up for the Worker (not this batch): do not cache an empty list.
- `#read` points at a hidden section while `/posts` is empty.

Next:
- Batch 08 («Let's talk» form + `POST /contact`).

## 2026-10-28 — Sprint 02 re-planned: landing corrections before publishing (SYS-01-B02)

Status: PLANNED

Completed:
- New Batches 07 (home rebuilt), 08 («Let's talk» + `POST /contact`) and 09 (Vault offer:
  `/welcome`, `/vault/join` waitlist, Substack welcome email), all `PENDING`, System Reference
  SYS-01-B02, contract `sb-01-01` extended in the workspace. Batch 06 now runs after 09: the human
  holds publishing (DECISIONS 2026-10-28).

Next:
- `/cdev` on Batch 07, branched from `cdev/sprint-02-batch-06`. Batches 08 and 09 end with a
  human-run redeploy (09 also a human-run D1 migration).

## 2026-10-28 — Sprint 02 / Batch 06 — Publish the new site on srperera.com (SYS-01-B02)

Status: BLOCKED (branch `cdev/sprint-02-batch-06`, cut from `cdev/sprint-02-batch-02` @ `67fb555`) — the
ungated part is done; the rest is push/merge, the human's gate.

Root cause of the red Pages previews (read-only API read of project `portfolio2-0`, deployments
`96f2f62d` @ `bde6194` and `e3514e34` @ `f9cb7c2`, both `feat/saas-killing-world-alt2`, both Failure):
```
Detected the following tools from environment: npm@10.9.2, nodejs@22.16.0
npm warn EBADENGINE   package: 'astro@7.4.0',
npm warn EBADENGINE   required: { node: '>=22.22.0', npm: '>=9.6.5', pnpm: '>=7.1.0' },
Node.js v22.16.0 is not supported by Astro!
Please upgrade Node.js to a supported version: ">=22.22.0"
Failed: build command exited with code: 1
```
Project settings (read, not changed): build image v3, `npm run build` → `dist`, no `NODE_VERSION` env var in
preview or production. The last green alt2 preview (`82ad8fd1` @ `130c03f`) was still Astro 5 (3 pages).

Completed:
- `.node-version` = `24.14.0` at the root (the file Pages v3 reads; it ignores `package.json` `engines`).
  Exact local version, so the local build is the Pages build. DECISIONS 2026-10-28.
- History check: `origin/main` (`edbbc89`), local `main` (`a0a16fc`, 2 behind `origin/main`) and
  `feat/saas-killing-world-alt2` (local `f065ddb`, origin `bde6194`) are all ancestors of this branch, so every
  merge below is a fast-forward — no conflicts possible. The 2 commits `origin/main` has over local `main`
  (`a550f6c` pdf update, `edbbc89` merge PR #5 `language`) are already in this line.

Verification:
- `npm ci` (Node 24.14.0): pass.
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints).
- `npm run build`: pass (6 pages, sitemap created, no integration error).
- Green Pages preview URL: not-run (needs the push, a human gate).
- Playwright evidence: not-run (no UI change in this batch; the review happens on the preview).
- Live check on srperera.com: not-run (after the human publishes).

Publishing checklist — each step only with the human's OK at that moment, in this order:
1. Push the batch branch to get a preview (Pages builds every branch):
   `git push origin cdev/sprint-02-batch-06`
   → preview at `https://cdev-sprint-02-batch-06.portfolio2-0-dqp.pages.dev` (branch alias; the per-deploy URL
   is in `npx wrangler@4 pages deployment list --project-name portfolio2-0`). Expect the log to show
   `nodejs@24.14.0` and `Success: Your site was deployed!`.
2. Spanish review on that preview (list below). On the preview the form and the "Latest" section cannot work:
   the API only allows the origin `https://srperera.com` (CORS) — check them on step 5.
3. Fast-forward the line and push it:
   `git checkout feat/saas-killing-world-alt2 && git merge --ff-only cdev/sprint-02-batch-06 && git push origin feat/saas-killing-world-alt2`
4. Publish: fast-forward `main` and push it (Pages deploys `main` to srperera.com):
   `git checkout main && git merge --ff-only cdev/sprint-02-batch-06 && git push origin main`
5. Live check (agent, after step 4): title and no `Astro v5.9.3` generator on srperera.com, `/es/` for a
   Spanish browser, socials as in `sb-01-02`, Latest list loads; the human submits the real form → 200 and a
   `people` row with `source=web` in D1.

Spanish review list for the human (on the step-1 preview):
- `/es/` — every section reads naturally; prices and names unchanged; the ES/EN switch goes to `/`.
- `/es/welcome/?source=hero` — Spanish thank-you copy; the switch keeps the query on `/welcome/?source=hero`.
- `/guia/<palabra>` (e.g. `/guia/prueba`) — Spanish header and footer, links point to `/es/`.
- `/es/<anything>` (e.g. `/es/nada`) — "Página no encontrada" with a link to `/es/`, HTTP 404.
- ES/EN switch — from `/` to `/es/` and back; after choosing, a reload keeps the choice; a Spanish browser on a
  first visit to `/` lands on `/es/`.

Blockers:
- Human OKs for steps 1, 3 and 4 (push / merge). Nothing in Cloudflare settings needs changing.

## 2026-10-28 — Sprint 02 / Batch 02 — Spanish version (SYS-01-B02)

Status: DONE (branch `cdev/sprint-02-batch-02`, cut from `cdev/sprint-02-batch-05` @ `9f534aa`)

Completed:
- Astro i18n (`en` default at the root, `es` under `/es/`); `/es/` and `/es/welcome/` render the same
  pages as `/` and `/welcome/`, copy picked by `Astro.currentLocale` via `src/data/i18n.ts`.
- Component copy moved into `src/data/site.ts` (`ui`, `doors`); `src/data/site.es.ts` mirrors every export
  in Spanish (translation of the approved English copy, no new claims; names and prices untouched).
- Head: `lang`, `og:locale` (+ `og:locale:alternate`), `hreflang` en/es/x-default on twinned pages; first-visit
  inline script (Spanish browser → `/es/…`, stored choice wins both ways, query/hash kept).
- Header `ES`/`EN` switch (stores `localStorage.lang`), visible at every width; phone spacing tightened.
- `/guia/<palabra>` header and footer now Spanish (links to `/es/`); 404 shows "Página no encontrada" + `/es/`
  link under `/es/…`, keeps "Este post no existe" under `/r/` and HTTP 404.
- Spanish web form: Spanish label, placeholder, button, consent and errors; Turnstile `data-language="es"`;
  lands on `/es/welcome?source=<source>`; `source` values and the API call unchanged.
- Sitemap: `/` and `/es/` with `xhtml:link` alternates; `/welcome`, `/es/welcome`, `/guia`, 404 out.
- Docs: README routes + Before launch, DECISIONS, PRODUCT, protocol rule 9, AGENTS.md copy bullet.

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 hints — all in legacy `src/components/*.tsx`).
- `npm run build`: pass (6 pages; sitemap created, no integration error).
- Route parity EN/ES: pass — DOM skeleton of `/` vs `/es/` identical (158 elements), `/welcome/` vs
  `/es/welcome/` identical (30); no English UI string left in the Spanish HTML (grep).
- EN regression: pass — visible text of `/`, `/welcome`, `/404`, `/guia` diffed against a build of `9f534aa`:
  only the added switch, the head script and the intended `/guia` header/footer and 404 changes differ.
- Language detection (Playwright, `npx wrangler@4 pages dev dist`): pass — `es-ES` browser: `/` → `/es/`,
  `/welcome/?source=hero` → `/es/welcome/?source=hero`, `/guia/prueba` stays; `en-US` browser: `/` stays,
  `/es/` stays (no bounce).
- Language switch at 1280 and 375: pass — `/es/` → `/` stores `en`, then `/es/` → `/`; `/` → `/es/` stores
  `es`, then `/` → `/es/`. Header (wordmark, switch, Subscribe/Suscríbete) on one line at 375–1280 in both
  languages, no horizontal scroll; at 340px it wraps (as `/guia`, without switch, does).
- Spanish form at 375: pass — invalid → "Escribe un email válido."; no consent → "Marca la casilla para que
  pueda escribirte."; valid (`/lead` stubbed 200, test Turnstile key) → `/es/welcome/?source=hero`,
  `optin_email` stored, Substack tab `…/subscribe?email=…`.
- Latest on `/es/` (`/posts` stubbed): pass — date `27 OCT 2026`, CTA "Leer →".
- Sitemap: pass — `dist/sitemap-0.xml` = `/` and `/es/`, each with en/es `xhtml:link`.
- hreflang/lang/og:locale (built HTML): pass — `/`, `/es/`, `/welcome/`, `/es/welcome/` carry en/es/x-default
  matching the canonical (trailing slash); `/guia` `lang="es"`, no hreflang; 404 no hreflang.
- `_redirects`/404 via pages dev: pass — `/`, `/es/`, `/welcome/`, `/es/welcome/`, `/guia/prueba` 200; `/es`,
  `/welcome`, `/es/welcome` 308 to the slash form (query kept); `/r/playbook` 301 → `/`; `/r/nope`, `/es/nope`,
  `/nope`, `/es/guia/x` 404 with "Este post no existe" / "Página no encontrada" / "Page not found".
- Console: no errors except the expected 404 document loads on the 404 checks; no warnings.
- Evidence: `logs/evidence/02-02/` — `{home,welcome}-{en,es}-{1280,375}.png`, `guia-*`, `404-{en,es,post}-*`,
  `form-es-error-375.png`, `welcome-es-after-form-375.png`, `switch-to-en-375.png`, `switch-to-es-1280.png`.

Not run: the real `/lead` with the Spanish form (stubbed 200; the API path is unchanged since Batch 05).

Open questions for Mario (review on the preview, Batch 06 gate):
- Spanish copy as a whole, especially "Bienvenido al SaaS-Killing World" (gendered), eyebrows "Pruebas" and
  "Suscripción", and "Growth Partner con Baskion".
- Series names stay English (`SaaS Kill #N`, `Don't pay for this`, `Boring Apps #N`, `AI Money Radar`):
  translate any of them for `/es/`?
- On the 404 under `/es/…` the header and footer stay English (one 404 file for every language).

Next: Batch 06 (Mario's review of the Spanish preview, then publish).

## 2026-10-28 — Sprint 02 / Batch 05 — closed: live `GET /posts` (SYS-01-B02)

Status: DONE

Completed:
- The human redeployed the Worker himself (`npx wrangler@4 deploy` from `api/`, version
  `15ef985c-bd9f-41c2-aa19-137d07f436c4`, trigger `api.srperera.com` custom domain). The agent
  re-ran the live checks; SPRINTS Batch 05 → DONE; README "Before launch" line updated.

Verification (live, re-run by the agent after the deploy):
- `GET https://api.srperera.com/posts` with `Origin: https://srperera.com`: 200,
  `Access-Control-Allow-Origin: https://srperera.com`, `Vary: Origin`, `CF-Cache-Status: HIT`, body =
  the example post (`Convierte una tarea repetitiva en una skill de Claude`,
  `https://srperera.substack.com/p/convierte-una-tarea-repetitiva-en`, `cover: null`): pass.
- Foreign origin → no `Access-Control-Allow-Origin`; `POST /posts` → 405: pass.
- `/lead` no regression: no auth → 403 `forbidden`; `"email":"nope"` → 400 `invalid_email`;
  `OPTIONS /lead` → 204: pass.
- Playwright on the local Pages preview, `/posts` answered by the **live** Worker (fetched
  server-side, CORS header added for localhost), 1280×800 and 375×812: Latest shows the example post
  (OCT 27, 2026 · title · Read →) and the card opens the Substack post: pass. Evidence:
  `logs/evidence/02-05/home-latest-live-{1280,375}.png`.
- Every other acceptance item: as in the two entries below (check, build, form + widget + consent,
  real-API 403 with the test key, `/guia/prueba`, no Vault, `/r/playbook` → `/`, 404 screens,
  `/welcome` copy).

Known (no code change in this batch):
- The first live request right after the deploy (seen by the workspace orchestrator) answered
  `200 []` with `Cache-Control: public, max-age=900`: the success path cached an empty list (Substack
  answered with no posts or the edge fetch momentarily returned nothing); minutes later the post was
  there. The Worker's edge fetch to Substack was confirmed with `wrangler dev --remote`. Possible
  follow-up: do not cache an empty list.
- Live responses now carry `Cache-Control: public, max-age=14400` instead of the Worker's 900, which
  looks like a zone-level Browser Cache TTL override on `api.srperera.com`. Browsers may keep
  `/posts` up to 4 h; worth checking in the Cloudflare dashboard (Caching → Browser Cache TTL →
  "Respect existing headers") — a human setting.
- Still open (not blocking): Turnstile `400020` seen with the real key on `127.0.0.1` — watch the
  live widget in Batch 06; `/guia` header/footer English until Batch 02.

## 2026-10-28 — Sprint 02 / Batch 05 — resume: 404 screen, /welcome copy, redeploy attempt (SYS-01-B02)

Status: BLOCKED — the Worker redeploy (`GET /posts` live) was approved by the human (relayed by the
workspace coordinator) but the agent's permission system refused `npx wrangler@4 deploy`
("Production Deploy"). Not worked around. Everything else in the batch passes.

Completed:
- `src/pages/404.astro` (human decision 2026-10-28): HTTP 404 for unknown paths; under `/r/` it
  shows «Este post no existe» (Spanish, `lang="es"`) with «Ir a la página de inicio →»; elsewhere
  "Page not found" + "Go to the home page →". noindex, out of the sitemap.
- `/welcome` lede: "One last step: confirm your subscription in the Substack tab that just opened.
  No new tab? Subscribe on Substack." (link `https://srperera.substack.com/subscribe`).
- SPRINTS (acceptance items added, dated, citing Mario), DECISIONS, README, PRODUCT.

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 legacy hints). `npm run build`: pass (`/`,
  `/welcome`, `/guia`, `/404.html`; sitemap only `/`).
- `npx wrangler@4 pages dev dist` (temporary `/r/ejemplo` line added to `dist/_redirects` only, not
  committed): `/` 200 · `/welcome/` 200 · `/guia/prueba` 200 · `/r/noexiste` **404** ·
  `/r/ejemplo` 302 → the Substack post · `/r/playbook` 301 → `/` · `/otra-cosa` 404 · `/r/` 404: pass.
- Playwright 1280×800 / 375×812: `/r/noexiste` 404, Spanish h1 and title, link to `/` works;
  `/otra-cosa` 404 "Page not found"; `/welcome` new copy; no horizontal scroll: pass. Evidence:
  `logs/evidence/02-05/{r404,404,welcome}-{1280,375}.png`.
- Console: Turnstile `400020` errors when the real site key renders on `127.0.0.1` (expected off
  srperera.com; the real widget is checked live in Batch 06 — watch for this code there).
- Worker redeploy: **not-run** (refused by the permission system). Live `GET /posts`: **not-run**
  (still 404). Live `/lead` regression re-check: not-run (no redeploy happened; code unchanged).

Blocked on (human):
- From `api/`: `! npx wrangler@4 deploy` (or allow the agent to run it). Then:
  `curl -s -i -H "Origin: https://srperera.com" https://api.srperera.com/posts` → 200 with the
  example post, `Access-Control-Allow-Origin: https://srperera.com`, `Cache-Control: public, max-age=900`;
  `curl -s -X POST https://api.srperera.com/lead -H 'Content-Type: application/json' -d '{"email":"nobody@example.com","source":"web","consent":true}'` → 403;
  same with `"email":"nope"` → 400 `invalid_email`.

## 2026-10-28 — Sprint 02 / Batch 05 — Capture on the site (SYS-01-B02)

Status: BLOCKED — human gate: redeploy of the Worker for `GET /posts`. Everything else is done.
Branch `cdev/sprint-02-batch-05`, cut from `cdev/sprint-02-batch-01` (`0dcbab7`, unmerged).

Completed:
- Subscribe form (`SubscribeForm.astro`): consent checkbox + Turnstile widget (real site key
  `0x4AAAAAAFnzmA4SBYec9Uqi` in `site.ts`, `PUBLIC_TURNSTILE_SITE_KEY` override);
  `POST https://api.srperera.com/lead` `{email, source:'web', consent:true, turnstile}`; on `200` the
  Substack subscribe tab (pre-opened in the click) + `/welcome?source=`; messages for client checks and
  400 / 403 / 429 / network; widget reset after a failure (single-use tokens).
- `/guia/<palabra>` (`src/pages/guia/index.astro`, Spanish, noindex, `lang="es"`): same form with
  `guide`, `source:'tiktok'` + keyword from the URL, in-place "te lo he enviado"; `public/_redirects`
  rewrite `/guia/:palabra /guia/ 200`.
- `public/_redirects`: commented `/r/<palabra>` example; `/r/playbook / 301`; `src/pages/r/playbook.astro`
  removed (DECISIONS 2026-10-27).
- Worker `GET /posts` (`api/src/index.ts`, mapper `toPosts` in `api/src/lead.ts` + test): Substack
  archive JSON → `[{title, subtitle, url, date, cover}]` max 3, 15-min Cache API, `200 []` on any
  upstream failure, CORS only for `https://srperera.com` (existing wrapper); other methods 405.
- Latest section (`Series.astro`): static `latest` removed from `site.ts`; loads `/posts`, renders up
  to 3 cards (date · title · Read →) linking to the post; hidden when empty or unreachable.
- Vault hidden: `<Vault />` off the home, header link removed, `/welcome` keeps only the confirmation,
  meta description without the vault phrase. `Vault.astro` stays in the repo.
- README (routes, env, Before launch), PRODUCT clarity map, AGENTS architecture line, DECISIONS.

Verification:
- `node --test "api/**/*.test.ts"`: pass (7/7, new `posts` test).
- `npx tsc -p api`: pass (0 errors).
- `npm run check`: pass (0 errors, 0 warnings, 13 hints — legacy, none in touched files).
- `npm run build`: pass (3 pages: `/`, `/welcome`, `/guia`; sitemap lists only `/`); built HTML ships
  the real site key; no `href="#"`; no "vault"/"member" text.
- `npx wrangler@4 deploy --dry-run` (api/): pass (bindings unchanged, 7.83 KiB).
- Local Worker (`wrangler dev --local`): `GET /posts` → 200, the example post mapped, ACAO
  `https://srperera.com`, `Cache-Control: max-age=900`, 2nd call `CF-Cache-Status: HIT`; foreign
  origin → no ACAO; `POST /posts` → 405; `/lead` unchanged (400 `invalid_email`): pass.
- `_redirects` on `npx wrangler@4 pages dev dist`: `/r/playbook` → 301 `Location: /`;
  `/guia/prueba` → 200 Spanish page (`lang="es"`, noindex): pass.
- Playwright (build with the always-pass test key `1x00000000000000000000AA`, served by Pages dev),
  1280×800 and 375×812: widget + consent visible; invalid email and missing consent show their errors;
  a submit reached the **real** API → `403 {"ok":false,"error":"forbidden"}` (expected with the test
  key) and showed "The human check failed"; the blank tab closed. Stubbed `/lead` (labelled): 400 and
  429 messages; 200 → Substack tab at `/subscribe?email=…` + `/welcome/?source=hero`,
  `optin_email` stored. `/guia/prueba`: title "Tu guía: prueba", real API 403 with
  `{keyword:"prueba", source:"tiktok"}`, stubbed 200 → "Te lo he enviado…" / `sent:false` → "Ya te lo
  envié hoy…"; `/guia/` and `/guia/Mal%20Palabra` → form removed + message. Home: no Vault, nav
  Read · Builds · Work with me · Subscribe; Latest shows the example post (via the local Worker) and
  its card opens `https://srperera.substack.com/p/convierte-una-tarea-repetitiva-en`; `[]` or a
  failed fetch → hidden. `/r/playbook` → `/`. No horizontal scroll on any page: pass.
  Console: only the resource errors of the deliberately provoked 403/400/429 and one Turnstile
  `postMessage` origin warning from its own script on localhost.
  Evidence: `logs/evidence/02-05/` (home-hero/latest/full/form-403 1280, home-hero/full 375,
  guia 1280/375, guia-sent-375, welcome 1280/375).
- Live `GET https://api.srperera.com/posts`: **not-run** — answers 404 until the redeploy (gate).
  Until then the shipped Latest section stays hidden (by design).
- Live form 200 with the real Turnstile: not-run here by design (Batch 06 acceptance).

Blocked on (human gate):
- Redeploy the Worker so `GET /posts` goes live. From `api/`: `npx wrangler@4 deploy`. Then
  `curl -s -H "Origin: https://srperera.com" -i https://api.srperera.com/posts` → 200 with the post.

Open questions:
- `/welcome` lede still says "Your guide is on its way to your inbox", but a web sign-up has no
  keyword, so no guide email is sent. Keep it, or change it to point at the Substack tab?
- Header nav and footer on `/guia` are still English (Batch 02 translates).
- Unknown `/r/<palabra>` paths fall back to Pages' default (home with 200) until their line exists.

## 2026-10-28 — Sprint 02 / Batch 01 — Fill launch placeholders (SYS-01-B02)

Status: DONE

Completed:
- `site.ts` socials from contract `sb-01-02` (panel's real DB): TikTok, LinkedIn (panel URL
  replaces the old one), X, Substack; Instagram and GitHub unchanged. `site.substackUrl` =
  `https://srperera.substack.com` (`PUBLIC_SUBSTACK_URL` still overrides it). With it set, the
  subscribe form now also opens `https://srperera.substack.com/subscribe?email=…`.
- Hidden, not invented: reader count (`readers: ''`, hero line skipped), RADAR #1 and SAAS KILL #01
  latest cards (`href: ''`, filtered), `[NEXT PACK]` (empty key, filtered), the receipt's
  `[Next app you pay for] $[XX].00` line (removed from `Series.astro`).
- `/welcome`: Stripe links live in `site.ts` `checkout` (empty) and a plan without a link is not
  rendered, so the paid plans are hidden until the links exist; "Subscribe there" →
  `${site.substackUrl}/subscribe`. The rest of the offer stays for Batch 05 (Vault hiding).
- Batch 04 report: Turnstile site key recorded (separate docs commit on `cdev/sprint-02-batch-04`).

Verification:
- `npm run check`: pass (0 errors, 0 warnings, 13 hints, none in touched files).
- `npm run build`: pass (3 pages, sitemap created, no integration error).
- L2 `sb-01-02` (`GET 127.0.0.1:4400/api/state` vs `site.ts`): pass — 5/5 socials + `substackUrl` identical.
- Built HTML scan (`dist/**/*.html`): `href="#"` 0 on all 3 pages: pass. `[` in rendered text:
  only the two series formulas (`Stop paying for [app]. Build it in [time].`, `[Service] charges
  $X for [task]…`) — approved copy, fill-in templates, not placeholders.
- JSON-LD `sameAs` in built HTML: the 6 http URLs (Instagram, TikTok, LinkedIn, X, Substack,
  GitHub): pass. Footer links: same 6 on all pages: pass.
- Playwright on `npm run preview` (`/` and `/welcome`) at 1280×800 and 375×812: no `#` links, no
  horizontal scroll, latest shows only the PLAYBOOK card, packs PLAYBOOK + RADAR, no reader line,
  no plans on `/welcome`; invalid email shows the error; valid email lands on
  `/welcome?source=hero` and opens the Substack subscribe tab; console: no errors or warnings: pass.
  Evidence: `logs/evidence/02-01/{home,welcome}-{1280,375}.png`.

Known:
- Preview binds to `[::1]:4321` only on this machine; Playwright used `http://[::1]:4321/`.

Next:
- Batch 05 (capture on the site): replaces the static `latest`, hides the Vault.

## 2026-10-27 — Sprint 02 re-planned for SYS-01-B02 (site on srperera.com)

Status: PLANNED

Completed:
- Batch 01 and Batch 02 unblocked by the human's decisions (DECISIONS 2026-10-27); new Batch 05
  (capture on the site) and Batch 06 (publish). Order: 01 → 05 → 02 → 06. System Reference
  SYS-01-B02; contracts `sb-01-01` (API) and `sb-01-02` (panel data) in the workspace.

Next:
- `/cdev` on Batch 01. Batch 05's Turnstile part waits for the site key; Batch 06's merge and push
  wait for the human at the moment.

## 2026-10-27 — Sprint 02 / Batch 04 closed (SYS-01-B01)

Status: DONE

Completed:
- Live acceptance: the human ran the 200 path with `LEAD_SECRET` → `sent: true`; email in Gmail
  (Promotions tab, inbox), Spanish, guide link + Substack link + footer; reply goes to
  `hello@srperera.com` (human).

Verification:
- Live: 200 · 403 ×2 · 400 · 405 · 404 · CORS preflight · email received: pass.
- Live daily cap: not-run (local evidence rows 7–9 pass).

Known:
- Gmail files the guide email under Promotions. Improvement for SYS-01-B04: plainer, personal HTML.

Next:
- SYS-01-B02 (site on srperera.com) — planned in the workspace.

## 2026-10-27 — Sprint 02 / Batch 04 deployed on api.srperera.com (SYS-01-B01)

Status: BLOCKED (live 200 path waits for the human, who holds `LEAD_SECRET`)

Completed:
- Human created D1 (schema applied), the Turnstile widget and both secrets; `database_id` set.
- First deploy on route `srperera.com/api/*`: never fired (Pages answered 405/HTML). Human chose
  the Worker custom domain `api.srperera.com`; path `/lead`, CORS for `https://srperera.com`.
- Redeployed: version `37cd6319`, trigger `api.srperera.com (custom domain)`.

Verification:
- `node --test "api/**/*.test.ts"` 6/6 · `npx tsc -p api` · `npm run check` 0 errors: pass.
- Live: 403 without auth and with a wrong secret · 400 bad email · 405 GET · 404 other path ·
  preflight 204 with the allowed origin · site root 200 · D1 0 rows: pass.
- Live 200 with the header and the email in Gmail: not-run (human).

Next:
- Human runs step 7 of the report; then close Batch 04 DONE.

## 2026-10-27 — Sprint 02, Batch 04 — `/api/lead` capture Worker (SYS-01-B01)

Status: BLOCKED (code + local evidence done; live acceptance waits for the human deploy gates)

Completed:
- `api/` Worker `srperera-api`: `POST /api/lead` per the contract — validation, auth by
  `X-Lead-Secret` (constant-time) or Turnstile (siteverify + hostname check), per-IP limit on the
  web path, upsert `people` + row in `requests` in one D1 batch, max 3 guide emails per email +
  keyword per UTC day, Spanish text + HTML email from `Mario Perera <guides@mail.srperera.com>`,
  reply-to `hello@srperera.com`. Route `srperera.com/api/*`; the static site is untouched.
- Config verified against current Cloudflare docs (send_email `allowed_sender_addresses`,
  `ratelimits`, D1, `secrets.required`, Turnstile siteverify/test keys). `database_id` is a marked
  placeholder.
- Type gate solved without touching the root tsconfig: `api/tsconfig.json` + committed
  `wrangler types` output, gate `npx tsc -p api`; `astro check` also covers `api/` (DECISIONS).
- Defect found and fixed during runtime: workerd refused to start because the main module had
  non-handler named exports → pure logic moved to `api/src/lead.ts`.
- Report `docs/develop/reports/sprint-02-batch-04.md`: shapes, ManyChat call, local evidence
  table, the exact human commands in order. No secrets anywhere.

Files changed:
- `api/wrangler.jsonc`, `api/src/index.ts`, `api/src/lead.ts`, `api/src/lead.test.ts`,
  `api/schema.sql`, `api/tsconfig.json`, `api/worker-configuration.d.ts` (generated), `.gitignore`
  (`/api/.wrangler/`, `/api/.dev.vars*`), `docs/develop/reports/sprint-02-batch-04.md`,
  `docs/develop/SPRINTS.md`, `docs/develop/DECISIONS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification:
- npm ci: not-run (no dependency change)
- node --test "api/**/*.test.ts": pass — 6/6
- npx tsc -p api: pass — 0 errors
- npm run check: pass — 0 errors, 0 warnings, 13 hints (legacy)
- npm run build: pass — 3 pages, sitemap written
- npx wrangler@4 deploy --dry-run: pass — EMAIL (sender-restricted), DB, WEB_LIMIT, var
- local runtime (`wrangler dev --local`, local D1, simulated email, Turnstile test keys): pass —
  200 / `sent:false` on the 4th request / 400 / 403 (no header, wrong secret, failed Turnstile,
  hostname mismatch) / 429 on the 6th web request; 403/400 left no row (table in the report)
- Playwright evidence: not-run — no UI touched (the Worker has no page; curl is the evidence)
- live acceptance: not-run — waits for the human gates

Blockers (minimum human decision):
- Run, in order (report § Human actions): `d1 create srperera` (give the id), `d1 execute
  --remote --file schema.sql`, create the Turnstile widget (give the site key), `secret put
  LEAD_SECRET` + `TURNSTILE_SECRET`, `deploy`; then the live acceptance curls + Gmail check.

Next:
- After the deploy: put the `database_id` in `api/wrangler.jsonc`, run the live acceptance,
  record it here and close Batch 04 as DONE.

## 2026-10-26 — Sprint 02 / Batch 04 re-planned (SYS-01-B01)

Status: PLANNED

Completed:
- Batch 04 rewritten from `/api/subscribe` to the `/api/lead` capture Worker in `api/`; its
  blockers closed by the human (DECISIONS 2026-10-26). System Reference: SYS-01-B01, contract
  in the workspace `workspace/contracts/sb-01-01.md`.

Next:
- `/cdev` on Batch 04 from a `cdev/sprint-02-batch-04` branch. Deploy, D1 creation and secrets
  wait for the human at the moment.

## 2026-10-17 17:50 — Sprint 01 merged

Status: DONE

Completed:
- Human approved: `cdev/sprint-01-batch-01` + `cdev/sprint-01-batch-02` fast-forwarded into
  `feat/saas-killing-world-alt2` (`130c03f..f9cb7c2`) and pushed to origin.

Next:
- Sprint 02 batches stay BLOCKED on the inputs listed in the entry below; new batch branches
  are cut from `feat/saas-killing-world-alt2`.

## 2026-10-17 17:40 — Sprint 01 closed; Sprint 02 ACTIVE, all batches BLOCKED

Status: PAUSED

Completed:
- Sprint 01 DONE. Sprint 02 (launch readiness) promoted to ACTIVE with four batches, each
  BLOCKED on a named human input. Stripe and PostHog stay open questions (ABSENT).
- Plan exhausted inside DEFINED/PARTIAL: self-chosen order checked — (1) README "Before launch"
  items all wait on human values or gates; (2) no EN/ES parity yet; (3) gates green, every
  route has evidence, a11y basics pass; (4) next-phase ideas written as `PROPOSAL` in
  SPRINTS.md (hero photo weight, phone navigation, avatar reuse, OG image).

Blockers (minimum human decision each):
- Sprint 02 / Batch 01: real URLs for TikTok, X, Substack, RADAR #1; next episode title; next
  pack name + line.
- Sprint 02 / Batch 02: Spanish routing (`/es/` vs browser detection) + who approves the copy.
- Sprint 02 / Batch 03: approval to delete the legacy React code and its dependencies.
- Sprint 02 / Batch 04: email provider + hosting + approval for the adapter/server output.
- Merging `cdev/sprint-01-batch-01` and `cdev/sprint-01-batch-02` (stacked) into
  `feat/saas-killing-world-alt2` and pushing: human gate.

Next:
- Any of the decisions above → `/cdev` resumes on the unblocked batch.

## 2026-10-17 17:35 — Sprint 01, Batch 02 — Runtime baseline of every flow

Status: DONE

Completed:
- D1 fixed: the "Copy prompt" button in `/r/playbook` now has its own class `.copy-btn`; the
  hero copy `div.copy` keeps its layout (background transparent, H1 and lede visible, no
  spill into the members band).
- D2 fixed: `sitemap({ filter })` keeps the `noindex` `/welcome` out of the sitemap.
- Flows driven on preview (`:4322`) with Playwright:
  - Subscribe (hero, 375): empty → error shown + input focused; `not-an-email` → error; valid
    `test@example.com` → `/welcome?source=hero`, `localStorage.optin_email` stored. pass
  - Header anchors (1280): `/welcome` → Read → `/#read` and Builds → `/#built` land on the
    section; on home Work with me → `#work`. All six anchors exist. pass
  - `/r/playbook`: Copy prompt shows "Copied", button keeps its style; both sheet links point to
    the Google Sheets copy URL. pass
  - 375px: no horizontal overflow on `/`, `/welcome`, `/r/playbook`. pass
  - A11y basics: one `h1` per page, 0 images without `alt`, 0 unlabeled controls, 21 focusable
    elements on home all take focus with a visible outline (checked with script `focus()`,
    not a manual Tab walk). pass

Files changed:
- `src/pages/r/playbook.astro`, `astro.config.mjs`, `docs/develop/SPRINTS.md`,
  `docs/develop/AGENT_PROGRESS.md`

Verification:
- npm ci: not-run (no dependency change in this batch)
- npx astro check: pass — 0 errors, 0 warnings, 13 hints (legacy)
- npm run build: pass — sitemap lists `/` and `/r/playbook/` only
- runtime evidence: pass — 0 console errors/warnings; screenshots
  `logs/evidence/01-02/playbook-1280-after.png`, `playbook-375-after.png`,
  `subscribe-invalid-375.png` (before: `logs/evidence/01-01/playbook-*.png`)

Observations needing a human decision (not fixed):
- Phone header hides Read / Builds / Vault / Work with me; there is no phone menu.
- Placeholder `#` links still live: TikTok, X, Substack (footer), RADAR #1 and SaaS Kill #01
  (latest), both plans and "Subscribe there" on `/welcome`.
- The email error line sits ~2px from the reader count under the hero form (tight, readable).

Next:
- Sprint 01 closes (see entry above).

## 2026-10-17 17:25 — Sprint 01, Batch 01 — Astro 7 toolchain green + type gate

Status: DONE

Completed:
- Absorbed the human's WIP (Astro ^5.9.3 → ^7.4.0, `readers: '+100'`).
- Upgraded `@astrojs/react` ^4.3.0 → ^7.1.0 (its devDeps target astro 7.4.0) and
  `@astrojs/sitemap` ^3.4.1 → ^3.7.4 (targets astro 7.2.10) — pre-approved set.
- Added devDependencies `@astrojs/check` ^0.9.10 and `typescript` ^6.0.3 (`@astrojs/check`
  peers `typescript ^5 || ^6`; TS 7 is out of range) and the `check` script.
- `.gitignore`: `/logs/`, `/.playwright-mcp/`.
- No type fixes were needed. The React upgrade also cleared every Vite `esbuild`/
  `optimizeDeps` deprecation warning (0 left).
- Gate honesty probe: a throwaway `src/__gate_probe.ts` with `const n: number = 'x'` made
  `astro check` exit 1 with ts(2322); file removed. The type gate checks the real project.

Files changed:
- `package.json`, `package-lock.json`, `src/data/site.ts`, `.gitignore`,
  `docs/develop/SPRINTS.md`, `docs/develop/AGENT_PROGRESS.md`

Verification:
- npm ci: not-run (lockfile regenerated by `npm install` in this batch; same tree)
- npx astro check: pass — 35 files, 0 errors, 0 warnings, 13 hints (unused imports in legacy
  `src/components/*.tsx`)
- npm run build: pass — exit 0, 3 pages, `sitemap-index.xml` created, `sitemap-0.xml` lists
  `/`, `/r/playbook/`, `/welcome/`
- runtime evidence: pass — `astro preview --port 4322` (4321 is the human's dev server) +
  Playwright, `/`, `/welcome`, `/r/playbook` at 1280×800 and 375×812, 0 console
  errors/warnings, no horizontal overflow. Screenshots: `logs/evidence/01-01/*.png`

Blockers:
- None.

Defects found (pre-existing, not caused by this batch; carried to Batch 02):
- D1 `/r/playbook` hero layout broken by a `.copy` class collision (div + button).
- D2 `/welcome` (`noindex`) listed in the sitemap.

Next:
- Sprint 01 / Batch 02 on `cdev/sprint-01-batch-02`, stacked on this branch (unmerged).

## 2026-10-17 16:35 — Reconciliation (human-directed work outside the plan)

Status: DONE

Completed:
- Recorded commit `130c03f` on `feat/saas-killing-world-alt2` (made and pushed at the human's
  request, outside any batch): hero uses `HeroImage.jpg` on desktop (color, straight 4:5 crop
  anchored to the top, no mask/fade, column `min(420px, 40%)`); phones get the
  `partner-mario-perera.jpg` 72px avatar next to the kicker and a 1px `<picture>` source so the
  390KB photo is not downloaded; phone H1 `min(40px, 9.5vw)` keeps "Welcome to the" on one line
  down to 320px. Driven by an external design critique (fade/B&W portrait read as "coach
  landing"; talk photo had the crown cropped and vanished on mobile).
- Pending ideas from that conversation, not planned: use the avatar in "Work with me" and as a
  signature on `/welcome`, `/r/playbook` and the footer; OG image still
  `mario-portrait-bw.jpg` (needs a 1200×630 asset).

Files changed:
- `src/components/site/Hero.astro`, `public/partner-mario-perera.jpg`

Verification:
- npx astro check: not-run (gate absent until Batch 01)
- npm run build: not-run (red on the Astro 7 WIP, see bootstrap entry)
- runtime evidence: pass — dev server + Playwright at 1280, 880, 375, 320: full head in crop,
  avatar visible, H1 on 3 lines at 375/320, no horizontal overflow, 0 console errors/warnings,
  `currentSrc` on phones is the 1px source

Blockers:
- None.

Next:
- Sprint 01 / Batch 01 (now IN_PROGRESS on `cdev/sprint-01-batch-01`).

## 2026-10-17 16:00 — Bootstrap (conditioning)

Status: DONE

Completed:
- Repository conditioned for CDev as **frontend** (static Astro site, no backend).
- Recognition, protocol deltas, clarity map, decisions and plan written. Sprint 01 ACTIVE,
  Batch 01 READY.

Files changed:
- `AGENTS.md`, `CLAUDE.md` (pointer)
- `docs/develop/RECOGNITION.md`, `AGENT_EXECUTION_PROTOCOL.md`, `PRODUCT.md`, `DECISIONS.md`,
  `SPRINTS.md`, `AGENT_PROGRESS.md`

Verification (gate audit on the working tree with the uncommitted Astro 7.4 bump):
- npm ci: not-run (node_modules already installed from the WIP lockfile)
- npx astro check: not-run — gate absent (`@astrojs/check`, `typescript` not installed)
- npm run build: fail — `[@astrojs/sitemap] Cannot read properties of undefined (reading 'reduce')` in `astro:build:done`
- runtime evidence (Playwright): not-run — conditioning only

Blockers (each naming the minimum human decision required):
- None for Batch 01: the Astro 7 WIP and its dependency changes were pre-approved at the gate.
- Note: the WIP (`package.json`, `package-lock.json`, `src/data/site.ts`) stays uncommitted on
  `feat/saas-killing-world-alt2` on purpose; Batch 01 commits it.

Next:
- `/cdev` → Sprint 01 / Batch 01 — Astro 7 toolchain green + type gate.

---

## Progress Log Format

After every meaningful step, add at the top of `docs/develop/AGENT_PROGRESS.md`:

```md
## <YYYY-MM-DD HH:mm> — Sprint <n>, Batch <n>

Status: DONE | IN_PROGRESS | BLOCKED | PAUSED

Completed:
- ...

Files changed:
- ...

Verification (one line per command of the protocol's verification sequence):
- <command>: pass / fail / not-run
- ...

Blockers (each naming the minimum human decision required):
- ...

Next:
- ...
```

Do not exaggerate progress. Do not mark incomplete work as DONE. Omitting a check you did not
run turns a report into an argument — record `not-run` explicitly.
