export const LANGS = ['en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

/** A value that must exist in both languages: a missing translation fails the type check. */
export type L10n<T = string> = Record<Lang, T>;

export const HTML_LANG: L10n = { en: 'en-GB', pt: 'pt-BR' };
export const OG_LOCALE: L10n = { en: 'en_GB', pt: 'pt_BR' };
export const other = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en');

/** `path` is language-neutral ("/", "/links", "/#products"). English lives at the root, Portuguese under /pt. */
export const href = (lang: Lang, path: string) => (lang === 'en' ? path : `/pt${path}`);

/** Used by every `[...lang]` route. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'pt' }, props: { lang: 'pt' as Lang } },
];
