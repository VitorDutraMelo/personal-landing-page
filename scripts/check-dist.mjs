// Checks the built site: internal links, metadata, translations, and nothing private or off-brand in public files.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'dist', SITE = 'https://vitormelo.dev';
const files = readdirSync(ROOT, { recursive: true }).map((f) => join(ROOT, f)).filter((f) => statSync(f).isFile());
const problems = [];
const bad = (file, msg) => problems.push(`${relative(ROOT, file)}: ${msg}`);
const resolve = (path) => ['', '.html', '/index.html', 'index.html'].map((s) => join(ROOT, path) + s).find((f) => existsSync(f) && statSync(f).isFile());

const FORBIDDEN = [
  [/github\.com\/VitorDutraMelo\/(london-quest|the-vilage|porquin-finance|focus-coffee)\b/i, 'link to a private product repository'],
  [/staging|\.env\b|paddle-sandbox|admin\.html/i, 'internal address or environment'],
  [/gh[pousr]_[A-Za-z0-9]{20,}|github_pat_|AKIA[0-9A-Z]{16}|AIza[\w-]{35}|sk[-_](live|test|ant)[-_]\w+|xox[bap]-|-----BEGIN [A-Z ]*PRIVATE KEY/, 'possible secret'],
  [/\bjunior\b|\bj[úu]nior\b|\bestudante\b|\bstudent\b/i, 'wording ruled out for positioning'],
  [/open[- ]source|código aberto/i, 'open-source claim'],
];
for (const f of files) if (/\.(map|env|ts|astro|md|sql|pem|key)$/.test(f)) bad(f, 'file type that should not be published');

const seen = new Map();
for (const f of files.filter((x) => /\.(html|js|css|xml|txt)$/.test(x))) {
  const text = readFileSync(f, 'utf8');
  for (const [re, msg] of FORBIDDEN) if (re.test(text)) bad(f, `${msg}: ${text.match(re)[0]}`);
  if (!f.endsWith('.html')) continue;

  for (const [, url] of text.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
    const [path, hash] = url.split('#');
    const target = resolve(decodeURIComponent(path.split('?')[0]));
    if (!target) bad(f, `broken link ${url}`);
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) bad(f, `missing anchor ${url}`);
  }
  for (const [img] of text.matchAll(/<img[^>]*>/g)) if (!/\salt(=|\s|>)/.test(img)) bad(f, 'image without alt');
  if (f.endsWith('404.html')) continue;

  const pick = (re) => text.match(re)?.[1];
  const canonical = pick(/rel="canonical" href="([^"]+)"/);
  if (!canonical || !resolve(canonical.replace(SITE, ''))) bad(f, `bad canonical ${canonical}`);
  if ((text.match(/rel="alternate" hreflang/g) ?? []).length !== 3) bad(f, 'expected en-GB, pt-BR and x-default');
  const image = pick(/property="og:image" content="([^"]+)"/);
  if (!image || !resolve(image.replace(SITE, ''))) bad(f, `missing share image ${image}`);
  for (const [key, value] of [['title', pick(/<title>([^<]+)/)], ['description', pick(/name="description" content="([^"]+)"/)]]) {
    if (!value) { bad(f, `no ${key}`); continue; }
    const id = `${key}|${value}`;
    if (seen.has(id)) bad(f, `same ${key} as ${seen.get(id)}`);
    seen.set(id, relative(ROOT, f));
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`check:dist OK, ${files.length} files`);
