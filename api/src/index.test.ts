// The rules of POST /lead that live in the handler: who may use `silent`, and that it sends nothing (contract sb-04-01).
// A fake env, no Workers runtime; the real D1 and the local email binding are checked on `wrangler dev --local` (Batch 18's report).
import { beforeEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.ts';

const siteverify = mock.method(globalThis, 'fetch', async () => Response.json({ success: true, hostname: 'srperera.com' }));
beforeEach(() => siteverify.mock.resetCalls());

/** `changes` = rows the waitlist UPDATE touches: 1 = joined now, 0 = already on the list. */
function world(changes = 1, vars = {}) {
  const sql: string[] = [];
  const mail: { subject: string; text: string }[] = [];
  const env = {
    LEAD_SECRET: 'the-lead-secret',
    PROLOGUE_SECRET: 'the-prologue-secret',
    TURNSTILE_SECRET: 'x',
    TURNSTILE_HOSTNAMES: 'srperera.com',
    GUIDE_LIST_KEYWORDS: 'gta6,nivel3',
    WEB_LIMIT: { limit: async () => ({ success: true }) },
    EMAIL: { send: async (m: { subject: string; text: string }) => void mail.push(m) },
    DB: {
      prepare: (s: string) => ({ bind: () => s }),
      batch: async (stmts: string[]) => {
        sql.push(...stmts);
        return stmts.map(() => ({ results: [{ n: 0 }], meta: { changes } }));
      },
    },
    ...vars,
  };
  const post = async (body: unknown, secret?: string) => {
    const headers = { 'Content-Type': 'application/json', ...(secret === undefined ? {} : { 'X-Lead-Secret': secret }) };
    const req = new Request('https://api.srperera.com/lead', { method: 'POST', headers, body: JSON.stringify(body) });
    const res = await worker.fetch(req as never, env as never);
    return { status: res.status, body: await res.json() };
  };
  return { post, sql, mail };
}

const silent = { email: 'ana@example.com', source: 'web', consent: true, waitlist: true, silent: true };
const forbidden = { status: 403, body: { ok: false, error: 'forbidden' } };
const joinsList = (sql: string[]) => sql.some((s) => /UPDATE people SET waitlist_at/.test(s));

test('silent with PROLOGUE_SECRET: joins the list, no email, sent:false', async () => {
  const w = world();
  assert.deepEqual(await w.post(silent, 'the-prologue-secret'), { status: 200, body: { ok: true, sent: false } });
  assert.ok(joinsList(w.sql) && w.sql.some((s) => /INSERT INTO people/.test(s)));
  assert.deepEqual(w.mail, []);
  assert.equal(siteverify.mock.callCount(), 0);
});

test('silent, already on the list: the same answer, no email', async () => {
  const w = world(0);
  assert.deepEqual(await w.post(silent, 'the-prologue-secret'), { status: 200, body: { ok: true, sent: false } });
  assert.deepEqual(w.mail, []);
});

const notAllowed: [string, Record<string, unknown>, string | undefined][] = [
  ['LEAD_SECRET', {}, 'the-lead-secret'],
  ['no secret', {}, undefined],
  ['a wrong secret', {}, 'nope'],
  ['Turnstile', { turnstile: 'tok' }, undefined],
  ['LEAD_SECRET and Turnstile', { turnstile: 'tok' }, 'the-lead-secret'],
];
for (const [name, extra, secret] of notAllowed) {
  test(`silent with ${name}: 403, nothing stored, nothing sent, no Turnstile token burnt`, async () => {
    const w = world();
    assert.deepEqual(await w.post({ ...silent, ...extra }, secret), forbidden);
    assert.deepEqual(w.sql, []);
    assert.deepEqual(w.mail, []);
    assert.equal(siteverify.mock.callCount(), 0);
  });
}

test('silent with no PROLOGUE_SECRET on the Worker: 403 whatever comes', async () => {
  const w = world(1, { PROLOGUE_SECRET: undefined });
  for (const secret of ['undefined', 'the-prologue-secret', undefined]) assert.deepEqual(await w.post(silent, secret), forbidden);
  assert.deepEqual(w.sql, []);
});

test('malformed before auth: 400 with or without the secret', async () => {
  const w = world();
  assert.equal((await w.post({ ...silent, email: 'nope' })).status, 400);
  assert.deepEqual((await w.post({ ...silent, silent: 'true' }, 'the-prologue-secret')).body, { ok: false, error: 'invalid_body' });
  assert.deepEqual((await w.post({ ...silent, waitlist: undefined }, 'the-prologue-secret')).body, { ok: false, error: 'invalid_body' });
  assert.deepEqual(w.sql, []);
});

test('PROLOGUE_SECRET opens nothing else: without silent it is any caller with no Turnstile', async () => {
  const w = world();
  const guide = { email: 'ana@example.com', source: 'instagram', consent: true, keyword: 'rol' };
  assert.deepEqual(await w.post(guide, 'the-prologue-secret'), forbidden);
  assert.deepEqual(await w.post({ ...silent, silent: false }, 'the-prologue-secret'), forbidden);
  assert.deepEqual(w.sql, []);
  assert.deepEqual(w.mail, []);
});

test('LEAD_SECRET, no silent: ManyChat gets its guide email, as before', async () => {
  const w = world();
  const res = await w.post({ email: 'ana@example.com', source: 'instagram', consent: true, keyword: 'rol' }, 'the-lead-secret');
  assert.deepEqual(res, { status: 200, body: { ok: true, sent: true } });
  assert.equal(w.mail[0].subject, 'Tu guía: rol');
  assert.ok(!joinsList(w.sql));
});

test('Turnstile, no silent: the form joins and gets its one confirmation, as in sb-03-02', async () => {
  const w = world();
  const { silent: _, ...form } = silent;
  assert.deepEqual(await w.post({ ...form, turnstile: 'tok' }), { status: 200, body: { ok: true, sent: true } });
  assert.equal(siteverify.mock.callCount(), 1);
  assert.ok(joinsList(w.sql));
  assert.equal(w.mail[0].subject, 'Tienes plaza de fundador');
  const again = world(0); // someone the prologue already added: no second email
  assert.deepEqual(await again.post({ ...form, turnstile: 'tok' }), { status: 200, body: { ok: true, sent: false } });
  assert.deepEqual(again.mail, []);
});

test('GUIDE_LIST_KEYWORDS reaches the guide email: a keyword added there carries the line, rol does not', async () => {
  const send = async (keyword: string, list: string) => {
    const w = world(1, { GUIDE_LIST_KEYWORDS: list });
    await w.post({ email: 'ana@example.com', source: 'instagram', consent: true, keyword }, 'the-lead-secret');
    return w.mail[0].text.includes('https://juniorroadmap.com/#lista');
  };
  assert.ok(await send('nivel3', 'gta6,nivel3'));
  assert.ok(await send('gta6', 'gta6'));
  assert.ok(!(await send('rol', 'gta6,nivel3')));
  assert.ok(!(await send('gta6', 'nivel3')));
});
