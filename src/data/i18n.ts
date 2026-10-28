// One URL per page, language from the browser (Batch 11, DECISIONS 2026-10-28): the Spanish pages are built under
// /es/ and functions/_middleware.ts serves them at the unprefixed URL. Components read Astro.currentLocale.
import * as en from './site';
import * as es from './site.es';

export type Lang = 'en' | 'es';

export const langOf = (locale: string | undefined): Lang => (locale === 'es' ? 'es' : 'en');

export const copy = (lang: Lang) => (lang === 'es' ? es : en);

/** The address the visitor sees: the build path without the internal /es prefix. */
export const publicPath = (pathname: string) => pathname.replace(/^\/es(\/|$)/, '/');

// Pages that exist in both languages. /guia (Spanish only) and the 404 have no twin.
const twins = ['/', '/welcome', '/vault/join'];

/** Whether the page at `pathname` exists in both languages (the header shows the ES/EN switch). */
export const hasTwin = (pathname: string) => twins.includes(publicPath(pathname).replace(/(.)\/$/, '$1'));
