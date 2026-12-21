# 🌐 Fetch.Lab

<p align="center">
  <strong>Laboratório de Consumo de APIs REST com JavaScript</strong><br>
  <em>Front-End • Vanilla JavaScript • Fetch API • Em evolução</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat&logo=javascript&logoColor=black" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/Fetch_API-005571?style=flat&logo=googlechrome&logoColor=white" alt="Fetch API">
  <img src="https://img.shields.io/badge/Status-Em%20desenvolvimento-orange" alt="Status">
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-projetos">Projetos</a> •
  <a href="#-como-executar-o-projeto">Como executar</a> •
  <br>
  <a href="#-conceitos-praticados">Conceitos</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 💻 Sobre o projeto

O **Fetch.Lab** é um laboratório de estudos dedicado ao consumo de APIs REST e à manipulação dinâmica do DOM utilizando JavaScript Vanilla.

O repositório reúne aplicações temáticas desenvolvidas para praticar requisições HTTP, consumo e tratamento de dados JSON, programação assíncrona e renderização dinâmica de interfaces a partir de informações obtidas de APIs externas.

Cada projeto utiliza um universo diferente para explorar conceitos do desenvolvimento Front-End na prática, conectando interfaces web a fontes de dados externas.

A proposta é avançar dos fundamentos da lógica de programação para aplicações capazes de buscar, processar, filtrar e apresentar dados de forma dinâmica, construindo uma base para projetos mais complexos e para o uso futuro de frameworks modernos.

### 🎯 Objetivos do projeto

- Aprender a consumir APIs REST utilizando a Fetch API.
- Compreender requisições HTTP e respostas de endpoints.
- Praticar `Promises`, `async/await` e tratamento de erros.
- Manipular e interpretar dados no formato JSON.
- Trabalhar com arrays, objetos e métodos de iteração e filtragem.
- Renderizar listas, cards e detalhes dinamicamente no DOM.
- Implementar estados de carregamento e tratamento de falhas nas requisições.
- Aplicar timeout, nova tentativa e fallback para APIs indisponíveis.
- Construir interfaces responsivas utilizando HTML5 e Tailwind CSS.
- Consolidar conhecimentos de JavaScript por meio de projetos práticos.

---

## 🚀 Projetos

O laboratório reúne oito aplicações independentes, cada uma utilizando uma API temática para praticar diferentes aspectos do desenvolvimento Front-End.

| Projeto | API utilizada | Conceitos principais | Acessar |
|---|---|---|---|
| **Dragon Ball** | Dragon Ball API | Requisições GET, renderização de listas e grid responsivo com 58 personagens. | [Abrir projeto](./dragonball/) |
| **Jujutsu Kaisen** | Jikan API | Manipulação de arrays, estados de carregamento e modo de demonstração. | [Abrir projeto](./jujutsukaisen/) |
| **Naruto** | Dattebayo API | Consumo de endpoints, normalização de imagens e campos nulos. | [Abrir projeto](./naruto/) |
| **Rick and Morty** | Rick and Morty API | Manipulação de objetos aninhados e tratamento de campos ausentes. | [Abrir projeto](./rickandmorty/) |
| **DC Universe** | Superhero API (DC Comics) | Filtragem, ordenação e renderização de mais de 150 personagens DC. | [Abrir projeto](./dc-universe/) |
| **Marvel Universe** | Superhero API (Marvel Comics) | Filtragem, ordenação e renderização de mais de 250 personagens Marvel. | [Abrir projeto](./marvel-universe/) |
| **Omnitrix Database** | Ben 10 Fandom API (MediaWiki) | Busca textual, paginação e thumbnails com fallback. | [Abrir projeto](./omnitrix-db/) |
| **Beyblade Database** | Beyblade Fandom API (MediaWiki) | Busca textual, paginação e thumbnails com fallback. | [Abrir projeto](./beyblade-db/) |

Além das aplicações individuais, o repositório possui uma página principal que reúne os projetos em cards temáticos, facilitando a navegação pelo laboratório.

### ⚙️ Funcionalidades principais

- **Nove páginas independentes** (home + oito projetos) com URLs próprias e navegação entre elas.
- **Consumo de APIs REST** com `fetch`, `async/await` e renderização dinâmica de cards.
- **Estados de carregamento, erro, vazio e nova tentativa** em todos os projetos.
- **Timeout explícito** para evitar espera indefinida (12 s em Naruto, Jujutsu Kaisen, Rick and Morty, DC Universe, Marvel Universe, Omnitrix Database e Beyblade Database; 15 s em Dragon Ball).
- **Modo de demonstração no Jujutsu Kaisen** quando a API não responde.
- **Layout responsivo** com Tailwind CSS, sem overflow horizontal em desktop, tablet e mobile.
- **Acessibilidade básica**: navegação por teclado, foco visível, `aria-current`, `role="status"`/`role="alert"` e link de salto na home.
- **Prova visual completa** com screenshots de sucesso, erro, retry, modo demo e fallback de imagem.

