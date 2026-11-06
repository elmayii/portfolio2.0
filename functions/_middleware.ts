// Language from the browser, one URL per page (Sprint 02 / Batch 11, DECISIONS 2026-10-28). The only Pages
// Function of the site, language only: the Astro build stays static and the Spanish pages are still built under
// /es/, but the visitor never sees that prefix. A page request gets Spanish when the `lang` cookie says so (the
// header ES/EN switch sets it), else when the first Accept-Language entry starts with `es`; anything else is
// English. /guia and /r are Spanish-only and pass through untouched, like every file (anything with an extension).

// Hand-typed: @cloudflare/workers-types is not installed (no new dependencies).
interface Context {
  request: Request;
  env: { ASSETS: { fetch: (input: Request | string) => Promise<Response> } };
  next: () => Promise<Response>;
}

const YEAR = 60 * 60 * 24 * 365;

const withLang = (res: Response, lang: 'en' | 'es', status = res.status) => {
  const out = new Response(res.body, { status, headers: res.headers });
  out.headers.append('Vary', 'Accept-Language, Cookie');
  out.headers.set('Content-Language', lang);
  return out;
};

export const onRequest = async ({ request, env, next }: Context) => {
  const url = new URL(request.url);
  const path = url.pathname;

  // Old /es/… addresses (links shared before Batch 11): same page without the prefix, remembering Spanish. Repeated
  // slashes collapse: /es//example.com would otherwise redirect to the protocol-relative //example.com, off this site.
  if (path === '/es' || path.startsWith('/es/')) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: (path.slice(3).replace(/^\/+/, '/') || '/') + url.search,
        'Set-Cookie': `lang=es; Path=/; Max-Age=${YEAR}; SameSite=Lax`,
      },
    });
  }

  if (/\.[^/]*$/.test(path) || /^\/(guia|r)(\/|$)/.test(path)) return next();

  const cookie = /(?:^|;\s*)lang=(es|en)(?:;|$)/.exec(request.headers.get('Cookie') ?? '')?.[1];
  const lang = cookie ?? (/^\s*es/i.test(request.headers.get('Accept-Language') ?? '') ? 'es' : 'en');

  if (lang === 'es') {
    // The Spanish twin from the static build, served at the same URL. Anything else (no twin, or the asset
    // server's trailing-slash redirect) falls back to the English route below.
    const es = await env.ASSETS.fetch(new Request(new URL(`/es${path}${url.search}`, url), request));
    if (es.status === 200 || es.status === 304) return withLang(es, 'es');
  }

  const res = await next();
  if (lang === 'es' && res.status === 404) {
    // No page at all: the Spanish 404 (src/pages/es/404.astro), still with HTTP 404.
    const missing = await env.ASSETS.fetch(new URL('/es/404/', url).toString());
    if (missing.ok) return withLang(missing, 'es', 404);
  }
  return withLang(res, 'en');
};
