# Report — Sprint 02 / Batch 13 — `POST /lead` waitlist for the training (SYS-03-B02)

Status: **BLOCKED on the human's deploy; code and local evidence done.** Branch `cdev/sprint-02-batch-13`. Not live: the
Worker in production is still the old one, and the live column is still `vault_waitlist_at` until step 2 below.
Contract: workspace `workspace/contracts/sb-03-02.md`, implemented as written. This report holds **no secret values**.

**Deploy from the tip of the chain:** `cdev/sprint-02-batch-17` or a later batch's branch on top of it. Batch 17 puts the fix of
`GET /posts` (last section) in this same Worker deploy, and `cdev/sprint-02-batch-13` does not have it.

Waiting on this report: `juniorroadmap` S01-B04 (the form), `comunity_panel` S01-B10 and S04-B03 (the count).

**Batch 18 changes two things here:** the deploy now also needs `PROLOGUE_SECRET`, from `cdev/sprint-02-batch-18`, and the confirmation now says the date. Its report `sprint-02-batch-18.md` has the steps and the text.

## Request

```http
POST https://api.srperera.com/lead
Content-Type: application/json
Origin: https://juniorroadmap.com

{"email":"ana@example.com","source":"web","consent":true,"turnstile":"<token>","waitlist":true,"lang":"es"}
```

| Field | Rule (as implemented) |
|---|---|
| `email` | string, required; trimmed + lowercased; must look like `x@y.z`, ≤ 254 chars → else `invalid_email` (non-string/missing → `invalid_body`) |
| `source` | `instagram` · `tiktok` · `web`; the form sends `web` |
| `consent` | must be JSON `true` |
| `turnstile` | string ≤ 2048; required unless the request carries a valid `X-Lead-Secret` |
| `waitlist` | boolean when present (anything else → `invalid_body`); `true` = sign-up on the list |
| `lang` | optional; `es` or `en`, default `es`; anything else, `null` included → `invalid_body`, on any `/lead` request. It picks the confirmation's language and is not stored. The guide email stays Spanish |
| `keyword` | optional, `[a-z0-9-]{1,64}`; recorded in `requests`; with `waitlist: true` no guide is ever sent |
| `vault` | gone: ignored, whatever its value. A request with it is a plain `/lead` |

Order: JSON parse → validation (400) → auth (403 / 429) → D1 → email. A malformed request never burns a Turnstile token;
tokens are single use, so reset the widget before a retry.

## Responses

| Code | Body | When | The form shows |
|---|---|---|---|
| 200 | `{"ok":true,"sent":true}` | First sign-up: date set, confirmation sent | You're on the list |
| 200 | `{"ok":true,"sent":false}` | Already on the list (no email, the first date stays), or the date was set and the send failed | "You were already on the list" |
| 400 | `{"ok":false,"error":"invalid_email"}` or `"invalid_body"` | Malformed data | The error |
| 403 | `{"ok":false,"error":"forbidden"}` | No valid Turnstile | Reset the widget |
| 429 | `{"ok":false,"error":"rate_limited"}` | Over 5 web requests / 60 s from one IP | Try later |

## Origin and Turnstile

- CORS on every Worker route: `https://srperera.com` and `https://juniorroadmap.com` get `Access-Control-Allow-Origin`
  with their own origin; any other origin gets none. `Vary: Origin` goes on every answer. The preflight answers 204 with
  `Allow-Methods: POST`, `Allow-Headers: Content-Type`, `Max-Age: 86400`.
- `TURNSTILE_HOSTNAMES` = `srperera.com,juniorroadmap.com`, compared exactly.
- Same widget `0x4AAAAAAFnzmA4SBYec9Uqi` (public). The human adds the hostname; key and secret do not change.
- For the form: both lists are exact, so **`www.juniorroadmap.com` and `*.pages.dev` fail** (no CORS header, Turnstile
  403). The form must be served from the apex. A browser test against a local Worker needs Playwright routing, as
  this repo did (DECISIONS 2026-10-28), because a local page's origin is not allowed.

## Data (D1 `srperera`)

- `people.waitlist_at`: `null` unless the person joined; holds the first date, ISO 8601 UTC. Renamed from
  `vault_waitlist_at` by `api/migrations/0002_waitlist_rename.sql`; `api/schema.sql` has the new name.
