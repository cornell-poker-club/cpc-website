import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages, renderPage } from '../pages.js';

const shell = await readFile('index.html', 'utf8');
// Clear generated output so removed pages and assets cannot survive a rebuild.
await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await Promise.all(['styles.css', 'app.js', 'assets'].map((path) =>
  cp(path, join('dist', path), { recursive: true })));

for (const route of Object.keys(pages)) {
  const directory = join('dist', route.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), renderPage(shell, route));
}

await writeFile('dist/404.html', renderPage(shell, '/404'));
console.log(`Built ${Object.keys(pages).length} pages into dist/`);
