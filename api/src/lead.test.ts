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
  waitlistEmail,
} from './lead.ts';

const base = { email: 'Ana@Example.com ', source: 'instagram', consent: true };

test('valid body is normalised', () => {
  assert.deepEqual(parseLead({ ...base, keyword: ' PlayBook ' }), {
    email: 'ana@example.com',
    keyword: 'playbook',
    source: 'instagram',
    turnstile: null,
    waitlist: false,
    lang: 'es',
    silent: false,
  });
  assert.deepEqual(parseLead({ ...base, source: 'web', turnstile: 'tok' }), {
    email: 'ana@example.com',
    keyword: null,
    source: 'web',
    turnstile: 'tok',
    waitlist: false,
    lang: 'es',
    silent: false,
  });
});

test('waitlist flag and lang', () => {
  const lead = parseLead({ ...base, source: 'web', waitlist: true, lang: 'en', turnstile: 'tok' });
  assert.ok(typeof lead === 'object' && lead.waitlist === true && lead.lang === 'en' && lead.keyword === null);
  const free = parseLead({ ...base, waitlist: false });
  assert.ok(typeof free === 'object' && free.waitlist === false && free.lang === 'es'); // lang defaults to es
  for (const waitlist of ['true', 1, null]) assert.equal(parseLead({ ...base, waitlist }), 'invalid_body', String(waitlist));
  for (const lang of ['fr', 'ES', '', 1, null]) assert.equal(parseLead({ ...base, lang }), 'invalid_body', String(lang));
});

test('silent: boolean, only together with waitlist', () => {
  const join = { ...base, source: 'web', waitlist: true };
  assert.ok((parseLead({ ...join, silent: true }) as { silent: boolean }).silent === true);
  for (const silent of [false, undefined]) assert.ok((parseLead({ ...join, silent }) as { silent: boolean }).silent === false, String(silent));
  for (const silent of ['true', 1, null]) assert.equal(parseLead({ ...join, silent }), 'invalid_body', String(silent));
  assert.equal(parseLead({ ...base, silent: true }), 'invalid_body'); // no waitlist
  assert.equal(parseLead({ ...base, waitlist: false, silent: true }), 'invalid_body');
});

test('the old vault flag is no longer special', () => {
  for (const vault of [true, false, 'true', 1, null]) assert.deepEqual(parseLead({ ...base, vault }), parseLead(base), String(vault));
});

test('waitlist email: founder place with both prices and VAT, the training, the reply footer, in its language', () => {
  const copy = {
    es: [/plaza de fundador/, /97 € en vez de 197 €, IVA incluido/, /Abrimos el 4 de enero de 2027 y te voy a escribir a este correo para avisarte\./, /darte de baja o borrar tus datos/],
    en: [/founder's place/, /€97 instead of €197, VAT included/, /We open on 4 January 2027, and I'll write to you at this address to let you know\./, /unsubscribe or delete your data/],
  };
  for (const lang of ['es', 'en'] as const) {
    const mail = waitlistEmail(lang);
    for (const part of [mail.text, mail.html]) {
      for (const line of copy[lang]) assert.match(part, line);
      assert.match(part, /https:\/\/juniorroadmap\.com/);
      assert.doesNotMatch(part, /srperera\.com\/r\//); // no guide link
      assert.doesNotMatch(part, /cuando abra|when it opens/); // the date replaced them
    }
    assert.ok(mail.html.includes(`<html lang="${lang}">`));
    assert.match(mail.subject, copy[lang][0]);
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
    { ...base, waitlist: 'true' },
    { ...base, lang: 'fr' },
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
  const m = guideEmail('playbook', 'gta6');
  for (const part of [m.text, m.html]) {
    assert.match(part, /https:\/\/srperera\.com\/r\/playbook/);
    assert.match(part, /https:\/\/srperera\.substack\.com\/subscribe/);
    assert.match(part, /Responde a este correo para darte de baja o borrar tus datos\./);
  }
  assert.match(m.subject, /playbook/);
});

test('guide email: a keyword on the list carries the founder place, right after the guide link', () => {
  const gta6 = guideEmail('gta6', 'gta6');
  for (const part of [gta6.text, gta6.html]) {
    const guide = part.indexOf('https://srperera.com/r/gta6');
    const list = part.indexOf('https://juniorroadmap.com/#lista');
    const join = part.indexOf('https://srperera.substack.com/subscribe');
    assert.ok(guide >= 0 && guide < list && list < join, 'guide, then waitlist, then Substack');
    assert.match(part, /plaza de fundador en la formación \(97 € en vez de 197 €, IVA incluido\)/);
  }
  const other = guideEmail('rol', 'gta6');
  for (const part of [other.text, other.html]) assert.doesNotMatch(part, /juniorroadmap|fundador|197/);
  // Nothing else changes: without that line, gta6's email is any other keyword's.
  const same = (s: string) => s.replaceAll('/r/rol', '/r/gta6').replaceAll('Tu guía: rol', 'Tu guía: gta6');
  assert.equal(gta6.text.replace(/Y si quieres plaza.*\n.*#lista\n\n/, ''), same(other.text));
  assert.equal(gta6.html.replace(/<p>Y si quieres plaza.*#lista<\/a><\/p>\n/, ''), same(other.html));
  assert.equal(gta6.subject, same(other.subject));
});

test('guide email: the list is configuration, compared whole, with no keyword in the code', () => {
  const carries = (keyword: string, list: string) => guideEmail(keyword, list).text.includes('#lista');
  assert.ok(carries('nivel3', 'gta6,nivel3')); // added by configuration
  assert.ok(carries('nivel3', ' gta6 , NIVEL3 '));
  assert.ok(!carries('rol', 'gta6,nivel3'));
  assert.ok(!carries('gta6', 'nivel3')); // gta6 is not special
  assert.ok(!carries('gta6', ''));
  assert.ok(!carries('gta', 'gta6')); // whole keyword, not part of it
  assert.ok(!carries('gta6-x', 'gta6'));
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

test('posts: both archive shapes, a bare array and { posts: [...] }; an unknown shape -> []', () => {
  const raw = { title: 'T', subtitle: 'S', canonical_url: 'https://srperera.substack.com/p/t', post_date: '2026-11-01T10:19:28.351Z', cover_image: null };
  const mapped = [{ title: 'T', subtitle: 'S', url: raw.canonical_url, date: raw.post_date, cover: null }];
  assert.deepEqual(toPosts([raw]), mapped);
  assert.deepEqual(toPosts({ posts: [raw], nextCursor: null }), mapped);
  for (const unknown of [{ items: [raw] }, { posts: 'x' }, { posts: null }, { posts: { 0: raw } }, 7]) assert.deepEqual(toPosts(unknown), []);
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
