// Requests every external link in the built site. Needs open internet access. Some networks (LinkedIn, Instagram) refuse robots.
import { readdirSync, readFileSync } from 'node:fs';
const html = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => readFileSync(`dist/${f}`, 'utf8')).join('');
const urls = [...new Set([...html.matchAll(/<(?:a|video)\b[^>]*?(?:href|src)="(https:\/\/[^"#]+)/g)].map((m) => m[1]))];
const results = await Promise.all(urls.map(async (url) => {
  try {
    const r = await fetch(url, { headers: { Range: 'bytes=0-0' }, signal: AbortSignal.timeout(20000) });
    return [r.ok ? 'ok' : /linkedin|instagram|wa\.me/.test(url) ? 'check by hand' : 'FAIL', r.status, url];
  } catch (e) { return ['FAIL', e.cause?.code ?? e.name, url]; }
}));
for (const r of results.sort()) console.log(r.join('  '));
process.exitCode = results.some((r) => r[0] === 'FAIL') ? 1 : 0;