### 🧯 Tratamento de erros e imagens

Os oito projetos compartilham o mesmo contrato de estados, sem unificar os normalizadores de dados:

- **Carregamento** com `role="status"`, `aria-live` e `aria-busy` no container.
- **Timeout** via `AbortController`.
- **Erro classificado** como tempo esgotado, erro HTTP, falha de rede, contrato da API ou erro de execução.
- **Nova tentativa** por botão, sem recarregar a página.
- **Resposta obsoleta** descartada por `requestId`, impedindo que uma requisição antiga sobrescreva a mais recente.
- **Estado vazio** com mensagem própria.
- **Fallback de imagem** com SVG local e iniciais do personagem quando a imagem falha.

Valores ausentes são tratados antes de chegar ao DOM: `escapeHtml` protege todo texto dinâmico, `textOr` lida com nulos e arrays, e campos vazios recebem rótulos de indisponibilidade.

Cada projeto tem um README próprio com os detalhes da sua integração. O Jujutsu Kaisen, em especial, mantém um modo de demonstração documentado em [`jujutsukaisen/README.md`](./jujutsukaisen/README.md).

---

## 📸 Demonstração

### Home
![Home](./docs/screenshots/home-desktop.png)

### Projetos em ação

| Dragon Ball | Naruto | Rick and Morty |
|---|---|---|
| ![Dragon Ball](./docs/screenshots/dragonball-grid.png) | ![Naruto](./docs/screenshots/naruto-grid.png) | ![Rick and Morty](./docs/screenshots/rickandmorty-grid.png) |
| 58 personagens renderizados | Grid responsivo | Tratamento de campos ausentes |

### Resiliência em ação

| Jujutsu Kaisen (modo demo) | Jujutsu Kaisen (erro com retry) | Dragon Ball (fallback de imagem) |
|---|---|---|
| ![JJK Demo](./docs/screenshots/jujutsukaisen-demo.png) | ![JJK Error](./docs/screenshots/jujutsukaisen-error-retry.png) | ![DB Fallback](./docs/screenshots/dragonball-fallback.png) |
| API fora do ar → dados fictícios | Erro de rede → botão de retry | Imagem falha → iniciais do personagem |

> **Nota sobre o Jujutsu Kaisen:** A API original (Jikan para Jujutsu Kaisen) saiu do ar.
> O modo de demonstração foi ativado automaticamente, provando que o tratamento de falhas
> funciona em cenários reais. Os dados exibidos são fictícios, mas a interface é idêntica
> à que seria renderizada com a API ativa.

### DC Universe

| DC Universe |
|---|
| ![DC Universe](./docs/screenshots/dc-universe-grid.png) |
| 155 heróis e vilões da DC |

### Marvel Universe

| Marvel Universe |
|---|
| ![Marvel Universe](./docs/screenshots/marvel-universe-grid.png) |
| 269 heróis e vilões da Marvel |

### Omnitrix Database

| Omnitrix Database |
|---|
| ![Omnitrix Database](./docs/screenshots/omnitrix-db-search.png) |
| Busca por “Heatblast” · 10 resultados por página |

### Beyblade Database

| Beyblade Database |
|---|
| ![Beyblade Database](./docs/screenshots/beyblade-db-search.png) |
| Busca por “Valtryek” · 10 resultados por página |

---

## 🧠 Conceitos praticados

Ao longo dos projetos, o laboratório aborda conceitos fundamentais para o desenvolvimento de aplicações web que consomem dados externos.

**Consumo de APIs**

- Requisições HTTP com `fetch()`.
- Métodos HTTP, com foco em `GET`.
- Endpoints e respostas de APIs REST.
- Conversão de respostas para JSON.
- Tratamento de respostas e erros de requisição.

**JavaScript assíncrono**

- `Promises`.
- `async/await`.
- Encadeamento e controle de requisições assíncronas.
- Tratamento de exceções com `try/catch`.
- Estados de carregamento e falhas de comunicação.

**Manipulação de dados e DOM**

- Arrays e objetos JavaScript.
- Métodos como `map()`, `filter()` e `find()`, conforme a necessidade de cada aplicação.
- Seleção e manipulação de elementos HTML.
- Criação dinâmica de cards e listas.
- Eventos de interação e navegação entre as páginas.

**Desenvolvimento Front-End**

- Estruturação semântica com HTML5.
- Estilização utilitária com Tailwind CSS.
- Layouts responsivos com Flexbox e Grid.
- Organização e reutilização de estilos por meio de utilities e configuração de tema.
- Separação entre estrutura, apresentação e comportamento.

---

## 🛠️ Tecnologias

As seguintes tecnologias e ferramentas são utilizadas no desenvolvimento do Fetch.Lab.

### Front-End

