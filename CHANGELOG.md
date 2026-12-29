# Changelog

## Marca pessoal (2026-12-29, branch `feat/personal-brand-redesign`)

### Adicionado
- Página inicial com London Quest em destaque e cards de Focus Coffee, The Vilage e Porquin Finance.
- Página própria para cada produto, com status real, imagens oficiais e links verificados.
- Central de links em `/links`.
- Português do Brasil e inglês britânico em todas as páginas, com a preferência salva no navegador.
- Catálogo tipado de produtos (`src/config/products.ts`).
- SEO por página: canonical, hreflang, Open Graph com imagem própria, dados estruturados, sitemap e robots.txt.
- Contagem de visitas e cliques com GoatCounter, sem cookies. Fica desligada até o código do site ser preenchido.
- Testes no navegador, verificação do site gerado e workflow do GitHub Actions.

### Segurança
- Versões corrigidas de `css-what`, `css-select` e `domutils`, sem mudar o Astro. Detalhes em `docs/SEGURANCA.md`.

### Alterado
- O portfólio foi para `/portfolio`, com experiência, competências, serviços, projetos e currículo. Projetos técnicos e produtos comerciais ficam em seções separadas.
- A jornada, antes em uma janela, foi para `/about`.
- O site passou de HTML, CSS e JavaScript manuais para Astro, que continua gerando arquivos estáticos para o GitHub Pages.
- Novo ícone, no lugar do logotipo neon.

### Removido
- A janela de contagem regressiva do blog, que levava a uma seção vazia. "Dev Notes" continua no portfólio, como conteúdo em preparação.
- Ícones das tecnologias carregados de um site externo.

### Endereços antigos
- `/#projetos`, `/#sobre`, `/#servicos`, `/#blog` e `/#contato` levam às páginas novas.
- O currículo e as imagens em `/assets/` mantêm os mesmos endereços.
- A versão anterior está na branch `backup/pre-personal-brand-2026-12-29`.
