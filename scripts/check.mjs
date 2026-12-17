import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import vm from 'node:vm';
import { pageTitles } from '../content.js';
const source = await readFile('app.js', 'utf8');
const content = (await readFile('content.js', 'utf8')).replaceAll('export const ', 'const ');
const rendering = source.slice(source.indexOf('const escape'), source.indexOf('const route ='));
const routes = new Set(['/', '/events', '/education', '/play', '/about', '/sponsors']);
for (const page of Object.keys(pageTitles)) {
  const html = vm.runInNewContext(content + '\n' + rendering + '\n' + page + '()');
  assert.equal((html.match(/id="page-title"/g) || []).length, 1, page + ' has one title');
  assert.ok(!html.includes('undefined'), page + ' has no undefined content');
  assert.ok(!html.includes('file pending'), page + ' has no pending artwork');
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    assert.ok(routes.has(href.split('#')[0]), page + ': valid link ' + href);
  }
  for (const [, src] of html.matchAll(/src="(\/assets\/[^"]*)"/g)) {
    await stat('dist' + src);
  }
  if (page === 'education') {
    assert.equal((html.match(/<td\b/g) || []).length, 169, 'complete hand matrix');
    assert.ok(html.includes('25 ÷ 125 = 20%'), 'pot odds example');
    assert.ok(html.includes('role="tabpanel"'), 'accessible guide panels');
  }
  console.log('PASS ' + page + ': title, links, content, artwork');
}
for (const file of ['index.html', 'styles.css', 'app.js', 'content.js']) {
  assert.ok((await stat('dist/' + file)).size > 0, 'built ' + file);
}
console.log('PASS build output and all six page renderers');
