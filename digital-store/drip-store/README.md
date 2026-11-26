# Digital Store

Projeto final de Front-end do curso Digital College: uma loja virtual feita com React, baseada na documentação e no design da Digital Store.

## Integrantes

- Maiara Pinheiro

## Páginas

- Home (`/`): galeria de imagens, coleções em destaque e produtos em alta
- Listagem de produtos (`/products`): busca, ordenação por preço e filtros
- Visualização do produto (`/product/:id`): galeria com miniaturas, buy box, opções de tamanho e cor e produtos recomendados

As páginas Categorias, Meus Pedidos, Cadastre-se e Entrar ainda não existem e mostram uma página de "em construção".

## Funcionalidades

- Campo de busca no cabeçalho que leva para `/products?filter=texto`
- Ordenar por menor ou maior preço
- Filtros por marca, categoria, gênero e estado funcionando de verdade
- Galeria com setas e miniaturas
- Seleção de tamanho e cor no produto
- Layout responsivo para telas menores

## Tecnologias

- React 18
- React Router DOM
- Vite
- CSS puro

## Como rodar o projeto

1. Instale o Node.js (versão 18 ou mais nova)
2. Abra o terminal na pasta do projeto
3. Instale as dependências:

```
npm install
```

4. Inicie o servidor de desenvolvimento:

```
npm run dev
```

5. Abra o endereço que aparecer no terminal (normalmente http://localhost:5173)

Para gerar a versão de produção, use `npm run build`.

## Estrutura de pastas

```
src/
├── assets/        ícones e logos
├── components/    Header, Footer, Logo, Section, ProductCard, ProductListing,
│                  Gallery, FilterGroup, ProductOptions, BuyBox, InfoLinks
├── data/          lista de produtos de exemplo
├── pages/         Layout, HomePage, ProductListingPage, ProductViewPage, NotFoundPage
├── utils/         formatação de preço
├── App.jsx        rotas
└── main.jsx       ponto de entrada
```

## Observações

Os produtos são dados de exemplo no arquivo `src/data/products.js`. As imagens vêm do repositório base do curso.
