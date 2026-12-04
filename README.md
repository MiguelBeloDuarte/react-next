# Lab 9 — App em React & Next.js

Primeira aplicação em React e Next.js da unidade curricular Desenvolvimento de Interfaces Web (DIW 26/27), Universidade Lusófona.

**App no Vercel:** [react-next-ashen.vercel.app](https://react-next-ashen.vercel.app/)

## Páginas

| Rota               | Conteúdo                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------- |
| `/`                | Introdução e componente `MagiaDoJSX` (variáveis com JSX e com string)                     |
| `/sobre`           | Desenvolvimento web moderno                                                               |
| `/caracteristicas` | Lista feita com `map` a partir de um array; clicar numa característica destaca-a          |
| `/tecnologias`     | Cartões gerados a partir de `app/data/tecnologias.json`, com logótipo, descrição e rating |

Todas as páginas têm um botão de likes (`LikesButton`) com a sua própria contagem guardada no `localStorage`.

## Estrutura

```
app/
  layout.tsx              moldura: Header, main ({children}) e footer com o ano atual
  page.tsx                rota /
  sobre/page.tsx          rota /sobre
  caracteristicas/page.tsx
  tecnologias/page.tsx
  data/tecnologias.json   dados das tecnologias
components/
  Header/                 título e menu de navegação (Link)
  MagiaDoJSX/
  TecnologiaCard/         cartão de uma tecnologia (Image)
  LikesButton/            useState + useEffect + localStorage, com a prop storageKey
models/interfaces.ts      interface Tecnologia
public/tecnologias/       logótipos SVG
```

## Correr localmente

```sh
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Notas

- O `create-next-app` atual (Next 16.5) liga `cacheComponents` no `next.config.ts`. Essa opção foi desligada porque faz falhar o build com o `new Date()` do footer, tal como é feito nas aulas.
- Logótipos das tecnologias: [Simple Icons](https://simpleicons.org) (licença CC0).
