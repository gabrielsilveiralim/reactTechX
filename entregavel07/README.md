# Entregável 07  — Portfólio Profissional

Portfólio pessoal desenvolvido com **React, Vite e Tailwind CSS**, com o objetivo de apresentar minha trajetória profissional, habilidades técnicas, experiências e projetos de desenvolvimento de software.

Este projeto também integra os **Entregáveis 7 e 8 da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas**, envolvendo organização de componentes, roteamento, consumo de API pública, responsividade, validação de produção, deploy e documentação.

## Acesso ao projeto

**Deploy:** https://gabrielima.vercel.app/

**Repositório:** [Código-fonte no GitHub] https://github.com/gabrielsilveiralim/reactTechX/tree/main/entregavel07

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React 19 | Componentização e construção da interface |
| JavaScript e JSX | Lógica e estrutura dos componentes |
| Vite 7 | Ambiente de desenvolvimento e build |
| Tailwind CSS 4 | Estilização e responsividade |
| React Router DOM 7 | Gerenciamento de rotas |
| GSAP | Animações e transições |
| Motion / Framer Motion | Animações e interações visuais |
| Lucide React e React Icons | Ícones da interface |
| Fontsource | Gerenciamento das fontes locais |
| Fetch API | Requisições HTTP |
| GitHub REST API | Consulta de dados públicos de atividade |
| Vercel | Hospedagem e deploy |

## Funcionalidades

- Apresentação profissional com seção inicial animada.
- Seção Sobre com informações pessoais e profissionais.
- Exibição de habilidades e tecnologias utilizadas.
- Apresentação de projetos com imagens, descrições e links.
- Histórico de experiências profissionais.
- Seção de contato com links externos.
- Animações e transições utilizando GSAP e Motion.
- Layout responsivo para desktop e dispositivos móveis.
- Navegação utilizando React Router.
- Página personalizada para rotas inexistentes.
- Integração com a API pública do GitHub.
- Contagem de commits públicos do dia, com tratamento de carregamento e erros.
- Disponibilização de currículo em PDF.

## Capturas de tela

### Página inicial — Desktop

![Portfólio no Desktop](./docs/desktop.png)

### Página inicial — Mobile

![Portfólio no Mobile](./docs/mobile.png)

### Seção de Projetos

![Projetos do portfólio](./docs/projetos.png)

## Estrutura do projeto

