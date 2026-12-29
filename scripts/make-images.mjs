// Composes the pictures made from official product screenshots, the share images and the site icons.
// Run `npm run images` after changing a source picture or a product's name or tagline. Results are committed.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const A = 'src/assets/products';
const MIME = { webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', jpeg: 'image/jpeg', woff2: 'font/woff2' };
const uri = (path) => `data:${MIME[path.split('.').pop()]};base64,${readFileSync(path).toString('base64')}`;
const fonts = `@font-face{font-family:D;src:url(${uri('src/assets/fonts/vm-display.woff2')})}@font-face{font-family:I;src:url(${uri('src/assets/fonts/vm-italic.woff2')})}`;
const base = `${fonts}*{box-sizing:border-box;margin:0}body{overflow:hidden;position:relative}img{display:block}.phone{position:absolute;border:10px solid #151719;border-radius:46px;overflow:hidden;background:#151719;box-shadow:0 30px 60px #0005}.phone img{width:100%;border-radius:34px}.win{position:absolute;border-radius:16px;overflow:hidden;box-shadow:0 30px 70px #0005}.win img{width:100%}`;

const browser = await chromium.launch();
async function shot(html, width, height, scale = 1) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.setContent(`<style>${base}body{width:${width}px;height:${height}px}</style>${html}`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  const png = await page.screenshot();
  await page.close();
  return png;
}

// Product compositions
const fc = `${A}/focus-coffee`, pf = `${A}/porquin-finance`;
writeFileSync(`${fc}/hero.png`, await shot(`<style>body{background:#1a8cff}</style>
  <div class="win" style="left:430px;top:70px;width:940px;height:640px;border:14px solid #fff;border-radius:40px"><img src="${uri(`${fc}/cosy.webp`)}" style="transform:scale(1.05)"></div>
  <div class="phone" style="left:1240px;top:130px;width:330px"><img src="${uri(`${fc}/focus-en.webp`)}"></div>`, 1700, 780, 1.4));
// Porquin Finance has no approved app screenshots: its pictures are original illustrations drawn for this site.
for (const [name, width] of [['hero', 2380], ['card', 1260], ['logo', 512]]) await sharp(`${pf}/${name}.svg`).resize(width).png({ palette: true }).toFile(`${pf}/${name}.png`);

// Closer crops for the cards
await sharp(`${A}/the-vilage/scene-day.webp`).extract({ left: 470, top: 230, width: 1240, height: 753 }).webp({ quality: 88 }).toFile(`${A}/the-vilage/card.webp`);
await sharp(`${fc}/cosy.webp`).extract({ left: 28, top: 120, width: 944, height: 573 }).webp({ quality: 92 }).toFile(`${fc}/card.webp`);

// Share images, 1200 × 630
mkdirSync('public/og', { recursive: true });
const og = async (file, { title, sub, img, pos = '50% 50%', kicker = 'vitor melo' }) => {
  const png = await shot(`<style>body{background:#f5f3ee;color:#151719}
    .t{position:absolute;left:64px;right:64px;top:44px}.k{font:34px D}.k b{color:#245d48}h1{font:${title.length > 26 ? 60 : 76}px/1.04 D;margin-top:20px;letter-spacing:-.015em}p{font:32px/1.25 I;margin-top:8px}
    .i{position:absolute;left:64px;right:64px;bottom:0;height:320px;object-fit:cover;width:1072px;border-radius:20px 20px 0 0;object-position:${pos}}</style>
    <div class="t"><div class="k">${kicker}<b>.</b></div><h1>${title}</h1><p>${sub}</p></div><img class="i" src="${uri(img)}">`, 1200, 630);
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${file}.jpg`);
};
const lq = `${A}/london-quest/square-night.webp`;
const cards = [
  ['home', { en: ['I build digital products', 'Backend developer & independent creator based in London.'], pt: ['Eu construo produtos digitais', 'Desenvolvedor back-end e criador independente, baseado em Londres.'] }, lq, '50% 40%'],
  ['portfolio', { en: ['Vitor Melo, Backend Developer', 'Node.js, TypeScript, PostgreSQL. Based in London.'], pt: ['Vitor Melo, Desenvolvedor Back-end', 'Node.js, TypeScript, PostgreSQL. Baseado em Londres.'] }, `${A}/the-vilage/scene-day.webp`, '50% 60%'],
  ['london-quest', { en: ['London Quest', 'Learn English. Explore London.'], pt: ['London Quest', 'Aprenda inglês. Explore Londres.'] }, lq, '50% 40%'],
  ['focus-coffee', { en: ['Focus Coffee', 'Your time. Your coffee. Your focus.'], pt: ['Focus Coffee', 'Seu tempo. Seu café. Seu foco.'] }, `${fc}/hero.png`, '50% 40%'],
  ['the-vilage', { en: ['The Vilage', 'Your real-life journey. Your fantasy world.'], pt: ['The Vilage', 'Sua jornada real. Seu mundo de fantasia.'] }, `${A}/the-vilage/scene-day.webp`, '50% 60%'],
  ['porquin-finance', { en: ['Porquin Finance', 'Small savings. Big achievements.'], pt: ['Porquin Finance', 'Pequenas economias. Grandes conquistas.'] }, `${pf}/hero.png`, '50% 60%'],
];
await Promise.all(cards.flatMap(([name, text, img, pos]) => ['en', 'pt'].map((l) => og(`${name}-${l}`, { title: text[l][0], sub: text[l][1], img, pos }))));

// Site icons: the "v." of the wordmark
const icon = (size, radius) => shot(`<style>body{background:transparent}div{width:512px;height:512px;border-radius:${radius}px;background:#151719;color:#f5f3ee;font:430px/1 D;text-align:center;padding-top:6px;letter-spacing:-.02em}b{color:#5fae8f}</style><div>v<b>.</b></div>`, 512, 512).then((p) => sharp(p).resize(size).png().toBuffer());
const transparent = async (size) => sharp(await icon(size, 0)).composite([{ input: Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}"/></svg>`), blend: 'dest-in' }]).png().toBuffer();
writeFileSync('public/icon-192.png', await transparent(192));
writeFileSync('public/icon-512.png', await transparent(512));
writeFileSync('public/apple-touch-icon.png', await icon(180, 0));
const ico = await transparent(48);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 48; head[7] = 48; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(ico.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, ico]));
await browser.close();
