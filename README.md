# vitormelo.dev

Site oficial de **Vitor Melo**: desenvolvedor back-end e criador independente de produtos digitais. Reúne a vitrine dos produtos, o portfólio profissional e a central de links, em inglês britânico e português do Brasil.

[vitormelo.dev](https://vitormelo.dev) · [LinkedIn](https://www.linkedin.com/in/vitordutramelo) · [Instagram](https://instagram.com/vitormelodev)

## Páginas

| Inglês | Português | Conteúdo |
|---|---|---|
| `/` | `/pt/` | Página inicial, com o produto em destaque |
| `/products/<slug>` | `/pt/products/<slug>` | Página de cada produto |
| `/links` | `/pt/links` | Central de links para a bio do Instagram |
| `/portfolio` | `/pt/portfolio` | Portfólio profissional e currículo |
| `/about`, `/contact` | `/pt/about`, `/pt/contact` | Sobre e contato |

## Desenvolvimento

Requer Node.js 22.12 ou mais recente.

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera `dist/` |
| `npm run serve` | Serve `dist/` com as mesmas regras do GitHub Pages |
| `npm test` | Verifica `dist/` e roda os testes no navegador (rode o build antes) |
| `npm run check:external` | Testa os links externos |
| `npm run images` | Refaz composições, imagens de compartilhamento e ícones |

## Documentação

- [Arquitetura](docs/ARQUITETURA.md)
- [Produtos: como alterar textos, links, status e destaque](docs/PRODUTOS.md)
- [Publicação e analytics](docs/DEPLOY.md)
- [Histórico de alterações](CHANGELOG.md)

## Direitos

London Quest, Focus Coffee, The Vilage e Porquin Finance são produtos comerciais autorais, com código privado. Nomes, logotipos, artes e capturas não podem ser reutilizados sem autorização, qualquer que seja a licença do código deste site. Fontes derivadas de Source Serif 4, sob a licença OFL (`src/assets/fonts/OFL-LICENSE.txt`).
