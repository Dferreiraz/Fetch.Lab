# 🌀 Beyblade Database

**Projeto de consumo de API REST com JavaScript**

Busca de Beyblades e artigos da Beyblade Wiki consumindo a Fandom API (MediaWiki), praticando requisições HTTP, busca textual, paginação e renderização dinâmica de cards.

![Beyblade Database](../docs/screenshots/beyblade-db-search.png)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Fandom API](https://img.shields.io/badge/Fandom_API-MediaWiki-0055A4?style=for-the-badge)

---

## 📑 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Como funciona a busca](#-como-funciona-a-busca)
- [Paginação](#-paginação)
- [Layout responsivo](#-layout-responsivo)
- [Falhas e nova tentativa](#-falhas-e-nova-tentativa)
- [Limitações conhecidas](#-limitações-conhecidas)
- [Como executar](#-como-executar)

---

## 📌 Sobre o projeto

O Beyblade Database consome a [Beyblade Fandom API](https://beyblade.fandom.com/api.php), uma API MediaWiki, para pesquisar Beyblades e artigos da Beyblade Wiki. A interface usa HTML5, Tailwind CSS via Play CDN `3.4.17` e JavaScript clássico, sem build, e faz parte do [Fetch.Lab](../README.md).

Diferente dos projetos de catálogo fixo, aqui o usuário digita um termo e os resultados vêm da busca textual da wiki.

## 🔍 Como funciona a busca

- **Endpoint:** `https://beyblade.fandom.com/api.php`
- **Parâmetros:** `action=query`, `list=search`, `srsearch={termo}`, `srlimit=10`, `sroffset={offset}`, `format=json` e `origin=*`.
- **Timeout:** 12 segundos, controlado com `AbortController`.
- **Validação:** a resposta precisa conter um array em `query.search`; outros formatos são tratados como contrato inválido.
- **Thumbnails:** uma segunda requisição (`prop=pageimages`) busca as imagens dos `pageid` retornados. Se ela falhar, os cards usam o SVG local.
- **Snippets:** quando a wiki devolve `snippet`, ele é limpo (tags e entidades) e exibido em no máximo 2 linhas. Como a Fandom costuma retornar o snippet vazio, o card mostra um texto de apoio com o número de palavras do artigo.
- **Deep link:** `?q=Valtryek` executa a busca automaticamente ao abrir a página.

## 📄 Paginação

A busca da MediaWiki retorna 10 resultados por página. O botão **Próximo** usa o `continue.sroffset` devolvido pela API, e **Anterior** volta 10 posições (mínimo 0). O contador “Página N” acompanha o offset atual.

## 📱 Layout responsivo

O grid usa 1 coluna em telas muito estreitas, 2 a partir de 480 px, **3 no tablet** (`sm:grid-cols-3`) e `auto-fit` a partir de `lg`. As imagens ficam em um quadro `4:3` com `object-contain`.

## ⚠️ Falhas e nova tentativa

O projeto diferencia tempo esgotado, erro HTTP, falha de rede, contrato da API e erro de execução. Cada tentativa recebe um `requestId` e um novo `AbortController`; respostas antigas são descartadas.

Estados:

- inicial, antes da primeira busca: **“Pesquise um Beyblade para começar”**;
- carregamento com `role="status"`, `aria-live` e `aria-busy`;
- erro com `role="alert"` e botão **“Tentar novamente”**;
- busca sem resultados com mensagem própria;
- fallback SVG de Beyblade quando a thumbnail falha.

## 🚧 Limitações conhecidas

- A Fandom API é externa e pode ficar indisponível, lenta ou impor limites de uso.
- A busca retorna no máximo 10 resultados por página; não há filtros por categoria ou namespace.
- A wiki frequentemente devolve `snippet` vazio; nesses casos o card exibe um texto de apoio em vez de um resumo real.
- As thumbnails vêm de `static.wikia.nocookie.net` e podem falhar; o fallback local é acionado.
- O Tailwind Play CDN compila em tempo de execução e não é indicado para produção madura.

## ▶️ Como executar

> ⚠️ **É necessário usar um servidor local (Live Server ou equivalente).** As thumbnails da Fandom não carregam em `file://` por CORS/bloqueio de hotlink; abrindo o HTML diretamente, os cards exibem apenas o fallback SVG.

1. Na raiz do repositório, inicie um servidor estático (Live Server no VS Code, `python -m http.server` ou equivalente) e acesse `beyblade-db/`.
2. Pesquise por **Valtryek**, **Dragoon** ou **Dranzer**.
3. Use **Próximo** e **Anterior** para navegar entre as páginas.
4. Para testar o erro e o retry, bloqueie `beyblade.fandom.com` nas ferramentas de desenvolvedor.
5. Para testar o fallback, bloqueie `static.wikia.nocookie.net`.

## 👨‍💻 Autor

**Davi Ferreira**

Desenvolvedor Front-End em evolução.

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=for-the-badge&logo=github)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Perfil-0A66C2?style=for-the-badge&logo=linkedin)](https://br.linkedin.com/in/davirobertoferreira)

---

<p align="center">
  <strong>Vai, Beyblade! Três, dois, um… Fetch!</strong>
</p>
