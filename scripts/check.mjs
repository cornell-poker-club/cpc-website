import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { guides } from '../education.js';
import { escape, pages } from '../pages.js';

const output = new Map();
for (const route of Object.keys(pages)) {
  output.set(route, await readFile(join('dist', route.slice(1), 'index.html'), 'utf8'));
}

for (const [route, html] of output) {
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route}: one page heading`);
  assert.equal((html.match(/aria-current="(?:page|true)"/g) ?? []).length, 1,
    `${route}: active nav`);
  assert.doesNotMatch(html, /\{\{\w+\}\}/, `${route}: resolved template markers`);

  for (const [, href] of html.matchAll(/href="([/#][^"]*)"/g)) {
    const [path, fragment] = href.split('#');
    if (path.endsWith('.css') || path.startsWith('/assets/')) {
      await stat('dist' + path);
      continue;
    }
    const target = output.get(path || route);
    assert.ok(target, `${route}: invalid link ${href}`);
    if (fragment) assert.ok(target.includes(`id="${fragment}"`), `${route}: invalid ${href}`);
  }

  for (const [, src] of html.matchAll(/src="(\/[^"]*)"/g)) {
    await stat('dist' + src);
  }
  assert.match(html, /<link rel="icon" href="\/assets\/favicon\.png"/, `${route}: tab icon`);
  assert.doesNotMatch(html, /assets\/artwork\//, `${route}: no illustrations`);
  assert.doesNotMatch(html, /leaderboard|poker-club-tracker/i, `${route}: no tracker links`);
}

assert.doesNotMatch(output.get('/about'), /Alumni Placements|Alumni details/i);

const education = output.get('/education');
assert.match(education, /<h1[^>]*>Education\.<\/h1>/);
assert.equal((education.match(/<article class="card/g) ?? []).length, guides.length, 'guide cards');
for (const { title, author, url, lessons } of guides) {
  const html = output.get(url);
  assert.ok(education.includes(`href="${url}"`), `${url}: card link`);
  assert.ok(education.includes(`<h2>${escape(title)}</h2>`), `${url}: card title`);
  assert.ok(html.includes(`<h1 id="page-title">${escape(title)}</h1>`), `${url}: heading`);
  assert.ok(html.includes(`<p>by ${escape(author)}</p>`), `${url}: author`);
  assert.match(html, /<a href="\/education" aria-current="true">/, `${url}: active nav`);
  assert.match(html, /<a class="button[^"]*" href="\/education">/, `${url}: back link`);
  for (const lesson of lessons) {
    const entry = `<a href="#${lesson.id}">${escape(lesson.title)}</a>`;
    assert.ok(html.includes(entry), `${lesson.id}: contents link`);
    const heading = `id="${lesson.id}">\n    <h2>${escape(lesson.title)}</h2>`;
    assert.ok(html.includes(heading), `${lesson.id}: text`);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, `${url}: unique ids`);
  assert.equal((html.match(/<table>/g) ?? []).length,
    (html.match(/<div class="table-wrap">\s*<table>/g) ?? []).length, `${url}: wrapped tables`);
}

const nlhe = guides.find(({ url }) => url === '/education/nlhe-fundamentals');
assert.equal(nlhe.lessons.at(-1).id, 'jargon', 'NLHE guide: jargon list is last');

assert.match(output.get('/play'), /What are the stakes\?/);
assert.match(output.get('/play'), /Pot-Limit Omaha \(PLO\)/);
assert.equal((output.get('/sponsors').match(/<li class="sponsor">/g) ?? []).length, 7);
assert.match(output.get('/sponsors'), /Contact Us/);
assert.match(await readFile('dist/404.html', 'utf8'), /This seat is empty/);

console.log(`Passed ${output.size} page checks, asset and link checks, and the 404 page check.`);
