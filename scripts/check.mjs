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

for (const route of ['/events', '/play']) {
  assert.doesNotMatch(output.get(route), /payout|\bstakes?\b|\$\d|\d+NL\b/i,
    `${route}: no payouts or stakes`);
}

const education = output.get('/education');
assert.equal(count(education, /<article class="card/g), guides.length, 'guide cards');
for (const { title, author, url, lessons } of guides) {
  const html = output.get(url);
  assert.ok(education.includes(`href="${url}"`), `${url}: card link`);
  assert.ok(education.includes(`<h2>${escape(title)}</h2>`), `${url}: card title`);
  assert.ok(html.includes(`<h1>${escape(title)}</h1>`), `${url}: heading`);
  assert.ok(html.includes(`<p>by ${escape(author)}</p>`), `${url}: author`);
  assert.match(html, /<a href="\/education" aria-current="true">/, `${url}: active nav`);
  assert.match(html, /<a class="button[^"]*" href="\/education">/, `${url}: back link`);
  for (const lesson of lessons) {
    const entry = `<a href="#${lesson.id}">${escape(lesson.title)}</a>`;
    assert.ok(html.includes(entry), `${lesson.id}: contents link`);
    const heading = `id="${lesson.id}">\n    <h2>${escape(lesson.title)}</h2>`;
    assert.ok(html.includes(heading), `${lesson.id}: text`);
  }
  assert.equal(count(html, /<table>/g), count(html, /<div class="table-wrap">\s*<table>/g),
    `${url}: wrapped tables`);
}

const nlhe = guides.find(({ url }) => url === '/education/nlhe-fundamentals');
assert.equal(nlhe.lessons.at(-1).id, 'jargon', 'NLHE guide: jargon list is last');
assert.equal(count(output.get('/sponsors'), /<li class="sponsor">/g), sponsors.length, 'sponsors');

// A tournament can be announced before its date, location, or registration link is known.
club.nextTournament = { title: 'Test <Open>' };
for (const route of ['/', '/events']) {
  const html = renderPage('{{main}}', route);
  assert.match(html, /Test &lt;Open&gt;/, `${route}: tournament title`);
  assert.match(html, /Date TBA · Location TBA/, `${route}: missing tournament details`);
  assert.doesNotMatch(html, /undefined/, `${route}: missing tournament details`);
}

// In both modes, the local server must stay up, serve only public files, and send the
// production headers.
const images = [...output.values()].flatMap((html) =>
  [...html.matchAll(/\ssrc="([^"]*)"/g)].map(([, src]) => [src, 200]));
const expected = {
  ...Object.fromEntries(images),
  '//': 200, '/events/': 200, '/assets/favicon.png': 200,
  '//events': 404, '/nope': 404, '/pages.js': 404, '/assets/..%2fpackage.json': 404,
};
for (const mode of [[], ['--dist']]) {
  const server = spawn(process.execPath, ['scripts/serve.mjs', ...mode], {
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  try {
    const signal = AbortSignal.timeout(10_000);
    const [line] = await once(server.stdout, 'data', { signal });
    const origin = String(line).match(/http:\S+/)[0];
    for (const [path, status] of Object.entries(expected)) {
      const response = await fetch(origin + path, { signal });
      assert.equal(response.status, status, `server ${mode}: ${path}`);
      assert.match(response.headers.get('content-security-policy'), /default-src 'self'/, path);
    }
  } finally {
    server.kill();
  }
}

console.log(`Passed checks on ${output.size} pages and the local server.`);
