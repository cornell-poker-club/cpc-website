import { readFile, readdir, writeFile } from 'node:fs/promises';
let html = await readFile('index.html', 'utf8');
const css = await readFile('styles.css', 'utf8');
const content = (await readFile('content.js', 'utf8')).replaceAll('export const ', 'const ');
const images = {};
for (const directory of ['assets/artwork', 'assets/brands']) {
  for (const file of await readdir(directory)) {
    const mime = file.endsWith('.svg') ? 'image/svg+xml'
      : file.endsWith('.webp') ? 'image/webp' : null;
    if (!mime) continue;
    const path = '/' + directory + '/' + file;
    images[path] = 'data:' + mime + ';base64,' + (await readFile('.' + path)).toString('base64');
  }
}
html = html.replace(/src="(\/assets\/[^"]+)"/g, (attribute, path) =>
  images[path] ? 'src="' + images[path] + '"' : attribute);
let app = (await readFile('app.js', 'utf8')).replace(/^import .*?;\n/, '');
app = app.replace('const asset = path => path;', 'const imageData = ' + JSON.stringify(images) + ';\nconst asset = path => imageData[path];');
app = app.replace('const route = location.pathname', "const route = (new URLSearchParams(location.search).get('page') || '/')");
app += `
for (const anchor of document.querySelectorAll('a[href^="/"]')) {
  const [path, fragment] = anchor.getAttribute('href').split('#');
  anchor.setAttribute('href', '?page=' + encodeURIComponent(path) + (fragment ? '#' + fragment : ''));
}
`;
html = html.replace('<link rel="stylesheet" href="/styles.css">', '<style>' + css + '</style>')
  .replace('<script type="module" src="/app.js"></script>', '')
  .replace('<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">', '')
  .replace('</body>', '<script type="module">' + content + '\n' + app + '</script></body>');
await writeFile('preview.html', html);
console.log('Created preview.html — open directly in your browser; no server needed.');
