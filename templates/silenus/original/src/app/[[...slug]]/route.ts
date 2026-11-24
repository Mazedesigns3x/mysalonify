import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import routes from '../../../content/routes.json';

export const dynamic = 'force-dynamic';

// No remote fetches. Serve only the routes enumerated by the reference sitemap.
const routeSet = new Set(routes);
const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
};

type RouteContext = { params: Promise<{ slug?: string[] }> };

async function pagePath({ params }: RouteContext) {
  const { slug } = await params;
  const route = '/' + (slug ?? []).join('/');
  if (!routeSet.has(route)) return null;
  const path = route === '/' ? 'index' : route.slice(1);
  return join(process.cwd(), 'content', 'pages', path + '.html');
}

export async function HEAD(_request: Request, context: RouteContext) {
  const file = await pagePath(context);
  if (!file) return new Response(null, { status: 404, headers });
  const files = [file, join(process.cwd(), 'public', 'overrides.css')];
  const stamps = await Promise.all(files.map((path) => stat(path, { bigint: true })));
  const revision = stamps.map(({ mtimeNs, size }) => `${mtimeNs}-${size}`).join('.');
  return new Response(null, { headers: { ...headers, 'X-Preview-Revision': revision } });
}

export async function GET(_request: Request, context: RouteContext) {
  const file = await pagePath(context);
  if (!file) return new Response('Not found', { status: 404, headers });
  const body = await readFile(file, 'utf8');
  return new Response(body, { headers });
}
