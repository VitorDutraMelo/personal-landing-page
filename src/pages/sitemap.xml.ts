import { SITE } from '../config/site';
import { href, HTML_LANG, LANGS } from '../i18n';
import { ROUTES } from '../lib/routes';

export const GET = () => {
  const alternates = (path: string) =>
    LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE.url}${href(l, path)}"/>`).join('');
  const urls = ROUTES.flatMap((path) => LANGS.map((l) => `<url><loc>${SITE.url}${href(l, path)}</loc>${alternates(path)}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
