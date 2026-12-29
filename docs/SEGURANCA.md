# Segurança das dependências

Situação em 2026-12-29: `npm audit` sem vulnerabilidades, com Astro 7.5.4.

## O que foi reportado

Cinco alertas (2 altos, 3 moderados), todos da mesma cadeia: `astro` → `svgo` → `css-select` → `css-what` e `domutils`. São falhas de consumo excessivo de CPU ou estouro de pilha ao processar documentos ou seletores muito aninhados e, em `css-what`, de injeção de CSS em quem reaproveita o seletor.

## Impacto real neste site: nenhum identificado

- O Astro só carrega o `svgo` quando o otimizador de SVG experimental está ligado. Ele não está em `astro.config.mjs`, então esse código não é executado.
- São ferramentas de build. O site publicado é estático e não contém esses pacotes.
- Mesmo com o otimizador ligado, as entradas seriam os SVGs deste repositório, e não arquivos enviados por visitantes.

## Alternativas

| Opção | Resultado |
|---|---|
| **`overrides` no `package.json` (adotada)** | Usa `css-what` 8.1, `css-select` 7 e `domutils` 4.1.2, já corrigidos. Zera os alertas e mantém o Astro. O `svgo` pede versões anteriores, por isso foi testado com as novas: mesmo resultado |
| `npm audit fix --force` | Volta para o Astro 5.15.9. Mudança incompatível, sem ganho real. Não usar |
| Não mexer e aguardar | Seguro na prática, mas mantém os alertas |

## Manutenção

Quando uma versão nova do `svgo` já pedir as versões corrigidas, remova `css-what`, `css-select` e `domutils` de `overrides`, rode `npm install` e `npm audit`.
