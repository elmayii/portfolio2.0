# Report — Sprint 02 / Batch 18 — `/lead` for the prologue, the opening date, guide extras by configuration (SYS-04-B01)

Status: **DONE locally, not live.** Branch `cdev/sprint-02-batch-18`. The Worker in production is still the old one until Mario's steps below.
Contract: workspace `workspace/contracts/sb-04-01.md`, implemented as written. Without `silent`, `/lead` answers as in `sb-03-02` and
`sprint-02-batch-13.md`. This report holds **no secret values**; every address is an example.

Waiting on this report: `juniorroadmap` S02-B03. `comunity_panel` does not take part: its count reads `people.waitlist_at`, which does not change.

## Request

```http
POST https://api.srperera.com/lead
Content-Type: application/json
X-Lead-Secret: <the value of PROLOGUE_SECRET>

{"email":"ana@example.com","source":"web","consent":true,"waitlist":true,"silent":true}
```

| Field | Rule (as implemented) |
|---|---|
| `email` | string, required; trimmed + lowercased; must look like `x@y.z`, ≤ 254 chars → else `invalid_email` (non-string/missing → `invalid_body`) |
| `source` | `instagram` · `tiktok` · `web`; the prologue sends `web` |
| `consent` | must be JSON `true`. Call only if that person gave consent to emails |
| `waitlist` | must be `true` with `silent: true`; anything else → `invalid_body` |
| `silent` | optional; boolean when present, anything else → `invalid_body`, on any `/lead` request. `false` is the same as absent |
| `lang` | optional, `es` or `en`; validated, but with `silent` nothing is sent, so it has no effect |
| `keyword` | optional, `[a-z0-9-]{1,64}`; recorded in `requests`; never a guide |
| `turnstile` | ignored with `silent` |

Order: JSON parse → validation (400) → secret (403) → D1. No email step.

## Responses

| Code | Body | When |
|---|---|---|
| 200 | `{"ok":true,"sent":false}` | Joined now, or already on the list. No email goes out, either way. **`sent` is always `false`: it does not tell the two apart** |
| 400 | `{"ok":false,"error":"invalid_email"}` or `"invalid_body"` | Malformed data, also with the right secret |
| 403 | `{"ok":false,"error":"forbidden"}` | `silent` without a valid `PROLOGUE_SECRET`: `LEAD_SECRET`, a wrong secret, no secret, a valid Turnstile token, or the secret not set on the Worker |
| 500 | not JSON | D1 failed (not in the contract; every `/lead` path does this). The person is **not** on the list |

Retrying is safe: the first date stays and no email goes out. There is no per-IP limit on this path, the same as `LEAD_SECRET`.

## The two secrets

| Secret | Who holds it | What it opens | What it does not open |
|---|---|---|---|
| `LEAD_SECRET` | ManyChat | `/lead` without Turnstile, as before | `silent`: 403 |
| `PROLOGUE_SECRET` (new) | `juniorroadmap-api`, same value on both Workers | `silent: true` | Everything else: without `silent` the request is any caller with no Turnstile, so 403 |

The two values must differ: with the same value, ManyChat's secret would open `silent`. Both go in `secrets.required`, so `wrangler deploy` refuses to
run while either is missing
([docs](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property)).

## For the prologue's Worker

