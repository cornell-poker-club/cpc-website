import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { pages, renderPage } from '../pages.js';
import * as wire from './wireframe.mjs';
import { loadPhotoPreview } from './photo-preview.mjs';

const built = process.argv.includes('--dist');
const wireframe = process.argv.includes('--wireframe');
const photoPreview = process.argv.includes('--photo-preview');
if ([built, wireframe, photoPreview].filter(Boolean).length > 1) throw new Error('Preview modes are mutually exclusive.');
const localPhotos = photoPreview ? await loadPhotoPreview('.local/photo-preview') : null;
const port = Number(process.env.PORT || 4173);
// Send the same headers as production.
const { headers: [{ headers }], redirects } = JSON.parse(await readFile('vercel.json', 'utf8'));
const moved = new Map(redirects.map(({source, destination}) => [source, destination]));
const siteHeaders = Object.fromEntries(headers.map(({ key, value }) => [key, value]));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function respond(req, res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, {
    ...siteHeaders,
    'Content-Type': type,
    'Cache-Control': 'no-store',
    ...(photoPreview ? {'X-Robots-Tag': 'noindex, nofollow'} : {}),
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    respond(req, res, 405, 'Method not allowed');
    return;
  }

  try {
    const pathname = req.url.split('?')[0];
    if (moved.has(pathname)) {
      res.setHeader('Location', moved.get(pathname));
      respond(req, res, 308, '');
      return;
    }
    if (wireframe && pathname.startsWith('/wireframe/')) {
      const name = pathname.slice('/wireframe/'.length, -4);
      if (pathname.endsWith('.svg') && Object.hasOwn(wire.files, name)) {
        respond(req, res, 200, wire.files[name], types['.svg']);
        return;
      }
    }
    if (photoPreview && localPhotos.has(pathname)) {
      respond(req, res, 200, await localPhotos.read(pathname), types['.webp']);
      return;
    }
    const route = pathname.replace(/\/$/, '') || '/';
    // Serve only the public routes and asset paths in either mode.
    const asset = pathname === '/styles.css' ||
      /^\/assets\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|webp|png|woff2)$/.test(pathname);
    if (asset) {
      const file = join(built ? 'dist' : '.', pathname.slice(1));
      respond(req, res, 200, await readFile(file), types[extname(file)]);
      return;
    }

    const found = Object.hasOwn(pages, route);
    const html = built
      ? await readFile(found ? join('dist', route.slice(1), 'index.html') : 'dist/404.html')
      : renderPage(await readFile('index.html', 'utf8'), route, wireframe ? { photos: wire.photos, wireframe: true } : photoPreview ? {photos: localPhotos.photos, photoPreview: true} : {});
    respond(req, res, found ? 200 : 404, html, types['.html']);
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
    respond(req, res, error.code === 'ENOENT' ? 404 : 500, 'Page unavailable');
  }
}).listen(port, '127.0.0.1', () =>
  console.log(`CPC preview: http://localhost:${server.address().port}`));
