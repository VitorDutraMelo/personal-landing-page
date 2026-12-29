# Publicação

Produção: GitHub Pages, no domínio `vitormelo.dev`.

## Primeira publicação da versão nova

A versão anterior era publicada direto da branch `main`. A nova precisa de build, então **a origem do Pages deve mudar antes do merge**. Sem isso, o GitHub publicaria o código-fonte e a página inicial sairia do ar.

1. No GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**. O site atual continua no ar.
2. Confirme que **Custom domain** ainda mostra `vitormelo.dev`.
3. Faça o merge de `feat/personal-brand-redesign` em `main`. O workflow `Site` testa e publica.
4. Confira `/`, `/links`, `/pt/`, o currículo e uma página de produto.

Nas próximas alterações, basta o merge em `main`. Pull requests e branches `feat/**` rodam os testes e não publicam.

## Voltar à versão anterior

**Settings → Pages → Source → Deploy from a branch**, com a branch `backup/pre-personal-brand-2026-12-29` e a pasta `/ (root)`.

## Analytics

O site usa o GoatCounter: gratuito, sem cookies e sem dados pessoais. Para ligar:

1. Crie uma conta em <https://www.goatcounter.com> e escolha um código.
2. Preencha `GOATCOUNTER_CODE` em `src/config/site.ts` e publique.

| Pergunta | Onde ver |
|---|---|
| Visitas à central de links | `/links` e `/pt/links` |
| Acessos ao portfólio | `/portfolio` e `/pt/portfolio` |
| Cliques por produto | eventos `click/product/<slug>/<origem>` |
| Inscrições no London Quest | eventos `click/signup/london-quest/<origem>` |
| Downloads do currículo | evento `click/cv/portfolio` |
| Origem do tráfego | Referrers e Campaigns |

`<origem>` é a página do clique: `home`, `links`, `product` ou `portfolio`. Na bio do Instagram, use `https://vitormelo.dev/links?utm_source=instagram` para identificar a origem mesmo quando o aplicativo a esconde. Visitantes que pedem para não ser rastreados (Do Not Track ou GPC) não são contados.

## Lighthouse

Medido em 2026-12-29 no build de produção servido localmente, com Lighthouse 13. Repita após a publicação, porque a rede real muda o desempenho.

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| `/` (celular) | 100 | 100 | 100 | 100 |
| `/links` (celular) | 100 | 100 | 100 | 100 |
| `/products/london-quest` (celular) | 99 | 100 | 100 | 100 |
| `/products/the-vilage` (celular) | 99 | 100 | 100 | 100 |
| `/products/focus-coffee` (celular) | 100 | 100 | 100 | 100 |
| `/products/porquin-finance` (celular) | 100 | 100 | 100 | 100 |
| `/portfolio` (celular) | 100 | 100 | 100 | 100 |
| `/` (computador) | 100 | 100 | 100 | 100 |
