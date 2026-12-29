import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(directory, entry.name)) : [join(directory, entry.name)]);
}
const pages = files('dist').filter((path) => path.endsWith('.html'));
const urls = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const match of html.matchAll(/(?:src|href|poster|data-media-src|data-zoom-src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
    // Route URLs and fragments are not asset paths.
    if (!match[1].startsWith('//') && /\.[a-z0-9]{2,5}$/i.test(match[1])) urls.push(match[1]);
  }
}
const missing = [...new Set(urls.filter((url) => !existsSync(join('dist', url))))];
for (const path of ['dist/product.css']) {
  if (!existsSync(path)) continue;
  for (const match of readFileSync(path, 'utf8').matchAll(/url\(['"]?([^)'"?#]+)(?:[?#][^)'" ]*)?['"]?\)/g)) {
    if (/^(?:https?:|data:)/.test(match[1])) continue;
    const target = match[1].startsWith('/') ? join('dist', match[1]) : resolve(dirname(path), match[1]);
    if (!existsSync(target)) missing.push(`${path}: ${match[1]}`);
  }
}

console.log(`${pages.length} pages; ${urls.length} local asset references checked (${new Set(urls).size} distinct), plus product CSS fonts.`);
if (missing.length) {
  console.error('Missing assets:', missing);
  process.exitCode = 1;
} else {
  console.log('All local src/href assets exist.');
}
