// Pure logic of POST /lead, POST /contact and GET /posts (no Workers APIs), shared by index.ts and lead.test.ts.
// Kept out of index.ts because workerd treats every named export of the main module as an entrypoint.

export type Source = 'instagram' | 'tiktok' | 'web';
export type Lang = 'es' | 'en';
export interface Lead {
  email: string;
  keyword: string | null; // null = sign-up without a guide (no email is sent)
  source: Source;
  turnstile: string | null;
  waitlist: boolean; // true = training waitlist sign-up (no guide email; a confirmation instead)
  lang: Lang; // language of the waitlist confirmation; the guide email stays in Spanish
  silent: boolean; // true = join the waitlist with no email: the prologue's Worker only (PROLOGUE_SECRET, contract sb-04-01)
}

export const DAILY_CAP = 3; // guide emails per email + keyword per UTC day
const SOURCES: readonly string[] = ['instagram', 'tiktok', 'web'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KEYWORD_RE = /^[a-z0-9-]{1,64}$/;
const JOIN_URL = 'https://srperera.substack.com/subscribe';
const TRAINING_URL = 'https://juniorroadmap.com';
const WAITLIST_URL = `${TRAINING_URL}/#lista`;
const FOUNDER_PRICE = '97 € en vez de 197 €, IVA incluido'; // Mario, Notion 4/11

/** Lowercased keyword; `null` when absent or blank; `undefined` when malformed. */
export function normalizeKeyword(raw: unknown): string | null | undefined {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const keyword = raw.trim().toLowerCase();
  if (keyword === '') return null;
  return KEYWORD_RE.test(keyword) ? keyword : undefined;
}

export function parseLead(body: unknown): Lead | 'invalid_email' | 'invalid_body' {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return 'invalid_body';
  const b = body as Record<string, unknown>;
  const keyword = normalizeKeyword(b.keyword);
  const turnstile = b.turnstile ?? null;
  if (
    typeof b.email !== 'string' ||
    keyword === undefined ||
    typeof b.source !== 'string' ||
    !SOURCES.includes(b.source) ||
    b.consent !== true ||
    (b.waitlist !== undefined && typeof b.waitlist !== 'boolean') ||
    (b.silent !== undefined && typeof b.silent !== 'boolean') ||
    (b.silent === true && b.waitlist !== true) || // silent only exists to join the list
    (b.lang !== undefined && b.lang !== 'es' && b.lang !== 'en') ||
    (turnstile !== null && (typeof turnstile !== 'string' || turnstile.length > 2048))
  ) {
    return 'invalid_body';
  }
  const email = b.email.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return 'invalid_email';
  return {
    email,
    keyword,
    source: b.source as Source,
    turnstile,
    waitlist: b.waitlist === true,
    lang: b.lang === 'en' ? 'en' : 'es',
    silent: b.silent === true,
  };
}

/** `prior` = requests for the same email + keyword earlier today (UTC). */
export function underDailyCap(prior: number): boolean {
  return prior < DAILY_CAP;
}

/** `listKeywords` = GUIDE_LIST_KEYWORDS, comma-separated: the keywords whose email carries the founder line. */
export function guideEmail(keyword: string, listKeywords: string): { subject: string; text: string; html: string } {
  const guide = `https://srperera.com/r/${keyword}`; // keyword is [a-z0-9-] only: safe in URL and HTML
  // The training is revealed in Level 3 (contract sb-03-02): which keywords do that is configuration, not code.
  const founder = listKeywords.split(',').map((k) => normalizeKeyword(k)).includes(keyword);
  const founderLine = `Y si quieres plaza de fundador en la formación (${FOUNDER_PRICE}), apúntate a la lista de espera:`;
  const text = [
    'Hola,',
    '',
    'Aquí tienes la guía que pediste:',
    guide,
    '',
    ...(founder ? [founderLine, WAITLIST_URL, ''] : []),
    'Si quieres más guías como esta, únete gratis a SaaS-Killing World:',
    JOIN_URL,
    '',
    'Mario Perera',
    '',
    '--',
    'Responde a este correo para darte de baja o borrar tus datos.',
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#111111;line-height:1.5">
<p>Hola,</p>
<p>Aquí tienes la guía que pediste:<br><a href="${guide}" style="color:#0057FF">${guide}</a></p>
${founder ? `<p>${founderLine}<br><a href="${WAITLIST_URL}" style="color:#0057FF">${WAITLIST_URL}</a></p>\n` : ''}<p>Si quieres más guías como esta, únete gratis a SaaS-Killing World:</p>
<p><a href="${JOIN_URL}" style="display:inline-block;padding:12px 20px;background:#0057FF;color:#ffffff;text-decoration:none;font-weight:bold;border-radius:4px">Unirme a SaaS-Killing World</a></p>
<p>Mario Perera</p>
<hr style="border:none;border-top:1px solid #dddddd">
<p style="font-size:12px;color:#666666">Responde a este correo para darte de baja o borrar tus datos.</p>
</body></html>`;
  return { subject: `Tu guía: ${keyword}`, text, html };
}

const WAITLIST_COPY = {
  es: {
    subject: 'Tienes plaza de fundador',
    hi: 'Hola,',
    place: `Ya estás en la lista de espera de la formación, así que tienes plaza de fundador: ${FOUNDER_PRICE}.`,
    opens: 'Abrimos el 4 de enero de 2027 y te voy a escribir a este correo para avisarte.',
    page: 'Y aquí tienes la página de la formación:',
    footer: 'Responde a este correo para darte de baja o borrar tus datos.',
  },
  en: {
    subject: "You have a founder's place",
    hi: 'Hi,',
    place: "You're on the training's waitlist, so you have a founder's place: €97 instead of €197, VAT included.",
    opens: "We open on 4 January 2027, and I'll write to you at this address to let you know.",
    page: "And here is the training's page:",
    footer: 'Reply to this email to unsubscribe or delete your data.',
  },
} as const;

/** Confirmation of the training waitlist, sent the first time only (contract sb-03-02, Batch 13). */
export function waitlistEmail(lang: Lang): { subject: string; text: string; html: string } {
  const c = WAITLIST_COPY[lang];
  const text = [c.hi, '', c.place, '', c.opens, '', c.page, TRAINING_URL, '', 'Mario Perera', '', '--', c.footer].join('\n');
  const html = `<!doctype html><html lang="${lang}"><body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#111111;line-height:1.5">
<p>${c.hi}</p>
<p>${c.place}</p>
<p>${c.opens}</p>
<p>${c.page}<br><a href="${TRAINING_URL}" style="color:#0057FF">${TRAINING_URL}</a></p>
<p>Mario Perera</p>
<hr style="border:none;border-top:1px solid #dddddd">
<p style="font-size:12px;color:#666666">${c.footer}</p>
</body></html>`;
  return { subject: c.subject, text, html };
}

// POST /contact — the «Let's talk» form. Emailed to hello@ only, nothing stored (DECISIONS 2026-10-28).
export const TOPICS = { baskion: 'Baskion', harness: 'Team harness (CDev)', other: 'Other' } as const;
export type Topic = keyof typeof TOPICS;
export interface Contact {
  name: string;
  email: string;
  topic: Topic;
  message: string;
  turnstile: string | null;
}

const text = (v: unknown, max: number) => (typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null);

export function parseContact(body: unknown): Contact | 'invalid_email' | 'invalid_body' {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return 'invalid_body';
  const b = body as Record<string, unknown>;
  const name = text(b.name, 100);
  const message = text(b.message, 5000);
  const turnstile = b.turnstile ?? null;
  if (
    name === null ||
    message === null ||
    typeof b.email !== 'string' ||
    typeof b.topic !== 'string' ||
    !Object.hasOwn(TOPICS, b.topic) ||
    (turnstile !== null && (typeof turnstile !== 'string' || turnstile.length > 2048))
  ) {
    return 'invalid_body';
  }
  const email = b.email.trim();
  if (email.length > 254 || !EMAIL_RE.test(email)) return 'invalid_email';
  return { name, email, topic: b.topic as Topic, message, turnstile };
}

/** Plain-text email to hello@; the visitor goes in reply-to (set by the caller). */
export function contactEmail(c: Contact): { subject: string; text: string } {
  const name = c.name.replace(/\s+/g, ' '); // one line: no header injection through the subject
  return {
    subject: `Let's talk · ${TOPICS[c.topic]} · ${name}`,
    text: [`From: ${name} <${c.email}>`, `Topic: ${TOPICS[c.topic]}`, '', c.message, '', '--', 'Sent from the «Let\'s talk» form on srperera.com. Reply to answer.'].join('\n'),
  };
}

export interface Post {
  title: string;
  subtitle: string;
  url: string;
  date: string;
  cover: string | null;
}

/** Substack's archive JSON (undocumented; a bare array or `{ posts: [...] }`) → the 3 newest posts; anything malformed is dropped. */
export function toPosts(raw: unknown): Post[] {
  const list = Array.isArray(raw) ? raw : (raw as { posts?: unknown } | null | undefined)?.posts;
  if (!Array.isArray(list)) return [];
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  return list
    .filter((p) => p && typeof p.title === 'string' && str(p.canonical_url).startsWith('https://'))
    .slice(0, 3)
    .map((p) => ({
      title: p.title,
      subtitle: str(p.subtitle),
      url: p.canonical_url,
      date: str(p.post_date),
      cover: str(p.cover_image).startsWith('https://') ? p.cover_image : null,
    }));
}