- Server to server only. The preflight answers `Access-Control-Allow-Headers: Content-Type`, so a browser cannot send `X-Lead-Secret`, and the secret must never reach one.
- `juniorroadmap-api` can call `https://api.srperera.com/lead` with a plain `fetch`: this Worker is on a Custom Domain, which accepts Worker-to-Worker
  fetches without a service binding ([docs](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#worker-to-worker-communication)).
  Not tried live: no live call in this batch.
- The first date wins in both directions. The prologue adds someone and they later use the form: 200 `sent:false`, so the form says "already on the list" and no
  confirmation goes out. They used the form first: the prologue's call changes nothing.
- A 403, a 5xx or a network failure means the person is not on the list. Against the Worker live today, this body also gets 403: until Mario's step 5 it has
  no `silent` rule and no token (read from the code). The call fails closed, with no row and no email, so it should be logged, without the address.
- `people.source` and `consent_at` keep their first value, and each call adds a row to `requests`, as on every `/lead`.

### Testing against this Worker locally

From `portfolio/api`, with `<temp>` a folder of your own (nothing here touches a live account; the Turnstile value is Cloudflare's public always-pass test secret):

```bash
npx wrangler@4 d1 execute srperera --local --persist-to <temp> --file schema.sql
npx wrangler@4 dev --local --port 8818 --inspector-port 9318 --persist-to <temp> \
  --var LEAD_SECRET:test-lead --var PROLOGUE_SECRET:test-prologue \
  --var TURNSTILE_SECRET:1x0000000000000000000000000000000AA --var TURNSTILE_HOSTNAMES:example.com > worker.log 2>&1
# The row
npx wrangler@4 d1 execute srperera --local --persist-to <temp> --json --command "SELECT email, waitlist_at FROM people"
# No email attempted: 0 lines
grep -c 'send_email binding called' worker.log
```

Wrangler prints `Missing required secrets` with `--var`: harmless, the bindings table below it shows they are there. `TaskStop` does not kill `workerd` on Windows: stop it by PID.

## Emails (text for Mario's review)

**One line changes in the confirmation, for everyone who joins by the form.** The agent wrote it from the date in the plan (Notion: 4 January 2027). Subject, price and the rest stay. `sb-03-02` says the
email goes "without a date": this batch's plan replaces that sentence.

| Language | Before | Now |
|---|---|---|
| `es` | Te voy a escribir a este correo cuando abra. | Abrimos el 4 de enero de 2027 y te voy a escribir a este correo para avisarte. |
| `en` | I'll write to you at this address when it opens. | We open on 4 January 2027, and I'll write to you at this address to let you know. |

**Confirmation, `lang: "es"`.** Subject `Tienes plaza de fundador`

```text
Hola,

Ya estás en la lista de espera de la formación, así que tienes plaza de fundador: 97 € en vez de 197 €, IVA incluido.

Abrimos el 4 de enero de 2027 y te voy a escribir a este correo para avisarte.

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

We open on 4 January 2027, and I'll write to you at this address to let you know.

And here is the training's page:
https://juniorroadmap.com

Mario Perera

--
Reply to this email to unsubscribe or delete your data.
```

Three things for Mario to look at:

- The email now promises a date and a message on it, and how that message goes out is still open. Cloudflare's binding is transactional only (`sprint-02-batch-13.md`), so
  it should not carry a send to the whole list.
- It says 4 January, the list's date. Notion «Flujo del prólogo» opens to the public on 11 January; the email does not mention that.
- `juniorroadmap` S01-B06 writes the same date on its page and consent. Its working tree already says «We open on 4 January 2027», the same as here.

**The guide email does not change.** With the committed `GUIDE_LIST_KEYWORDS` (`gta6`), subject, text and HTML are byte-identical to the previous code for `gta6`, `rol`,
`playbook`, `agentes-ia-2`, `gta6-x` and `gta`. `gta6`'s still carries this line, and no other keyword does:

```text
Y si quieres plaza de fundador en la formación (97 € en vez de 197 €, IVA incluido), apúntate a la lista de espera:
https://juniorroadmap.com/#lista
```

## Guide extras by configuration

`GUIDE_LIST_KEYWORDS` in `api/wrangler.jsonc`, comma-separated, today `gta6`. No keyword is named in the code. Adding one is one edit and a Worker deploy. Entries are trimmed and
lowercased and match the whole keyword: `gta` does not match `gta6`. The line's link and price stay in `lead.ts`.

## Mario's steps, in order

They replace steps 1 to 4 of `sprint-02-batch-13.md`, and go in one redeploy with SYS-03-B02. Its steps 5 to 7 are 7 to 9 here, and its step 8, a real sign-up from the form, stays. The Worker deploys from the working tree:

```bash
git checkout cdev/sprint-02-batch-18 && cd api
# 1. Read only: the column still has its old name
npx wrangler@4 d1 execute srperera --remote --command "PRAGMA table_info(people)"
# 2. The migration, first
npx wrangler@4 d1 execute srperera --remote --file migrations/0002_waitlist_rename.sql
# 3. Read only: the new name answers
npx wrangler@4 d1 execute srperera --remote --command "SELECT count(*) AS on_the_list FROM people WHERE waitlist_at IS NOT NULL"
# 4. The new secret: a long random value, different from LEAD_SECRET. Keep it for step 6
npx wrangler@4 secret put PROLOGUE_SECRET
# 5. The redeploy (it refuses to run without step 4)
npx wrangler@4 deploy
```

6. The same value in `juniorroadmap-api`, when that Worker is deployed: `npx wrangler@4 secret put PROLOGUE_SECRET` from `juniorroadmap/api`.
7. Cloudflare dashboard → Turnstile → widget `0x4AAAAAAFnzmA4SBYec9Uqi` → add the hostname `juniorroadmap.com`. No secret changes.
8. Before the first wave (14/11), if volume is expected: ask for a higher daily email limit (form in `sprint-02-batch-13.md`).
9. Live checks, no secrets (an agent can run these after step 5). The ones in `sprint-02-batch-13.md`, plus:

   ```bash
   U=https://api.srperera.com
   curl -s -X POST $U/lead -H 'Content-Type: application/json' \
     -d '{"email":"nobody@example.com","source":"web","consent":true,"waitlist":true,"silent":true}'     # forbidden, no row
   curl -s -X POST $U/lead -H 'Content-Type: application/json' \
     -d '{"email":"nobody@example.com","source":"web","consent":true,"waitlist":true,"silent":"yes"}'    # invalid_body: the new Worker is live (the old one says forbidden)
   ```

10. After the prologue is published: the real test of SYS-04-B04, one person through it → a row with `waitlist_at`, and only the prologue's email in the inbox.

Going back: `npx wrangler@4 rollback`. The old Worker ignores `silent`, so the prologue gets 403: no row, no email. The secret can stay. The site is not part of these steps: this batch changes nothing
outside `api/` and `docs/`. The push commands of Batch 15 also work with `cdev/sprint-02-batch-18` in place of `cdev/sprint-02-batch-15`, both fast-forwards.

## Local evidence (no live account touched)

`npx wrangler@4 dev --local --port 8818`, `--persist-to` a temp folder with `api/schema.sql`, email binding simulated, test values for the secrets. "Attempts" counts `send_email binding called` in the Worker's log around each request. Files in `logs/evidence/02-18/`, git-ignored.

| # | Check | Result | Attempts |
|---|---|---|---|
| S1 | `silent` + `PROLOGUE_SECRET` | 200 `sent:false`, row with `waitlist_at`, `source: web` | 0 |
| S2 | The same again | 200 `sent:false`, the first date kept | 0 |
| S3 | `silent` + `LEAD_SECRET` | 403 `forbidden`, no row | 0 |
| S4 | `silent`, no secret | 403, no row | 0 |
| S5 | `silent` + Turnstile token that passes (see T2) | 403, no row | 0 |
| S6 | `silent` + wrong secret | 403, no row | 0 |
| S7 | `PROLOGUE_SECRET`, no `silent`, keyword `rol` | 403, no row | 0 |
| S8 | `silent: "true"` | 400 `invalid_body`, no row | 0 |
| S9 | `silent` without `waitlist` | 400 `invalid_body`, no row | 0 |
| S10 | `silent`, bad email | 400 `invalid_email`, no row | 0 |
| T1 | Added by the prologue, then the form | 200 `sent:false` | 0 |
| T2 | The form first, with that same token | 200 `sent:true`, confirmation with the date | 1 |
| T3 | Then the prologue | 200 `sent:false`, the first date kept | 0 |
| C1 | Form, `lang: "en"` | 200 `sent:true`, confirmation with the date in English, `<html lang="en">` | 1 |
| C2 | `LEAD_SECRET`, keyword `gta6` | 200 `sent:true`, guide with the founder line, `waitlist_at` null | 1 |
| C3 | `LEAD_SECRET`, keyword `rol` | 200 `sent:true`, guide without the line, `waitlist_at` null | 1 |
| C4 | `LEAD_SECRET`, keyword `nivel3`, committed list | 200 `sent:true`, guide without the line | 1 |
| K | Restarted with `--var GUIDE_LIST_KEYWORDS:gta6,nivel3`: `nivel3`, `gta6`, `rol` | The first two carry the line in text and HTML; `rol` does not. No code changed | 1 each |
| O | `OPTIONS /lead` asking for `x-lead-secret`, juniorroadmap's origin | 204, `Access-Control-Allow-Headers: Content-Type` | — |
| P | The panel's count on that data | 3: `s1`, `t2`, `c1`, the three who joined | — |

## Verification

| Check | Result |
|---|---|
| `node --test "api/**/*.test.ts" "functions/**/*.test.ts"` | pass — 33/33, 15 new |
| Each broken rule fails a test | pass — 20 mutations on a temp copy of `api/src`, each one caught (`mutations.txt`) |
| `npx tsc -p api` | pass — 0 errors |
| `npm run check` | pass — 0 errors, 0 warnings, 13 hints (legacy); 54 files |
| `npm run build` | pass — 9 pages, sitemap written |
| `guideEmail` against the previous code | pass — byte-identical for 6 keywords (`compare.txt`) |
| Local Worker (table above) | pass |
| `npx wrangler@4 types` | Run. The runtime types are unchanged; only `GUIDE_LIST_KEYWORDS`, `PROLOGUE_SECRET` and the hash moved |
| `npx wrangler@4 deploy --dry-run` | **not-run** — nothing with `deploy` in this batch; `wrangler dev` printed the same bindings, the new var included |
| Live `/lead`, a real row, a real inbox | **not-run** — wait for steps 5 and 10 |
| Playwright | **not-run** — no route of the site changed |
| `npm ci` | **not-run** — no dependency changed |