- Count, read only (panel S04-B03): `SELECT count(*) FROM people WHERE waitlist_at IS NOT NULL`.
  **Until step 2 below this query fails on the real D1** (`no such column`); the old name holds the same data.
- Asking for a guide does not join the list. `people.source` and `consent_at` keep their first value, so someone who
  asked for a guide on Instagram and later joined stays `instagram`; `waitlist_at` is the date of that later click.
- Nothing else in `people` or `requests` changed. No code in this repo or the panel reads the old column.

## Emails (text for the human's review)

The agent wrote these on the human's facts (97 € instead of 197 €, VAT included; Notion, contract). No date, no income
promises. From `Mario Perera <guides@mail.srperera.com>`, reply-to `hello@srperera.com`, text and HTML.

**Confirmation, `lang: "es"`.** Subject `Tienes plaza de fundador`

```text
Hola,

Ya estás en la lista de espera de la formación, así que tienes plaza de fundador: 97 € en vez de 197 €, IVA incluido.

Te voy a escribir a este correo cuando abra.

Y aquí tienes la página de la formación:
https://juniorroadmap.com

Mario Perera

--
Responde a este correo para darte de baja o borrar tus datos.
```

**Confirmation, `lang: "en"`.** Subject `You have a founder's place`

```text
Hi,

You're on the training's waitlist, so you have a founder's place: €97 instead of €197, VAT included.

I'll write to you at this address when it opens.

And here is the training's page:
https://juniorroadmap.com

Mario Perera

--
Reply to this email to unsubscribe or delete your data.
```

**Guide email, `gta6` only.** The rest of the email is unchanged. Added after the guide link:

```text
Y si quieres plaza de fundador en la formación (97 € en vez de 197 €, IVA incluido), apúntate a la lista de espera:
https://juniorroadmap.com/#lista
```

Every other keyword's email is byte-identical to the pre-batch code (compared for `rol`, `playbook`, `agentes-ia-2`,
`gta6-x`, `gta`: subject, text and HTML).

## Cloudflare Email Service: the allowance and what happens past it

Checked against the official docs on 2026-11-06.

**The panel's `email` card is right: 3,000 a month on Workers Paid.** Past it, Cloudflare charges; the pricing page
describes no cutoff.

