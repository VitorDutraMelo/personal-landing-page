import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PRODUCTS = ['london-quest', 'focus-coffee', 'the-vilage', 'porquin-finance'];
const PATHS = ['/', '/links', '/about', '/portfolio', '/contact', ...PRODUCTS.map((p) => `/products/${p}`)];
const ALL = PATHS.flatMap((p) => [p, `/pt${p}`]);
const WIDTHS = [360, 390, 768, 1024, 1440];

// External requests are never needed to test the site itself.
test.beforeEach(async ({ page }) => {
  await page.route((url) => url.hostname !== 'localhost', (r) => r.abort());
});

for (const path of ALL) {
  test(`${path}: loads, fits every width, passes axe`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/pt') ? 'pt-BR' : 'en-GB');
    await expect(page.locator('h1')).toHaveCount(1);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}px`).toBeLessThanOrEqual(width);
    }
    await page.evaluate(async () => {
      document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
      await Promise.all([...document.images].map((i) => i.decode()));
    });
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('home leads with London Quest, then the three other products', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('I build digital products.');
  await expect(page.locator('.banner h2')).toHaveText('London Quest');
  await expect(page.locator('.banner .btn')).toHaveAttribute('href', 'https://play.playlondonquest.com/');
  await expect(page.locator('.card h3')).toHaveText(['Focus Coffee', 'The Vilage', 'Porquin Finance']);
  await page.locator('.card').nth(1).click();
  await expect(page).toHaveURL('/products/the-vilage');
});

test('language: the switch keeps the page and the choice is remembered', async ({ page }) => {
  await page.goto('/products/focus-coffee');
  await page.getByRole('link', { name: 'PT, Ver em português' }).click();
  await expect(page).toHaveURL('/pt/products/focus-coffee');
  await page.goto('about:blank');
  await page.goto('/portfolio?ref=x');
  await expect(page).toHaveURL('/pt/portfolio?ref=x');
  await page.getByRole('link', { name: 'EN, View in English' }).click();
  await expect(page).toHaveURL('/portfolio');
  await page.goto('about:blank');
  await page.goto('/pt/');
  await expect(page).toHaveURL('/');
});

test.describe('Portuguese browser', () => {
  test.use({ locale: 'pt-BR' });
  test('first visit to /links arrives in Portuguese', async ({ page }) => {
    await page.goto('/links');
    await expect(page).toHaveURL('/pt/links');
    await expect(page.locator('.banner em')).toHaveText('Aprenda inglês. Explore Londres.');
  });
});

test('addresses from the previous site still work', async ({ page, request }) => {
  for (const [old, now] of [['#projetos', '/portfolio#projects'], ['#sobre', '/about'], ['#servicos', '/portfolio#services'], ['#blog', '/portfolio#notes'], ['#contato', '/contact']]) {
    await page.goto('about:blank');
    await page.goto(`/${old}`);
    await expect(page).toHaveURL(now);
  }
  await page.goto('/links/');
  await expect(page).toHaveURL('/links');
  await page.goto('/products');
  await expect(page).toHaveURL('/#products');
  const cv = await request.get('/assets/Vitor-Melo-Backend-Developer.pdf');
  expect(cv.headers()['content-type']).toBe('application/pdf');
});

test('unknown address shows the 404 page', async ({ page }) => {
  expect((await page.goto('/nope'))?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
});

test('keyboard: skip link and mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/about');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details.narrow nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('details.narrow nav')).toBeHidden();
  await expect(page.locator('summary')).toBeFocused();
});

test('technical projects never link to the commercial products’ repositories', async ({ page }) => {
  await page.goto('/portfolio');
  const links = await page.locator('a[href*="github.com"]').evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href));
  expect(links.length).toBeGreaterThan(5);
  for (const slug of PRODUCTS) expect(links.some((l) => l.endsWith(`/${slug}`))).toBe(false);
});
