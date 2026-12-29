// Serves dist/ with the same rules as GitHub Pages: /links -> links.html, /pt -> /pt/, and 404.html for the rest.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = 'dist', PORT = Number(process.env.PORT ?? 4321);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const base = join(ROOT, path);
  const file = path.endsWith('/') ? join(base, 'index.html') : [base, `${base}.html`].find(isFile);
  if (!file && isFile(join(base, 'index.html'))) return res.writeHead(301, { Location: `${path}/` }).end();
  const found = file && isFile(file);
  const target = found ? file : join(ROOT, '404.html');
  const type = TYPES[extname(target)] ?? 'application/octet-stream';
  let body = readFileSync(target);
  const headers = { 'Content-Type': type, 'Cache-Control': 'max-age=600' };
  if (/text|xml/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '')) { body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; }
  res.writeHead(found ? 200 : 404, headers).end(body);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
