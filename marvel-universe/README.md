# 🕷️ Marvel Universe

**Projeto de consumo de API REST com JavaScript**

Catálogo de heróis e vilões da Marvel Comics consumindo a Superhero API, praticando requisições HTTP, filtragem, ordenação e renderização dinâmica de cards.

![Marvel Universe Grid](../docs/screenshots/marvel-universe-grid.png)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Superhero API](https://img.shields.io/badge/Superhero_API-REST-E62429?style=for-the-badge)

---

## 📑 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Como funciona o carregamento](#-como-funciona-o-carregamento)
- [Filtro e ordenação](#-filtro-e-ordenação)
- [Layout responsivo](#-layout-responsivo)
- [Falhas e nova tentativa](#-falhas-e-nova-tentativa)
- [Limitações conhecidas](#-limitações-conhecidas)
- [Como executar](#-como-executar)

---

## 📌 Sobre o projeto

O Marvel Universe consome a [Superhero API (akabab)](https://github.com/akabab/superhero-api) para listar heróis e vilões da Marvel Comics. A interface usa HTML5, Tailwind CSS via Play CDN `3.4.17` e JavaScript clássico, sem build, e faz parte do [Fetch.Lab](../README.md).

## 🔄 Como funciona o carregamento

- **Endpoint:** `https://akabab.github.io/superhero-api/api/all.json`
- **Timeout:** 12 segundos, controlado com `AbortController`.
- **Validação:** a resposta precisa ser um array; outros formatos são tratados como contrato inválido.
- **Conteúdo:** nome, editora, alinhamento (herói/vilão) e os powerstats de inteligência, força e velocidade.
- **Imagens:** são aceitas `images.lg`, `images.md`, `images.sm` e `images.xs`, sempre priorizando a maior disponível.
- **Estado vazio:** se nenhum personagem da Marvel for encontrado, a página informa o ocorrido.

## 🦸 Filtro e ordenação

A API retorna um catálogo com personagens de várias editoras (Marvel, DC e outras). O projeto mantém apenas os registros em que `biography.publisher === "Marvel Comics"` e ordena o resultado alfabeticamente por `name` com `localeCompare`.

O contador exibido no topo é atualizado com o total real após o carregamento (mais de 250 personagens Marvel na API atual).

## 📱 Layout responsivo

O grid usa 1 coluna em telas muito estreitas, 2 a partir de 480 px, **3 no tablet** (`sm:grid-cols-3`) e `auto-fit` a partir de `lg`. As imagens ficam em um quadro `4:3` com `object-contain`.

## ⚠️ Falhas e nova tentativa

O projeto diferencia tempo esgotado, erro HTTP, falha de rede, contrato da API e erro de execução. Cada tentativa recebe um `requestId` e um novo `AbortController`; respostas antigas são descartadas.

Estados:

- carregamento com `role="status"`, `aria-live` e `aria-busy`;
- erro com `role="alert"` e botão **“Tentar novamente”**;
- estado vazio com mensagem própria;
- fallback SVG com as iniciais do personagem quando a imagem falha.

## 🚧 Limitações conhecidas

- A API é estática (JSON no GitHub), então os dados não são atualizados em tempo real.
- Apenas personagens publicados pela Marvel Comics são exibidos; DC e outras editoras são descartadas.
- A listagem carrega todos os personagens Marvel em uma única requisição, sem paginação, busca ou filtros adicionais.
- As imagens vêm do jsDelivr e podem falhar; nesse caso o fallback local é acionado.
- O Tailwind Play CDN compila em tempo de execução e não é indicado para produção madura.

## ▶️ Como executar

1. Abra o `index.html` no navegador ou use o Live Server (recomendado, para que o `fetch` funcione como no GitHub Pages).
2. Para testar o erro e o retry, bloqueie `akabab.github.io` nas ferramentas de desenvolvedor e recarregue a página.
3. Para testar o fallback de imagem, bloqueie `cdn.jsdelivr.net` nas ferramentas de desenvolvedor.

## 👨‍💻 Autor

**Davi Ferreira**

Desenvolvedor Front-End em evolução.

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=for-the-badge&logo=github)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Perfil-0A66C2?style=for-the-badge&logo=linkedin)](https://br.linkedin.com/in/davirobertoferreira)

---

<p align="center">
  <strong>Com grandes poderes vêm grandes requisições!</strong>
</p>
