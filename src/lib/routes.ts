import { visibleProducts } from '../config/products';

/** Every indexable page, language-neutral. */
export const ROUTES = ['/', '/links', '/about', '/portfolio', '/contact', ...visibleProducts.map((p) => `/products/${p.slug}`)];
