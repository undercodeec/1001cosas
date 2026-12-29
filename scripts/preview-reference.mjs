// Read-only visual preview. Third-party scripts, tracking and external imports
// are deliberately disabled. This never rewrites the supplied reference.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
const root = resolve(process.argv[2]);
const port = Number(process.argv[3] || 4325);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
createServer((req, res) => {
  const font = req.url.match(/^\/__montserrat-(400|500|600|700|800)\.ttf$/);
  if (font) {
    const bytes = readFileSync(resolve('public/fonts', `montserrat-${font[1]}.ttf`));
    res.writeHead(200, { 'Content-Type': 'font/ttf' }); res.end(bytes); return;
  }
  let path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (path === root) path = resolve(root, 'index.html');
  if (!path.startsWith(root + sep) || !existsSync(path)) { res.writeHead(404); res.end(); return; }
  try {
    let body = readFileSync(path);
    if (extname(path) === '.html') {
      body = body.toString().replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<link\b[^>]*href="https?:[^>]*>/gi, '').replace(/\son\w+="[^"]*"/gi, '');
      const fontCss = [400, 500, 600, 700, 800].map((weight) => `@font-face{font-family:Montserrat;src:url('/__montserrat-${weight}.ttf');font-weight:${weight}}`).join('');
      body = body.replace('</head>', '<meta http-equiv="Content-Security-Policy" content="default-src \'self\' data:; script-src \'none\'; style-src \'self\' \'unsafe-inline\'; font-src \'self\'; connect-src \'none\'; form-action \'none\'"><style>' + fontCss + '.scroll-trigger{opacity:1!important;transform:none!important;animation:none!important}.r3-cd[hidden]{display:block!important}</style></head>');
    } else if (extname(path) === '.css') body = body.toString().replace(/@import\s*(?:"[^"]*"|'[^']*'|url\([^)]*\))[^;]*;/g, '');
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
}).listen(port, '127.0.0.1', () => console.log(`Safe reference preview: http://127.0.0.1:${port}`));
