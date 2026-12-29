# Arquitetura

O site é estático: o Astro gera HTML em `dist/` e o GitHub Pages serve os arquivos. Não há servidor, banco de dados nem framework no navegador.

## Por que Astro

O site anterior era uma página única em HTML manual, no GitHub Pages. Com 9 páginas em 2 idiomas, copiar cabeçalho, metadados e textos à mão geraria erros. O Astro mantém a mesma hospedagem gratuita, gera HTML puro e verifica os tipos do catálogo de produtos.

## Pastas

| Caminho | Conteúdo |
|---|---|
| `src/config/products.ts` | Catálogo dos produtos |
| `src/config/portfolio.ts` | Experiência, competências, serviços, projetos e jornada |
| `src/config/site.ts` | Redes sociais, WhatsApp, currículo e analytics |
| `src/i18n/` | Textos da interface e funções de idioma |
| `src/views/` | Conteúdo de cada página |
| `src/pages/[...lang]/` | Rotas: cada arquivo gera a versão em inglês e em português |
| `src/layouts/Base.astro` | `<head>`, SEO, cabeçalho e rodapé |
| `src/lib/client.ts` | O JavaScript comum: idioma e analytics |
| `public/` | Arquivos copiados sem alteração, inclusive `CNAME` e o currículo |
| `scripts/`, `tests/` | Verificações, servidor local, imagens e testes |

## Decisões

- **Idiomas.** Inglês na raiz e português em `/pt`. Os textos usam o tipo `L10n`, então uma tradução ausente quebra o build. A escolha do visitante fica em `localStorage` (`vm-lang`). Sem escolha salva, um navegador em português que chega a uma página em inglês vai para a versão em português.
- **URLs sem barra final.** O build gera `links.html`, que o GitHub Pages serve em `/links` sem redirecionar.
- **Redirecionamentos.** O GitHub Pages não os oferece. As âncoras antigas são tratadas na página inicial, e a barra final em `404.astro`.
- **Fontes.** Três recortes de Source Serif 4, servidos localmente (cerca de 67 KB no total).
- **Cores.** Marfim `#F5F3EE`, grafite `#151719`, verde `#245D48` e cinza `#B5B5B0`. O cinza serve só para linhas: como texto, não teria contraste suficiente. O texto secundário usa `#50534F`.
- **Imagens.** O Astro gera WebP em vários tamanhos. As composições em `hero.png` e `card.png` usam apenas telas e artes oficiais (`scripts/make-images.mjs`).
- **Segurança.** `scripts/check-dist.mjs` reprova o build se encontrar link para os repositórios privados dos produtos, endereço de homologação, padrão de segredo ou termo proibido no posicionamento.
