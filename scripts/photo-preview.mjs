// Local review media only. No build or production module reads this manifest.
import { constants } from 'node:fs';
import { lstat, open, readFile, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { club } from '../content.js';

const slugPath = /^\/preview-photos\/([a-z0-9]+(?:-[a-z0-9]+)*\.webp)$/;
const members = new Set(club.board.flatMap(([names]) => names.split(' / ')));
const photoKeys = new Set(['src', 'width', 'height', 'alt', 'caption', 'focus']);
const validObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export async function loadPhotoPreview(directory) {
  if (!(await lstat(directory)).isDirectory()) throw new Error('Invalid photo preview directory');
  const root = await realpath(directory);
  const manifest = join(root, 'manifest.json');
  if (!(await lstat(manifest)).isFile()) throw new Error('Invalid photo preview manifest');
  const photos = JSON.parse(await readFile(manifest, 'utf8'));
  if (!validObject(photos) || Object.keys(photos).some(key =>
    !['home', 'events', 'board', 'gallery', 'previewPartialBoard'].includes(key)) ||
    !(photos.home === null || validObject(photos.home)) || !Array.isArray(photos.events) ||
    !Array.isArray(photos.gallery) || !validObject(photos.board) ||
    (photos.previewPartialBoard !== undefined && typeof photos.previewPartialBoard !== 'boolean') ||
    Object.keys(photos.board).some(name => !members.has(name))) {
    throw new Error('Invalid photo preview manifest structure');
  }
  const files = new Map();
  for (const entry of [...(photos.home ? [photos.home] : []), ...photos.events, ...Object.values(photos.board), ...photos.gallery]) {
    const valid = validObject(entry) && Object.keys(entry).every(key => photoKeys.has(key)) &&
      typeof entry.src === 'string' && slugPath.test(entry.src) &&
      [entry.width, entry.height].every(n => Number.isSafeInteger(n) && n > 0) &&
      typeof entry.alt === 'string' && entry.alt.trim().length > 0 &&
      (entry.caption === undefined || typeof entry.caption === 'string') &&
      (entry.focus === undefined || ['top', 'bottom'].includes(entry.focus));
    if (!valid) throw new Error('Invalid photo preview entry');
    const file = join(root, slugPath.exec(entry.src)[1]);
    if (!(await lstat(file)).isFile()) throw new Error('Invalid photo preview asset');
    files.set(entry.src, file);
  }
  return {
    photos,
    has: url => files.has(url),
    async read(url) {
      if (!files.has(url)) throw new Error('Unknown photo preview asset');
      // O_NOFOLLOW prevents later replacement with a symlink from escaping the allowlist.
      const handle = await open(files.get(url), constants.O_RDONLY | constants.O_NOFOLLOW);
      try {
        if (!(await handle.stat()).isFile()) throw new Error('Invalid photo preview asset');
        return await handle.readFile();
      } finally { await handle.close(); }
    },
  };
}