> «3,000 included per month, then $0.35 per 1,000 emails». «The 3,000 included emails apply per account, per month,
> aligned with your Cloudflare subscription billing cycle. Emails that hard-bounce or are otherwise accepted by Email
> Service count toward the quota.» Sends to verified destination addresses are free and do not count.
> ([Pricing](https://developers.cloudflare.com/email-service/platform/pricing/))

So the monthly allowance costs little: 10,000 emails in a cycle is 7,000 over, $2.45. Every confirmation and every guide
email counts as one.

**The limit the wave can really hit is the daily one, and its number is not published.**

> «New accounts start with a conservative daily quota and scale up over time based on your sending behavior,
> deliverability rates, and account standing.» ([Limits](https://developers.cloudflare.com/email-service/platform/limits/),
> which links the increase form: https://forms.gle/eX6pXvit1wBv77Yw5)
>
> «Email Service may queue or reject emails that exceed sending limits.»
> ([FAQ](https://developers.cloudflare.com/email-service/reference/faq/))

The binding then throws `E_DAILY_LIMIT_EXCEEDED` or `E_RATE_LIMIT_EXCEEDED`
([Workers API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/#error-codes)). I could not
confirm this account's current daily quota from the docs. What this Worker does when it happens (row E below):

- **Waitlist:** the person stays on the list with their date and the answer is 200 `sent:false`, so the form says "you
  were already on the list" and no confirmation arrives. A repeat does not retry. The Worker logs `send_failed <code>`
  without the address, so it does not record who missed it. Nobody loses the place.
- **Guide (`/lead` with `keyword`):** 200 `sent:false` and no guide. ManyChat cannot tell this from the daily cap. The
  person can ask again later, up to the 3 a day.

Email Sending is also in beta and transactional only: «Can I use Email Service for marketing emails? No.» (FAQ). The
confirmation and the guide answer a person's own request. The future "it's open" email to the whole list is a bulk send
and should not go through this binding; choosing how to send it is out of this batch.

## Local evidence (no live account touched)

`npx wrangler@4 dev --local --port 8803 --persist-to <temp>`, email binding simulated, Cloudflare's public always-pass
Turnstile test secret (`1x0000000000000000000000000000000AA`, reports hostname `example.com`).
Local D1: the pre-batch `schema.sql` from git, one seeded person, then the migration.

| # | Check | Result |
|---|---|---|
| M1 | Migration on the pre-batch schema with a seeded `vault_waitlist_at` | Column renamed, the seeded date kept |
| M2 | Migration run twice | Second run fails `no such column: "vault_waitlist_at"`, nothing changes |
| M3 | Fresh database from the new `schema.sql`, run twice | `waitlist_at` present, no error |
| A1 | Form body, `lang: "es"`, `Origin: https://juniorroadmap.com` | 200 `sent:true`, that origin in the header, `waitlist_at` set, email `Tienes plaza de fundador` in Spanish |
| A2 | The same email again | 200 `sent:false`, no email, `waitlist_at` still the first date, `updated_at` moved |
| A3 | `lang: "en"`, `Origin: https://srperera.com` | 200 `sent:true`, that origin in the header, email `You have a founder's place`, `<html lang="en">` |
| A4 | `lang: "fr"` | 400 `invalid_body` |
| A5 | No `lang`, `Origin: https://evil.example` | 200 `sent:true`, **no** `Access-Control-Allow-Origin`, `Vary: Origin`, email in Spanish |
| A6 | `waitlist: true` with `keyword: "gta6"` | 200 `sent:true`, confirmation only, no guide; the keyword stays in `requests` |
| A7 | No Turnstile | 403 `forbidden`, no row |
| A8 | Sixth web request in the minute | 429 `rate_limited`, with the CORS header |
| B1 | `OPTIONS /lead`: juniorroadmap / srperera / evil / no Origin | 204 each; the header on the first two only |
| B2 | `OPTIONS /contact`, `GET /posts` with the juniorroadmap origin | 204 / 200 with the header; `GET /posts` with the evil origin has none |
| C1 | Plain `/lead`, `keyword: "rol"`, `X-Lead-Secret` | 200 `sent:true`, guide email without the training, `waitlist_at` null |
| C2 | Plain `/lead`, `keyword: "gta6"`, four times | `sent` true, true, true, false; guide link, then `https://juniorroadmap.com/#lista`, then Substack; `waitlist_at` null |
| C3 | `vault: true` with `keyword: "rol"` | 200 `sent:true`, a plain guide email, `waitlist_at` null |
| C4 | Plain `/lead` with `lang: "en"` | The guide stays Spanish |
| C5 | That `gta6` person then joins the list | 200 `sent:true`, date set |
| C6 | The seeded person joins | 200 `sent:false`, the pre-migration date kept |
| C7 | `email: "nope"` / `waitlist: "true"` | 400 `invalid_email` / 400 `invalid_body` |
| D | Committed `TURNSTILE_HOSTNAMES`, token reporting `example.com` | 403: the hostname check works on the comma list |
| E | Send forced to fail (temporary config, binding restricted to another sender) | 200 `sent:false`, `waitlist_at` set, log `send_failed`; repeat 200 `sent:false`, no second try |
| P | The panel's count on that data | 6, the six people who joined |
| O1 | Old Worker (git `HEAD`) on the renamed column: the time between steps 2 and 4 | Plain `/lead` 200; `vault: true` 500 (nobody sends it); `waitlist: true` 200 `sent:false` **without joining** |
| O2 | New Worker on the old column: if the redeploy went first | Plain `/lead` 200; `waitlist: true` 500, no row |

Reply-To is set in code and the local simulator does not print it; the same line was confirmed live in Batch 04.

Live, read only, before any deploy: `OPTIONS /lead` with the juniorroadmap origin → 204 **without** the header; with the
srperera origin → 204 with it. So the live check below will show a real change.

## Human steps, in order

The Worker deploys from the working tree: check out the tip of the chain (top of this report), then from `api/`:

```bash
# 1. Read only: the column still has its old name (it did on 2026-10-31)
npx wrangler@4 d1 execute srperera --remote --command "PRAGMA table_info(people)"
# 2. The migration, first (the live Worker only uses that column with vault: true, and nobody sends that)
npx wrangler@4 d1 execute srperera --remote --file migrations/0002_waitlist_rename.sql
# 3. Read only: the new name answers
npx wrangler@4 d1 execute srperera --remote --command "SELECT count(*) AS on_the_list FROM people WHERE waitlist_at IS NOT NULL"
# 4. The redeploy, second (deployed before the migration, waitlist: true would answer 500)
npx wrangler@4 deploy
```

The form goes live only after step 4: row O1 shows the old Worker answers `waitlist: true` with 200 `sent:false` and
leaves nobody on the list. From a browser on juniorroadmap.com it is stopped anyway until steps 4 and 5 (no CORS header,
hostname not allowed).

5. Cloudflare dashboard → Turnstile → widget `0x4AAAAAAFnzmA4SBYec9Uqi` → add the hostname `juniorroadmap.com`. No secret
   changes.
6. Before the first wave (14/11), if volume is expected: ask for a higher daily limit with the form above.
7. Live checks, no secrets (an agent can run these once step 4 is done):

   ```bash
   U=https://api.srperera.com
   curl -si -X OPTIONS $U/lead -H 'Origin: https://juniorroadmap.com' -H 'Access-Control-Request-Method: POST' \
     | grep -iE '^(HTTP|access-control-allow-origin|vary)'     # 204 with the juniorroadmap origin
   curl -si -X OPTIONS $U/lead -H 'Origin: https://evil.example' -H 'Access-Control-Request-Method: POST' \
     | grep -iE '^(HTTP|access-control-allow-origin|vary)'     # 204 with no origin header
   curl -si -X POST $U/lead -H 'Content-Type: application/json' -H 'Origin: https://juniorroadmap.com' \
     -d '{"email":"nobody@example.com","source":"web","consent":true,"waitlist":true}' \
     | grep -iE '^HTTP|forbidden'                              # 403 forbidden, no row
   curl -si $U/posts -H 'Origin: https://srperera.com' \
     | grep -iE '^HTTP|^access-control-allow-origin|^\[\{'      # 200, that origin, and a line with Substack's posts (no such line = still [])
   ```

8. After juniorroadmap.com is published (its S01-B03/B04): one real sign-up from the form → row with `waitlist_at`, the
   email in the inbox; the srperera.com form still answers 200.

Going back: `npx wrangler@4 rollback` for the Worker. The old Worker works with the renamed column on every path but
`vault: true`, so the column can stay; to undo it,
`ALTER TABLE people RENAME COLUMN waitlist_at TO vault_waitlist_at;`.

## Verification

| Check | Result |
|---|---|
| `node --test "api/**/*.test.ts"` | pass — 14/14 |
| `npx tsc -p api` | pass — 0 errors |
| `npm run check` (also covers `api/`) | pass — 0 errors, 0 warnings, 13 hints (legacy) |
| `npm run build` | pass — 9 pages, sitemap written; the site's code is untouched |
| `npx wrangler@4 deploy --dry-run --config api/wrangler.jsonc` | pass — bindings `EMAIL`, `DB`, `WEB_LIMIT`, var `srperera.com,juniorroadmap.com` |
| Local Worker (table above) | pass |
| Live `OPTIONS` with the juniorroadmap origin → 204 with the header; `/lead` without Turnstile → 403 | **not-run** — waits for steps 2–4 |
| Real sign-up from juniorroadmap.com | **not-run** — waits for step 8 |
| Batch 17, local Worker at the tip of the chain: `GET /posts` | pass — Substack's 2 real posts with the contract's fields; log `raw: 'object', mapped: 2` |
| Batch 17, live `GET /posts` not empty | **not-run** — waits for step 4 |

## Noticed here, fixed in Batch 17

`GET /posts` answered `200 []`, live and locally, so «The latest cut» is hidden on the site. Substack's archive JSON now
answers `{"posts":[…],"nextCursor":…}` and `toPosts` only accepted an array (local Worker log:
`raw: 'object', mapped: 0`). It does not affect the waitlist. Batch 17 makes `toPosts` take both shapes; the answer of `GET /posts`
keeps contract `sb-01-01`, and the live Worker answers `[]` until step 4.
