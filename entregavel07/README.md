# Entregável 08 - projeto final
## Acesso ao projeto

- **Aplicação publicada:** [Acessar portfólio](https://react-tech-x.vercel.app/)
- **Repositório GitHub:** [Código-fonte](https://github.com/gabrielsilveiralim/reactTechX/tree/main/entregavel07)

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- Tailwind CSS
- React Router DOM
- Context API
- Fetch API
- GitHub REST API
- Vercel

## Funcionalidades

- Página inicial com apresentação profissional.
- Página de projetos integrada à API do GitHub.
- Página Sobre com informações e tecnologias.
- Navegação dinâmica utilizando React Router.
- Navbar responsiva com destaque da rota ativa.
- Layout compartilhado com Header, Footer e Outlet.
- Componentes reutilizáveis com Tailwind CSS.
- Alternância entre tema claro e escuro.
- Persistência do tema no `localStorage`.
- Tratamento de carregamento e erros da API.
- Página personalizada para rotas inexistentes.
- Interface responsiva para desktop e dispositivos móveis.
- Aplicação publicada na Vercel.

## Capturas de tela

### Página inicial — Desktop

![Portfólio em Desktop](./docs/desktop.png)

### Página inicial — Mobile

![Portfólio em Mobile](./docs/mobile.png)

### Projetos — Integração com GitHub

![Página de Projetos](./docs/projetos.png)

### Tema escuro
![Portfólio com Tema Escuro](./docs/tema-escuro.png)

## Páginas

### Início

Página principal responsável pela apresentação profissional e pelo destaque das áreas de interesse.

**Rota:** `/`

### Projetos

Página que apresenta os repositórios públicos consultados através da GitHub REST API.

Cada projeto é exibido em um Card contendo informações como nome, descrição, linguagem de programação e link para o repositório.

**Rota:** `/projetos`

### Sobre

Página que apresenta informações profissionais, tecnologias utilizadas e objetivos de desenvolvimento.

**Rota:** `/sobre`

## Arquitetura da aplicação

A estrutura do projeto foi organizada com separação de responsabilidades para facilitar a manutenção e evolução do código.

- **components:** componentes reutilizáveis e elementos compartilhados da interface.
- **pages:** páginas da aplicação e seus respectivos conteúdos.
- **services:** comunicação com APIs externas e tratamento de respostas.
- **contexts:** gerenciamento de estados globais com Context API.
- **hooks:** hooks personalizados para reutilização de lógica.
- **routes:** configuração das rotas e navegação da aplicação.

Essa organização contribui para a reutilização de componentes, legibilidade do código e facilidade de manutenção.

## Integração com a API

A aplicação utiliza a GitHub REST API para consultar os repositórios públicos do desenvolvedor.

**Endpoint utilizado:**

```text
https://api.github.com/users/gabrielsilveiralim/repos
```

O arquivo `githubService.js` centraliza a comunicação com a API utilizando `fetch` e `async/await`.

O hook `useGithubRepos` gerencia os estados de carregamento, sucesso e erro, disponibilizando os resultados para a página de projetos.

Documentação oficial: https://docs.github.com/en/rest

## Gerenciamento de temas

O projeto utiliza Context API para compartilhar o estado do tema entre os componentes da aplicação.

O `ThemeContext` disponibiliza o tema atual e uma função responsável por alternar entre os modos claro e escuro.

A preferência é armazenada no `localStorage`, permitindo que seja restaurada após o recarregamento da página.

Os estilos são aplicados utilizando a variante `dark:` do Tailwind CSS.

## Como executar localmente

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse a pasta do projeto:**

```bash
cd NOME_DO_REPOSITORIO/entregavel07
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

Acesse o endereço local informado pelo Vite no terminal.

## Build e validação

Execute a verificação do ESLint:

```bash
npm run lint
```

Gere o build de produção:

```bash
npm run build
```

Teste a versão compilada:

```bash
npm run preview
```

## Deploy
A aplicação está publicada na Vercel.

**URL:** https://react-tech-x.vercel.app/

A configuração de deploy utiliza:

| Configuração | Valor |
|---|---|
| Framework | Vite |
| Root Directory | `entregavel07` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

O arquivo `vercel.json` é utilizado para configurar o SPA Fallback, permitindo que as rotas internas do React Router sejam acessadas diretamente sem retornar erro 404 do servidor.

## Reflexão — Documentação e publicação de projetos

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Ter um projeto documentado e publicado é importante porque demonstra não apenas o conhecimento em programação, mas também a capacidade de desenvolver, organizar e disponibilizar uma aplicação funcional.

A publicação permite que recrutadores e outros desenvolvedores acessem o projeto diretamente pelo navegador, conhecendo suas funcionalidades e observando a aplicação prática das tecnologias utilizadas.

Já a documentação permite compreender o objetivo do projeto, sua estrutura, as ferramentas utilizadas e as instruções necessárias para executá-lo.

O README costuma ser um dos primeiros arquivos consultados em um repositório porque apresenta uma visão geral do projeto, permitindo entender rapidamente sua finalidade sem precisar analisar todo o código-fonte.

Um README bem organizado, com descrição, funcionalidades, capturas de tela e links de acesso, demonstra preocupação com a apresentação e manutenção do software.

Além disso, a documentação facilita a colaboração entre desenvolvedores e contribui para a construção de um portfólio profissional mais completo.

Portanto, publicar e documentar projetos é uma forma de demonstrar habilidades técnicas, organização e capacidade de concluir o ciclo de desenvolvimento de uma aplicação.

