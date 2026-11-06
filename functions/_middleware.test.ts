// The language middleware. Run: node --test "api/**/*.test.ts" "functions/**/*.test.ts"   (Node 24 strips the types.)
// Not a route: Pages only routes files that export onRequest.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from './_middleware.ts';

const SITE = 'https://srperera.com';

const get = (path: string, headers: Record<string, string> = {}) =>
  onRequest({
    request: new Request(SITE + path, { headers }),
    // The asset server, as the middleware asks it: a Request for a Spanish twin (none here), a URL string for the Spanish
    // 404 page, which it serves as a 200 "OK".
    env: { ASSETS: { fetch: async (input) => (typeof input === 'string' ? new Response('es 404', { statusText: 'OK' }) : new Response(null, { status: 404 })) } },
    next: async () => new Response(null, { status: 404 }),
  });

test('/es/… never redirects off the site', async () => {
  const cases = {
    '/es//example.com': '/example.com',
    '/es///example.com/x?y=1': '/example.com/x?y=1',
    '/es////example.com/': '/example.com/',
    '/es/\\example.com': '/example.com', // the URL parser turns \ into /, here and in the browser
    '/es//\\example.com': '/example.com',
    '/es/.//example.com': '/example.com',
    '/es//@example.com': '/@example.com',
    '/es//': '/',
    '/es/%2F%2Fexample.com': '/%2F%2Fexample.com', // encoded: stays a path, the browser does not decode it
    '/es/%5Cexample.com': '/%5Cexample.com',
    '/es/https://example.com': '/https://example.com',
  };
  for (const [path, location] of Object.entries(cases)) {
    const res = await get(path);
    assert.equal(res.status, 301, path);
    assert.equal(res.headers.get('Location'), location, path);
    assert.equal(new URL(location, SITE).origin, SITE, path);
  }
});

test('/es/… still drops the prefix, keeps the query and remembers Spanish', async () => {
  const cases = {
    '/es': '/',
    '/es/': '/',
    '/es?x=1': '/?x=1',
    '/es/privacy/': '/privacy/',
    '/es/welcome/?source=web': '/welcome/?source=web',
  };
  for (const [path, location] of Object.entries(cases)) {
    const res = await get(path);
    assert.equal(res.status, 301, path);
    assert.equal(res.headers.get('Location'), location, path);
    assert.match(res.headers.get('Set-Cookie') ?? '', /^lang=es;/, path);
  }
});

test('the Spanish 404 is a 404 and does not borrow the page\'s "OK"', async () => {
  const res = await get('/nope', { 'Accept-Language': 'es' });
  assert.equal(res.status, 404);
  assert.equal(res.statusText, ''); // the runtime fills in "Not Found"
  assert.equal(res.headers.get('Content-Language'), 'es');
  assert.equal(await res.text(), 'es 404');
});
