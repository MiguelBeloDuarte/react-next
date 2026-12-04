# Labs 9, 10 e 11 — App em React & Next.js e DEISI Shop

Aplicação em React e Next.js da unidade curricular Desenvolvimento de Interfaces Web (DIW 26/27), Universidade Lusófona.

**App no Vercel:** [react-next-ashen.vercel.app](https://react-next-ashen.vercel.app/)

## Páginas

| Rota                | Lab | Conteúdo                                                                                                   |
| ------------------- | --- | ---------------------------------------------------------------------------------------------------------- |
| `/`                 | 9   | Introdução e componente `MagiaDoJSX` (variáveis com JSX e com string)                                      |
| `/sobre`            | 9   | Desenvolvimento web moderno                                                                                |
| `/caracteristicas`  | 9   | Lista feita com `map` a partir de um array; clicar numa característica destaca-a                           |
| `/tecnologias`      | 9   | Cartões gerados a partir de `app/data/tecnologias.json`, com likes por tecnologia                          |
| `/tecnologias/[id]` | 10  | Detalhe de uma tecnologia (rota dinâmica com `useParams`)                                                  |
| `/contador`         | 10  | Contador de 0 a 10 com cores, histórico e `localStorage`                                                   |
| `/input`            | 10  | Eco de um input, seletor de tecnologias e lista de tarefas (adicionar, editar, apagar)                     |
| `/produtos`         | 11  | **DEISI Shop**: pesquisa, ordenação, modal com o detalhe, carrinho (`localStorage`) e compra (`POST /buy`) |
| `/produtos/[id]`    | 11  | Detalhe de um produto (`ProdutoDetalhe`), com botão para voltar à loja                                     |
| `/categorias`       | 10  | Categorias da DEISIshop, com a imagem de um produto de cada                                                |
| `/categorias/[id]`  | 10  | Produtos de uma categoria (`/products?category_id=`)                                                       |

O footer mostra um relógio (`Relogio`) atualizado a cada segundo.

## Estrutura

```
app/
  layout.tsx                Header, main ({children}) e footer com Relogio e o ano atual
  page.tsx, sobre/, caracteristicas/, contador/, input/
  tecnologias/              lista e [id]/ (detalhe)
  produtos/                 lista e [id]/ (detalhe)
  categorias/               lista e [id]/ (produtos da categoria)
  data/tecnologias.json
components/
  Header, MagiaDoJSX, LikesButton
  TecnologiaCard, TecnologiaDetailsCard, ContadorPersonalizado (likes por título)
  Contador, InputEcho, SeletorTecno, Tarefas, Relogio
  ProdutoCard (+info, adicionar/remover do carrinho), ProdutoDetalhe, Comprar (POST /buy)
  EstadoPedido (a carregar / erro / vazio), ui/dialog (Dialog ao estilo shadcn/ui)
lib/deisishop.ts            URL da API, fetcher do useSWR e funções para imagens e preços
models/interfaces.ts        Tecnologia, Product, Rating, BuyResponse, Categoria
public/tecnologias/         logótipos SVG
```

## Correr localmente

```sh
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Notas

- O `create-next-app` atual (Next 16.5) liga `cacheComponents` no `next.config.ts`. Essa opção foi desligada porque faz falhar o build com o `new Date()` do footer, tal como é feito nas aulas.
- As imagens da API são autorizadas com `images.remotePatterns` no `next.config.ts` (o `images.domains` dos slides está obsoleto desde o Next 14).
- O `localStorage` só existe no browser, por isso é lido num `useEffect` e não no valor inicial do `useState` (a página também é gerada no servidor).
- O `vercel.json` indica ao Vercel que o projeto é Next.js (o projeto foi importado com o repositório ainda vazio e tinha ficado como site estático).
- O modal usa um `components/ui/dialog.tsx` igual ao Dialog do shadcn/ui, feito sobre o `@radix-ui/react-dialog` (o que o `npx shadcn add dialog` instala).
- O carrinho aceita o mesmo produto várias vezes (a API `POST /buy` também aceita ids repetidos) e é esvaziado depois de uma compra com sucesso.
- Logótipos das tecnologias: [Simple Icons](https://simpleicons.org) (licença CC0).
