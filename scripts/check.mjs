import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { pages } from '../pages.js';

const output = new Map();
for (const route of Object.keys(pages)) {
  output.set(route, await readFile(join('dist', route.slice(1), 'index.html'), 'utf8'));
}

for (const [route, html] of output) {
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route}: one page heading`);
  assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1, `${route}: active nav`);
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
  assert.doesNotMatch(html, /assets\/artwork\//, `${route}: no illustrations`);
  assert.doesNotMatch(html, /leaderboard|poker-club-tracker/i, `${route}: no tracker links`);
}

assert.doesNotMatch(output.get('/about'), /Alumni Placements|Alumni details/i);
assert.match(output.get('/education'), /Guides coming soon/);
assert.doesNotMatch(output.get('/education'), /Explore the guides|Practice &amp; resources/);
assert.match(output.get('/play'), /What are the stakes\?/);
assert.match(output.get('/play'), /Pot-Limit Omaha \(PLO\)/);
assert.equal((output.get('/sponsors').match(/<li class="sponsor">/g) ?? []).length, 7);
assert.match(output.get('/sponsors'), /Contact Us/);
assert.match(await readFile('dist/404.html', 'utf8'), /This seat is empty/);

console.log('Passed all six page checks, asset and link checks, and the 404 page check.');