```text
entregavel07/
├── docs/
│   ├── desktop.png
│   ├── mobile.png
│   └── projetos.png
├── public/
│   ├── assets/
│   │   └── resumo.pdf
│   └── images/
│       ├── mensageria.png
│       ├── neuron.png
│       └── ogmo.png
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   └── routes.jsx
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   │   └── profile.js
│   ├── features/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── hero/
│   │   ├── projects/
│   │   └── skills/
│   ├── hooks/
│   │   ├── useCommitsToday.js
│   │   └── useReducedMotion.js
│   ├── layouts/
│   │   └── MainLayout/
│   ├── pages/
│   │   └── Home/
│   ├── styles/
│   │   └── globals.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

## Arquitetura

O projeto utiliza uma organização baseada em funcionalidades (*feature-based architecture*), separando componentes compartilhados, páginas, dados, hooks e recursos específicos de cada seção.

### Components

Contém os componentes reutilizáveis da interface, incluindo elementos de layout e componentes visuais.

### Features

Organiza as funcionalidades principais do portfólio em módulos independentes: Hero, Sobre, Habilidades, Projetos, Experiência e Contato.

### Hooks

Contém hooks personalizados utilizados para reutilizar lógica, como `useCommitsToday` e `useReducedMotion`.

### App e Routes

Centraliza o componente principal da aplicação e a configuração de rotas com React Router.

### Pages e Layouts

Define a página inicial e o layout compartilhado da aplicação, permitindo manter uma estrutura de navegação organizada.

Essa separação facilita a manutenção do código e permite evoluir as funcionalidades sem concentrar toda a implementação em um único componente.

## Navegação

O portfólio utiliza React Router para controlar a navegação.

Atualmente, a aplicação possui uma página principal (`/`) composta pelas seguintes seções:

- Hero
- Sobre
- Habilidades
- Projetos
- Experiência
- Contato

Também existe uma rota de fallback (`*`), responsável por exibir uma mensagem quando um endereço inexistente é acessado.

Essa estrutura permite manter o portfólio organizado em uma página principal com diferentes seções e componentes independentes.

## Integração com a API do GitHub

O projeto utiliza a **GitHub REST API** para consultar dados públicos de atividade do desenvolvedor.

A integração está implementada no hook:

`src/hooks/useCommitsToday.js`

O funcionamento envolve:

1. Consultar os repositórios públicos do usuário.
2. Definir o intervalo correspondente ao dia atual.
3. Consultar os commits atribuídos ao usuário em cada repositório.
4. Somar os resultados retornados pela API.
5. Atualizar o estado da aplicação com a quantidade encontrada.
6. Tratar erros HTTP, carregamento e cancelamento de requisições.

**API utilizada:**

```text
https://api.github.com
```

A implementação utiliza `fetch`, `async/await`, `useEffect`, `useState` e `AbortController`.

**Observação:** a contagem depende dos dados retornados pela API pública e pode ser limitada pela quantidade de requisições permitidas pelo GitHub.

## Responsividade e acessibilidade

A interface foi desenvolvida com Tailwind CSS, utilizando estilos responsivos para adaptar o conteúdo a diferentes tamanhos de tela.

O projeto também possui o hook `useReducedMotion`, que permite considerar a preferência do usuário por redução de movimento.

Essa abordagem contribui para uma experiência mais confortável em dispositivos e configurações de acessibilidade diferentes.

## Como executar localmente

### Pré-requisitos

- Node.js compatível com a versão do Vite utilizada.
- npm
- Git

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar o projeto

```bash
cd entregavel07
```

### 3. Instalar dependências

```bash
npm ci
```

### 4. Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

Abra o endereço informado pelo terminal.

## Validação e build

Para verificar o código com ESLint:

```bash
npm run lint
```

Para gerar a versão de produção:

```bash
npm run build
```

Para executar uma prévia do build:

```bash
npm run preview
```

### Resultado da validação local

A execução dos comandos de validação apresentou os seguintes resultados:

| Etapa | Resultado |
|---|---|
| ESLint | Aprovado, sem erros reportados |
| Build Vite | Concluído com sucesso |
| Módulos transformados | 2.641 |
| Tempo do build observado | 22,03 segundos |
| Diretório de saída | `dist/` |

O Vite apresentou um aviso de tamanho do bundle JavaScript, indicando uma oportunidade futura de otimização por divisão de código (*code splitting*). O aviso não impediu a conclusão do build.

## Deploy

O projeto utiliza a Vercel para publicação da aplicação React.

**URL da aplicação:** https://react-tech-x.vercel.app/

### Configurações

| Configuração | Valor |
|---|---|
| Framework | Vite |
| Root Directory | `entregavel07` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

O arquivo `vercel.json` contém a configuração de SPA Fallback:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Essa configuração permite que o React Router trate a navegação da aplicação mesmo quando uma rota é acessada diretamente pelo navegador.

## Reflexão — Deploy e documentação

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Ter um projeto documentado e publicado é importante porque demonstra que o desenvolvedor consegue ir além da implementação do código, passando também pelas etapas de organização, validação e disponibilização de uma aplicação.

Um projeto acessível publicamente permite que recrutadores e outros desenvolvedores conheçam as funcionalidades implementadas e observem, na prática, os resultados do desenvolvimento.

A documentação também possui um papel importante, pois apresenta o objetivo da aplicação, as tecnologias utilizadas, sua arquitetura e as instruções necessárias para executar o projeto localmente.

O README costuma ser um dos primeiros elementos consultados no GitHub porque permite compreender rapidamente a proposta do projeto sem precisar analisar imediatamente todos os arquivos do código-fonte.

Um README bem organizado, acompanhado de capturas de tela e links funcionais, facilita essa avaliação e demonstra atenção à comunicação técnica e à manutenção do software.

Além disso, a publicação de projetos contribui para a construção de um portfólio mais completo, permitindo demonstrar habilidades técnicas através de aplicações reais.

Por isso, considero que documentar e publicar um projeto é uma parte fundamental do desenvolvimento de software, pois torna o trabalho acessível, compreensível e mais fácil de apresentar profissionalmente.