- **HTML5** — Estruturação e semântica das páginas.
- **Tailwind CSS** — Estilização utilitária, layouts responsivos e identidade visual, carregada via Play CDN (`3.4.17`).
- **JavaScript ES6+** — Lógica, interatividade, manipulação do DOM e consumo de APIs.
- **Fetch API** — Realização de requisições HTTP para obtenção de dados externos.
- **JSON** — Formato utilizado para representar e manipular os dados recebidos das APIs.

### Ferramentas

- **Visual Studio Code** — Ambiente de desenvolvimento.
- **Live Server** — Execução local das páginas durante o desenvolvimento.
- **Git** — Controle de versão.
- **GitHub** — Hospedagem do código e acompanhamento da evolução dos projetos.

### APIs utilizadas

- [Dragon Ball API](https://web.dragonball-api.com/)
- **Jujutsu Kaisen:** [Jikan API](https://api.jikan.moe/v4/anime/40748/characters)
- **Naruto:** [Dattebayo API](https://dattebayo-api.onrender.com/characters)
- [Rick and Morty API](https://rickandmortyapi.com/)
- **DC Universe:** [Superhero API (akabab)](https://github.com/akabab/superhero-api)
- **Marvel Universe:** [Superhero API (akabab)](https://github.com/akabab/superhero-api)
- **Omnitrix Database:** [Ben 10 Fandom API](https://ben10.fandom.com/api.php)
- **Beyblade Database:** [Beyblade Fandom API](https://beyblade.fandom.com/api.php)

*Os serviços externos podem sofrer alterações, ficar indisponíveis ou modificar seus endpoints. Os links acima servem como referências para as APIs e podem não corresponder exatamente às versões utilizadas originalmente em cada projeto.*

---

## ⚡ Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/Dferreiraz/Fetch.Lab.git
```

### 2. Entre na pasta do projeto

```bash
cd Fetch.Lab
```

### 3. Abra o projeto no Visual Studio Code

```bash
code .
```

### 4. Execute com um servidor estático

Sirva a pasta raiz do repositório com um servidor estático e acesse `index.html` pelo endereço local gerado. A extensão **Live Server** no VS Code é a opção mais simples; alternativas incluem `python -m http.server` ou qualquer servidor estático de sua preferência.

> **Importante:** o projeto não tem build, bundler nem `package.json`. Os scripts são clássicos (carregados com `defer`), mas o desenvolvimento local deve usar um servidor estático para que os caminhos relativos e as requisições às APIs funcionem como no GitHub Pages.

> **Observação:** como os projetos dependem de APIs externas, é necessário ter conexão com a internet. A disponibilidade dos dados também depende do funcionamento de cada serviço e das configurações de acesso da respectiva API.

---

## 📂 Estrutura do projeto

```text
Fetch.Lab/
│
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   └── screenshots/
│       ├── home-desktop.png
│       ├── dragonball-grid.png
│       ├── dragonball-fallback.png
│       ├── jujutsukaisen-demo.png
│       ├── jujutsukaisen-error-retry.png
│       ├── naruto-grid.png
│       └── rickandmorty-grid.png
├── dragonball/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── dc-universe/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── marvel-universe/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── omnitrix-db/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── beyblade-db/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── jujutsukaisen/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
├── naruto/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   └── assets/img/
└── rickandmorty/
    ├── index.html
    ├── README.md
    ├── script.js
    └── assets/img/
```

A estrutura é **Tailwind-only**: não há folhas de estilo próprias. Cada `index.html` carrega o Tailwind Play CDN e declara um `tailwind.config` inline com as cores, famílias tipográficas, sombras e animações da sua identidade. O restante da apresentação usa utilities diretamente nas classes dos elementos.

O JavaScript permanece em arquivos separados (`script.js`) e cuida apenas de dados, eventos e renderização — os cards criados dinamicamente recebem classes Tailwind no próprio `innerHTML`.

Essa estrutura permite desenvolver, testar e evoluir cada projeto de forma independente dentro do mesmo repositório.

---

## ⚠️ Limitações conhecidas

- **Tailwind Play CDN:** compila em tempo de execução, depende de rede e não é indicado para produção madura; emite um aviso no console. A versão está fixada em `3.4.17`.
- **APIs externas:** podem ficar indisponíveis, lentas ou mudar de formato. Cada projeto trata esses casos com timeout, mensagem de erro e nova tentativa.
- **Imagens de terceiros:** alguns servidores de imagem bloqueiam requisições fora do navegador; a validação visual depende do Chrome.
- **Sem suíte de testes automatizada:** a validação é manual, por checklist e navegador.
- **Fora de escopo:** busca, filtros, paginação e páginas de detalhe não fazem parte da versão atual.

---

## 👨‍💻 Autor

Desenvolvido por **Davi Ferreira** como parte da jornada de aprendizado em desenvolvimento Front-End, com foco em JavaScript, consumo de APIs REST e construção de aplicações web interativas.

<p>
  <a href="https://github.com/Dferreiraz">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://br.linkedin.com/in/davirobertoferreira">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>

---

<p align="center">
  <em>Aprendendo na prática, uma requisição de cada vez.</em>

