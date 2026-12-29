# Produtos

Tudo fica em `src/config/products.ts`. Depois de alterar, rode `npm run build` e `npm test`.

## Tarefas comuns

| Para | Altere |
|---|---|
| Trocar o produto principal | `priority`: o maior número ocupa o banner da página inicial e de `/links` |
| Esconder um produto | `visible: false`: ele sai das páginas, da central de links e do sitemap |
| Mudar o status | `availability`, `status` (linha curta) e `statusDetail` (explicação) |
| Mudar o link de inscrição | `signup` |
| Liberar acesso ou download | `download` |
| Adicionar o trailer do London Quest | `trailer`, com o vídeo, a capa e a página oficial |
| Trocar imagens | os arquivos em `src/assets/products/<slug>/`, depois `npm run images` |

O botão principal é o primeiro que existir entre `signup`, `download` e `follow`. Um link ausente não aparece no site.

O nome e a frase de cada produto também estão nas imagens de compartilhamento: ao mudá-los, atualize `scripts/make-images.mjs` e rode `npm run images`. Trocar o produto principal exige ajustar o teste "home leads with London Quest".

## Situação verificada em 2026-12-29

| Produto | Status | Link principal |
|---|---|---|
| London Quest | Beta gratuito aberto, 18+, vagas limitadas | <https://play.playlondonquest.com/> |
| Focus Coffee | App web no ar. Android em testes, fora do Google Play | <https://focus-coffee.vitordutra1125.workers.dev/> |
| The Vilage | Em desenvolvimento, com lista de lançamento aberta | <https://thevilage.net/#launch> |
| Porquin Finance | Em desenvolvimento, sem acesso público | Instagram de Vitor Melo |

- O London Quest não tem lista de espera: a inscrição é a criação de conta, na primeira tela do jogo. É o mesmo destino do botão "Jogar agora" do site oficial. Quando as vagas acabarem, mude `status`, `statusDetail` e o texto do botão.
- Não foi encontrado trailer oficial do London Quest.
- O trailer do The Vilage é carregado do site oficial do jogo.

## Regras

- Só use endereços confirmados. Não publique links para os repositórios dos produtos nem para ambientes de homologação.
- Não apresente os produtos como código aberto.
- Use só imagens aprovadas para divulgação. Nada de telas de repositórios privados, nomes de contas de teste ou dados internos.
- As capturas do London Quest mostram só a cena, como o botão de foto do jogo (tecla K).
- O Porquin Finance usa ilustrações originais (`*.svg`), porque ainda não há telas aprovadas. Quando houver, preencha `gallery` e a seção de imagens volta a aparecer.
