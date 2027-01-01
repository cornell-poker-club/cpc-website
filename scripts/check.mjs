import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { club, sponsors } from '../content.js';
import { guides } from '../education.js';
import { escape, pages, renderPage } from '../pages.js';

const count = (html, pattern) => (html.match(pattern) ?? []).length;

const output = new Map([['/404', await readFile('dist/404.html', 'utf8')]]);
for (const route of Object.keys(pages)) {
  output.set(route, await readFile(join('dist', route.slice(1), 'index.html'), 'utf8'));
}

for (const [route, html] of output) {
  assert.equal(count(html, /<h1\b/g), 1, `${route}: one page heading`);
  assert.equal(count(html, /aria-current="(?:page|true)"/g), route === '/404' ? 0 : 1,
    `${route}: active nav`);
  assert.doesNotMatch(html, /\{\{\w+\}\}/, `${route}: resolved template markers`);
  assert.doesNotMatch(html, /leaderboard|poker-club-tracker/i, `${route}: no tracker links`);
  // The security policy in vercel.json blocks inline code and files from other sites.
  assert.doesNotMatch(html, /<style|<script(?![^>]*\ssrc=)|<[^>]+\s(?:style|on\w+)=/i,
    `${route}: no inline styles or scripts`);
  assert.doesNotMatch(html, /\ssrc(?:set)?=(?!"\/[^/])/, `${route}: local files only`);
  assert.doesNotMatch(html, /<img(?![^>]*\salt=)/, `${route}: image alt text`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, `${route}: unique ids`);

  for (const [, href] of html.matchAll(/\shref="([/#][^"]*)"/g)) {
    const [path, fragment] = href.split('#');
    if (path.endsWith('.css') || path.startsWith('/assets/')) {
      await stat('dist' + path);
      continue;
    }
    const target = output.get(path || route);
    assert.ok(target, `${route}: invalid link ${href}`);
    if (fragment) assert.ok(target.includes(`id="${fragment}"`), `${route}: invalid ${href}`);
  }
  for (const [, src] of html.matchAll(/\ssrc="([^"]*)"/g)) await stat('dist' + src);
}

const home = output.get('/');
assert.equal(count(home, /Fridays<\/span> <span>@ 4:45–7 PM/g), 1, 'meeting shown once');
assert.equal(count(home, /Olin Hall 245/g), 1);
assert.equal(count(home, /Any player, any stake\./g), 1, 'approved figurative motto');
assert.doesNotMatch(home.replace('Any player, any stake.', ''), /payout|\bstakes?\b|\$\d|\d+NL\b/i);
for (const id of ['events', 'next-tournament', 'join', 'faq-title']) assert.ok(home.includes(`id="${id}"`));
assert.match(home, /Date, location, format, and registration information TBA\./);
for (const html of output.values()) {
  assert.doesNotMatch(html, /wireframe-note|src="\/wireframe\/|<script|name="robots" content="noindex"/);
  assert.doesNotMatch(html, /href="\/(?:events|play)(?:[/"#])/);
  assert.doesNotMatch(html, /<form|<iframe/);
}
assert.equal(count(home, /class="photo(?: |")/g), 0, 'no photo placeholders in build');
assert.equal(count(output.get('/about'), /class="photo(?: |")/g), 0);
await assert.rejects(stat('dist/wireframe'), {code: 'ENOENT'});
await assert.rejects(stat('dist/app.js'), {code: 'ENOENT'});

const education = output.get('/education');
assert.equal(count(education, /<li><h2>/g), guides.length, 'guide rows');
for (const { title, author, url, lessons } of guides) {
  const html = output.get(url);
  assert.ok(education.includes(`href="${url}"`), `${url}: card link`);
  assert.ok(education.includes(`<h2>${escape(title)}</h2>`), `${url}: card title`);
  assert.ok(html.includes(`<h1>${escape(title)}</h1>`), `${url}: heading`);
  assert.ok(html.includes(`<p class="standfirst">by ${escape(author)}</p>`), `${url}: author`);
  assert.match(html, /<a href="\/education" aria-current="true">/, `${url}: active nav`);
  assert.match(html, /<a class="link" href="\/education">/, `${url}: back link`);
  for (const lesson of lessons) {
    const entry = `<a href="#${lesson.id}">${escape(lesson.title)}</a>`;
    assert.ok(html.includes(entry), `${lesson.id}: contents link`);
    const heading = `id="${lesson.id}"><h2>${escape(lesson.title)}</h2>`;
    assert.ok(html.includes(heading), `${lesson.id}: text`);
  }
  assert.equal(count(html, /<table>/g), count(html, /<div class="table-wrap">\s*<table>/g),
    `${url}: wrapped tables`);
}

const nlhe = guides.find(({ url }) => url === '/education/nlhe-fundamentals');
assert.equal(nlhe.lessons.at(-1).id, 'jargon', 'NLHE guide: jargon list is last');
assert.equal(count(output.get('/sponsors'), /<li class="sponsor">/g), sponsors.length, 'sponsors');

// Both pending and announced states retain the existing data contract.
club.nextTournament = { title: 'Test <Open>' };
let html = renderPage('{{main}}', '/');
assert.match(html, /Test &lt;Open&gt;/);
assert.match(html, /Date TBA · <span class="keep">Location TBA<\/span>/);
assert.doesNotMatch(html, /undefined/);
club.nextTournament = {title: 'Test <Open>', date: 'March 1', location: 'Room & Hall', description: 'Test format', registrationUrl: 'https://example.com/register'};
club.applications = 'https://example.com/apply';
html = renderPage('{{main}}', '/');
for (const text of ['Test &lt;Open&gt;', 'March 1', 'Room &amp; Hall', 'Test format', 'https://example.com/register', 'https://example.com/apply']) assert.ok(html.includes(text));
assert.doesNotMatch(html, /registration information TBA|Registration not yet announced|Application dates &amp; link TBA/);
club.nextTournament = club.applications = null;

const order = [...output.get('/sponsors').matchAll(/src="\/assets\/brands\/([^"]+)" alt="[^"]+"/g)].map(m => m[1]);
assert.deepEqual(order, ['citadel.svg','hrt.svg','jane-street.svg','polymarket.webp','pure-poker.svg','slowplay.webp','susquehanna.svg']);
const { photos: wirePhotos } = await import('./wireframe.mjs');
const shell = await readFile('index.html', 'utf8');
const preview = renderPage(shell, '/', {photos: wirePhotos, wireframe: true});
assert.match(preview, /wireframe-note/);
assert.equal(count(preview, /src="\/wireframe\//g), 3);
const aboutPreview = renderPage(shell, '/about', {photos: wirePhotos, wireframe: true});
assert.equal(count(aboutPreview, /class="photo portrait"/g), 11);
assert.equal(count(aboutPreview, /src="\/wireframe\/club.svg"/g), 6);
assert.match(renderPage(shell, '/about', {photos: {...wirePhotos, board: {'David Ma': wirePhotos.board['David Ma']}}}), /class="roster"/);

// In all local modes, the local server must stay up, serve only public files, and send the
// production headers.
const images = [...output.values()].flatMap((html) =>
  [...html.matchAll(/\ssrc="([^"]*)"/g)].map(([, src]) => [src, 200]));
const expected = {
  ...Object.fromEntries(images),
  '//': 200, '/assets/favicon.png': 200, '/assets/fonts/besley.woff2': 200, '/assets/fonts/libre-franklin.woff2': 200, '/app.js': 404,
  '//events': 404, '/nope': 404, '/pages.js': 404, '/assets/..%2fpackage.json': 404,
};
for (const mode of [[], ['--dist'], ['--wireframe']]) {
  const server = spawn(process.execPath, ['scripts/serve.mjs', ...mode], {
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  try {
    const signal = AbortSignal.timeout(10_000);
    const [line] = await once(server.stdout, 'data', { signal });
    const origin = String(line).match(/http:\S+/)[0];
    for (const [path, status] of Object.entries(expected)) {
      const response = await fetch(origin + path, { signal, redirect: 'manual' });
      assert.equal(response.status, status, `server ${mode}: ${path}`);
      assert.match(response.headers.get('content-security-policy'), /default-src 'self'/, path);
    }
    for (const [path, target] of [['/events','/#events'],['/events/','/#events'],['/play','/#join'],['/play/','/#join']]) {
      const response = await fetch(origin + path, { signal, redirect: 'manual' });
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), target);
    }
    const wire = mode.includes('--wireframe');
    assert.equal((await fetch(origin + '/wireframe/home.svg', { signal })).status, wire ? 200 : 404);
    const html = await (await fetch(origin + '/', {signal})).text();
    assert.equal(html.includes('wireframe-note'), wire);
    assert.equal(html.includes('src="/wireframe/home.svg"'), wire);
  } finally {
    server.kill();
  }
}

console.log(`Passed checks on ${output.size} pages and the local server.`);
