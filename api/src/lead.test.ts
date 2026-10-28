// Pure logic of /api/lead. Run: node --test "api/**/*.test.ts"   (Node 24 strips the types; no dependency.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DAILY_CAP,
  contactEmail,
  guideEmail,
  normalizeKeyword,
  parseContact,
  parseLead,
  toPosts,
  underDailyCap,
  vaultEmail,
} from './lead.ts';

const base = { email: 'Ana@Example.com ', source: 'instagram', consent: true };

test('valid body is normalised', () => {
  assert.deepEqual(parseLead({ ...base, keyword: ' PlayBook ' }), {
    email: 'ana@example.com',
    keyword: 'playbook',
    source: 'instagram',
    turnstile: null,
    vault: false,
  });
  assert.deepEqual(parseLead({ ...base, source: 'web', turnstile: 'tok' }), {
    email: 'ana@example.com',
    keyword: null,
    source: 'web',
    turnstile: 'tok',
    vault: false,
  });
});

test('vault waitlist flag', () => {
  const lead = parseLead({ ...base, source: 'web', vault: true, turnstile: 'tok' });
  assert.ok(typeof lead === 'object' && lead.vault === true && lead.keyword === null);
  const free = parseLead({ ...base, vault: false });
  assert.ok(typeof free === 'object' && free.vault === false);
  for (const vault of ['true', 1, null]) assert.equal(parseLead({ ...base, vault }), 'invalid_body', String(vault));
  const mail = vaultEmail();
  assert.match(mail.subject, /Vault/);
  for (const part of [mail.text, mail.html]) {
    assert.match(part, /lista de espera del Vault/);
    assert.match(part, /darte de baja/);
    assert.doesNotMatch(part, /srperera\.com\/r\//); // no guide link
  }
});

test('bad email -> invalid_email', () => {
  for (const email of ['', 'nope', 'a@b', 'a b@c.com', `${'x'.repeat(250)}@a.com`]) {
    assert.equal(parseLead({ ...base, email }), 'invalid_email', email);
  }
});

test('malformed body -> invalid_body', () => {
  const bad: unknown[] = [
    null,
    [],
    'str',
    { ...base, email: 42 },
    { source: 'web', consent: true },
    { ...base, source: 'facebook' },
    { ...base, consent: false },
    { ...base, consent: 'true' },
    { ...base, keyword: 'no spaces' },
    { ...base, keyword: 'ñ' },
    { ...base, keyword: 7 },
    { ...base, turnstile: 1 },
    { ...base, turnstile: 'x'.repeat(2049) },
  ];
  for (const body of bad) assert.equal(parseLead(body), 'invalid_body', JSON.stringify(body)?.slice(0, 60));
});

test('keyword normalisation', () => {
  assert.equal(normalizeKeyword(undefined), null);
  assert.equal(normalizeKeyword('   '), null);
  assert.equal(normalizeKeyword('Agentes-IA-2'), 'agentes-ia-2');
  assert.equal(normalizeKeyword('a/b'), undefined);
  assert.equal(normalizeKeyword('x'.repeat(65)), undefined);
});

test('daily cap: 3 sends, the 4th request is not sent', () => {
  assert.equal(DAILY_CAP, 3);
  assert.deepEqual([0, 1, 2, 3, 4].map(underDailyCap), [true, true, true, false, false]);
});

test('guide email carries the guide link, the Substack button and the reply footer', () => {
  const m = guideEmail('playbook');
  for (const part of [m.text, m.html]) {
    assert.match(part, /https:\/\/srperera\.com\/r\/playbook/);
    assert.match(part, /https:\/\/srperera\.substack\.com\/subscribe/);
    assert.match(part, /Responde a este correo para darte de baja o borrar tus datos\./);
  }
  assert.match(m.subject, /playbook/);
});

test('posts: Substack archive mapped to {title, subtitle, url, date, cover}, max 3, junk dropped', () => {
  const post = (n: number, extra = {}) => ({
    title: `T${n}`,
    subtitle: null,
    canonical_url: `https://srperera.substack.com/p/t${n}`,
    post_date: '2026-10-27T15:24:09.450Z',
    cover_image: null,
    ...extra,
  });
  assert.deepEqual(toPosts([post(1, { subtitle: 'S', cover_image: 'https://img/c.png' })]), [
    { title: 'T1', subtitle: 'S', url: 'https://srperera.substack.com/p/t1', date: '2026-10-27T15:24:09.450Z', cover: 'https://img/c.png' },
  ]);
  assert.equal(toPosts([post(1), post(2), post(3), post(4)]).length, 3);
  assert.deepEqual(toPosts([null, post(1, { canonical_url: 'javascript:alert(1)' }), post(2, { title: 7 })]), []);
  for (const bad of [null, {}, 'x', undefined]) assert.deepEqual(toPosts(bad), []);
});

const msg = { name: ' Ana Pérez ', email: ' Ana@Example.com ', topic: 'harness', message: ' Hola \n', turnstile: 'tok' };

test('contact: valid body is trimmed, email keeps its case for reply-to', () => {
  assert.deepEqual(parseContact(msg), {
    name: 'Ana Pérez',
    email: 'Ana@Example.com',
    topic: 'harness',
    message: 'Hola',
    turnstile: 'tok',
  });
  assert.equal((parseContact({ ...msg, turnstile: undefined }) as { turnstile: unknown }).turnstile, null); // -> 403
});

test('contact: bad email -> invalid_email, malformed -> invalid_body', () => {
  assert.equal(parseContact({ ...msg, email: 'nope' }), 'invalid_email');
  const bad: unknown[] = [
    null,
    [],
    { ...msg, name: '  ' },
    { ...msg, name: 'x'.repeat(101) },
    { ...msg, message: '' },
    { ...msg, message: 'x'.repeat(5001) },
    { ...msg, email: 1 },
    { ...msg, topic: 'sales' },
    { ...msg, topic: 'toString' },
    { ...msg, turnstile: 1 },
  ];
  for (const body of bad) assert.equal(parseContact(body), 'invalid_body', JSON.stringify(body)?.slice(0, 60));
});

test('contact email: topic in the subject, one-line name, message in the text', () => {
  const c = parseContact({ ...msg, name: 'Ana\r\nBcc: x@y.z', message: 'Line 1\nLine 2' });
  assert.ok(typeof c === 'object');
  const m = contactEmail(c);
  assert.equal(m.subject, "Let's talk · Team harness (CDev) · Ana Bcc: x@y.z");
  assert.doesNotMatch(m.subject, /[\r\n]/);
  assert.match(m.text, /Ana@Example\.com/);
  assert.match(m.text, /Line 1\nLine 2/);
});
