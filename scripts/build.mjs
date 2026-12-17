import { mkdir, copyFile, cp } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'content.js']) await copyFile(file, `dist/${file}`);
await cp('assets', 'dist/assets', { recursive: true });
// Directory entry points let static hosts serve each page without SPA rewrites.
for (const page of ['events', 'education', 'sponsors', 'about', 'play']) {
  await mkdir(`dist/${page}`, { recursive: true });
  await copyFile('index.html', `dist/${page}/index.html`);
}
console.log('Built six pages into dist/');
