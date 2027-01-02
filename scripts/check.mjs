import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, stat, mkdtemp, writeFile, symlink, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { loadPhotoPreview } from './photo-preview.mjs';
import { club, sponsors } from '../content.js';
import { photos as approvedPhotos } from '../photos.js';
import { guides, lessonBody } from '../education.js';
import { escape, pages, renderPage } from '../pages.js';
import { recaps, recapBody } from '../recaps.js';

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
assert.match(home, /Tournament details TBA\./);
assert.doesNotMatch(home, /From the archive/);
for (const html of output.values()) {
  assert.doesNotMatch(html, /wireframe-note|src="\/wireframe\/|<script|name="robots" content="noindex"/);
  assert.doesNotMatch(html, /href="\/(?:events|play)(?:["#]|\/["#])/);
  assert.doesNotMatch(html, /<form|<iframe/);
}
assert.equal(count(home, /class="photo(?: |")/g), 1 + approvedPhotos.events.length);
const about = output.get('/about');
assert.equal(count(about, /class="photo portrait"/g), 9);
assert.equal(count(about, /class="portrait portrait-initials"/g), 2);
assert.match(about, /portrait-initials" aria-hidden="true">RL<\/div><h3>Ron Lui<\/h3>/);
assert.match(about, /portrait-initials" aria-hidden="true">BVD<\/div><h3>Bryan Da Silva<\/h3>/);
assert.doesNotMatch(about, /bryan-da-silva\.webp|preview-photos/);
assert.equal(count(about, /class="photo(?: |")/g), 9 + approvedPhotos.gallery.length);
await assert.rejects(stat('dist/assets/photos/bryan-da-silva.webp'), {code: 'ENOENT'});
await assert.rejects(stat('dist/wireframe'), {code: 'ENOENT'});
await assert.rejects(stat('dist/app.js'), {code: 'ENOENT'});

// Archive body wording and captions are preserved exactly, with local photo assets.
assert.deepEqual(recaps.map(r => [r.slug, r.author, r.date, r.images.length]), [
  ['season-recap-2024-2025', 'Ian Yang', '2025-07-04', 29],
  ['cornell-sig-high-roller-2025', 'Ian Yang', '2025-04-24', 3],
  ['chessxpoker', 'Kimmy Liu', '2024-06-23', 11],
  ['cornell-wsop-2024', 'Kimmy Liu', '2024-03-16', 7],
]);
const digest = value => createHash('sha256').update(value).digest('hex');
for (const recap of recaps) {
  const route = '/events/' + recap.slug;
  const page = output.get(route);
  assert.ok(home.includes(`href="${route}"`));
  assert.ok(page.includes(`<h1>${escape(recap.title)}</h1>`));
  assert.ok(page.includes(`Written by ${recap.author}`));
  assert.ok(page.includes(`datetime="${recap.date}"`));
  assert.doesNotMatch(page, /Original article, author credit|original archive lists/);
  if (recap.slug === 'cornell-wsop-2024') {
    assert.equal(recap.dateKind, 'event');
    assert.ok(page.includes('Event held March 16, 2024'));
    assert.ok(home.includes('Event held March 16, 2024'));
  }
  const body = recapBody(recap);
  assert.ok(page.includes(body), route + ': original body');
  assert.equal(digest(body.replace(/<[^>]*>/g, '')), recap.textSha256, route + ': exact archival text');
  assert.equal(count(body, /<img\b/g), recap.images.length);
  assert.deepEqual([...body.matchAll(/<img\s+src="([^"]+)"/g)].map(m => m[1]), recap.images.map(i => i.src));
  const originalGlyphs = body.replace(/<[^>]*>/g, '').match(/[♥❤♠♣♦]\uFE0F?|🏆|🥈|🥉/gu) ?? [];
  assert.equal(count(body, /class="recap-icon recap-icon-/g), originalGlyphs.length);
  for (const icon of body.matchAll(/class="recap-icon recap-icon-([a-z]+)" role="img" aria-label="[^"]+"/g)) {
    await stat(`dist/assets/recap-icons/${icon[1]}.svg`);
  }
  assert.doesNotMatch(body, /data-photo=|squarespace-cdn|<script|<iframe/);
  for (const image of recap.images) {
    assert.ok(body.includes(`src="${image.src}"`), image.src);
    assert.equal(digest(await readFile('dist' + image.src)), image.sha256, image.src);
  }
}

const education = output.get('/education');
assert.match(education, /Various strategy guides authored by experienced players\./);
assert.equal(count(education, /class="chapter-list"/g), guides.filter(g => !g.standalone).length);
for (const guide of guides) {
  assert.ok(education.includes(escape(guide.title)));
  assert.ok(education.includes('by ' + escape(guide.author)));
  for (const [index, lesson] of guide.lessons.entries()) {
    const path = guide.standalone ? guide.url : guide.url + '/' + lesson.id;
    const html = output.get(path);
    assert.ok(html, `${path}: built chapter`);
    assert.ok(education.includes(`href="${path}"`), `${path}: index link`);
    if (!guide.standalone) assert.ok(education.includes(`id="${lesson.id}"`), 'legacy chapter anchor');
    assert.ok(html.includes(`<h1>${escape(lesson.title)}</h1>`));
    assert.ok(html.includes('by ' + escape(guide.author)));
    assert.match(html, /<a href="\/education" aria-current="true">/);
    assert.match(html, /<a class="link" href="\/education">(?:All chapters|Back to Education)<\/a>/);
    assert.equal(count(html, /class="lesson"/g), 1, 'one chapter per page');
    const body = lessonBody(guide, lesson.id).replace(/<(\/?)[hH]([34])>/g, (_, slash, level) => `<${slash}h${Number(level)-1}>`);
    assert.ok(html.replace(/<h2 id="topic-\d+">/g, '<h2>').includes(body), `${path}: source text matches`);
    const topics = [...html.matchAll(/<h2 id="(topic-\d+)">/g)];
    if (topics.length >= 3) {
      assert.equal(count(html, /class="lesson-index"/g), 1);
      for (const [,id] of topics) assert.ok(html.includes(`href="#${id}"`));
    }
    for (const offset of [-1, 1]) {
      const other = guide.lessons[index + offset];
      if (other) assert.ok(html.includes(`href="${guide.url}/${other.id}"`), 'adjacent chapter link');
    }
    assert.equal(count(html, /<table>/g), count(html, /<div class="table-wrap">\s*<table>/g));
  }
}
const nlhe = guides.find(({ url }) => url === '/education/nlhe-fundamentals');
assert.equal(nlhe.lessons.length, 6);
const quickstart = output.get('/education/quickstart');
const core = output.get('/education/nlhe-fundamentals/fundamentals');
for (const topic of ['How a hand works', 'Hand rankings', 'Card notation']) {
  assert.ok(quickstart.includes(topic), 'basic rules retained in quickstart');
  assert.ok(!core.includes(topic), 'basic rules excluded from core strategy');
}
for (const topic of ['Thinking in ranges', 'Equity, EV and pot odds', 'Equity realization',
  'Balance and range protection', 'Implied odds', 'Draws and outs', 'The rule of 4 and 2']) {
  assert.ok(core.includes(topic), `core concept retained: ${topic}`);
}
assert.match(core, /href="\/education\/quickstart"/);
assert.ok(lessonBody(nlhe, 'fundamentals').replace(/<[^>]+>/g,' ').trim().split(/\s+/).length < 1400, 'short core chapter');
assert.equal(count(home, /href="https:\/\/discord\.gg\/frE8aquvk4"/g), 1, 'one Discord link on Home');
assert.ok(home.indexOf('id="join"') < home.indexOf('id="next-tournament"'));
assert.equal(count(home, /Tournament details TBA\./g), 1);
assert.equal(count(home, /Where are announcements\?/g), 0, 'announcement FAQ removed');
assert.match(home, /Catch club announcements/);
assert.match(home, /Come play, learn the rules, or just meet the club/);
assert.equal(nlhe.author, 'Kyle Chun');
assert.equal(nlhe.lessons.at(-1).id, 'jargon', 'NLHE guide: glossary is last');
for (const html of output.values()) {
  assert.equal(count(html, />Join CPC<\/a>/g), 1, 'one sitewide Join CPC link');
  assert.doesNotMatch(html, /<a href="\/#join">Join<\/a>/);
  assert.doesNotMatch(html, /kylepunts/);
}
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
assert.doesNotMatch(preview, /wireframe-note/);
assert.match(preview, /name="robots" content="noindex"/);
assert.equal(count(preview, /src="\/wireframe\//g), 3);
const aboutPreview = renderPage(shell, '/about', {photos: wirePhotos, wireframe: true});
assert.equal(count(aboutPreview, /class="photo portrait"/g), 11);
assert.equal(count(aboutPreview, /src="\/wireframe\/club.svg"/g), 6);
assert.match(renderPage(shell, '/about', {photos: {...wirePhotos, board: {'David Ma': wirePhotos.board['David Ma']}}}), /class="roster"/);

// Local photo preview cannot expose unlisted files or affect production rendering.
const photoRoot = await mkdtemp(join(tmpdir(), 'cpc-photo-check-'));
try {
  const sample = {src: '/preview-photos/david.webp', width: 100, height: 100, alt: 'David Ma'};
  const manifest = {home: null, events: [], board: {'David Ma': sample}, gallery: [], previewPartialBoard: true};
  const bytes = Buffer.from('synthetic bytes; no actual photo');
  await writeFile(join(photoRoot, 'david.webp'), bytes);
  await writeFile(join(photoRoot, 'unlisted.webp'), bytes);
  const setManifest = data => writeFile(join(photoRoot, 'manifest.json'), JSON.stringify(data));
  await setManifest(manifest);
  const local = await loadPhotoPreview(photoRoot);
  assert.deepEqual(await local.read(sample.src), bytes);
  for (const url of ['/preview-photos/unlisted.webp', '/preview-photos/manifest.json', '/preview-photos/../secret.webp', '/preview-photos/%64avid.webp']) {
    assert.equal(local.has(url), false);
    await assert.rejects(local.read(url));
  }
  const partial = renderPage(shell, '/about', {photos: local.photos, photoPreview: true});
  assert.match(partial, /name="robots" content="noindex"/);
  assert.equal(count(partial, /class="photo portrait"/g), 1);
  assert.equal(count(partial, /class="portrait portrait-initials" aria-hidden="true"/g), 10);
  assert.match(partial, /<h3>Ron Lui<\/h3>/);
  assert.match(renderPage(shell, '/about', {photos: local.photos}), /class="roster"/);
  assert.doesNotMatch(output.get('/about'), /preview-photos/);
  await assert.rejects(stat('dist/preview-photos'), {code: 'ENOENT'});
  for (const entry of [{...sample, src:'/preview-photos/../david.webp'}, {...sample, src:'/assets/david.webp'},
    {...sample, width:0}, {...sample, alt:''}, {...sample, unexpected:true}]) {
    await setManifest({...manifest, board: {'David Ma':entry}});
    await assert.rejects(loadPhotoPreview(photoRoot));
  }
  await setManifest({...manifest, events:[null]});
  await assert.rejects(loadPhotoPreview(photoRoot));
  await rm(join(photoRoot,'david.webp'));
  await symlink(join(photoRoot,'unlisted.webp'),join(photoRoot,'david.webp'));
  await setManifest(manifest);
  await assert.rejects(loadPhotoPreview(photoRoot));
  await assert.rejects(local.read(sample.src));
} finally { await rm(photoRoot, {recursive: true, force: true}); }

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
    for (const [path, target] of [['/events','/#events'],['/events/','/#events'],['/play','/#join'],['/play/','/#join'],['/education/nlhe-fundamentals','/education'],['/education/nlhe-fundamentals/','/education']]) {
      const response = await fetch(origin + path, { signal, redirect: 'manual' });
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), target);
    }
    const wire = mode.includes('--wireframe');
    assert.equal((await fetch(origin + '/wireframe/home.svg', { signal })).status, wire ? 200 : 404);
    const html = await (await fetch(origin + '/', {signal})).text();
    assert.equal(html.includes('wireframe-note'), false);
    assert.equal(html.includes('name="robots" content="noindex"'), wire);
    for (const route of Object.keys(pages)) assert.equal((await fetch(origin + route, {signal})).status, 200);
    assert.equal(html.includes('src="/wireframe/home.svg"'), wire);
  } finally {
    server.kill();
  }
}

console.log(`Passed checks on ${output.size} pages and the local server.`);
