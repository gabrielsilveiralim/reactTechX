# Entregável 07  - Portfólio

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

## Funcionalidades

- Página inicial com apresentação profissional.
- Página de projetos com dados obtidos da API do GitHub.
- Página Sobre com informações e tecnologias.
- Navegação entre páginas utilizando React Router.
- Destaque da rota ativa com `NavLink`.
- Layout compartilhado com Header, Footer e Outlet.
- Componentes reutilizáveis com Tailwind CSS.
- Alternância entre tema claro e escuro.
- Gerenciamento global do tema com Context API.
- Persistência da preferência no `localStorage`.
- Tratamento de carregamento e erros nas requisições.
- Layout responsivo.
- Página de erro 404.

## Páginas

### Início
Página principal do portfólio, responsável pela apresentação profissional e destaque das áreas de interesse.
**Rota:** `/`

### Projetos
Página responsável por consultar e apresentar os repositórios públicos do GitHub.
As informações são obtidas através de uma requisição HTTP e exibidas em componentes Card reutilizáveis.
**Rota:** `/projetos`

### Sobre
Página com informações profissionais, tecnologias e objetivos de desenvolvimento.
**Rota:** `/sobre`

## Arquitetura da aplicação
A aplicação foi organizada em diferentes camadas para separar responsabilidades e facilitar sua manutenção.

**components:** contém componentes reutilizáveis da interface e elementos compartilhados do layout.

**pages:** armazena os componentes responsáveis por representar as páginas da aplicação.

**services:** centraliza a comunicação com APIs externas, separando as requisições HTTP da interface.

**contexts:** contém o gerenciamento de estados globais através da Context API.

**hooks:** reúne hooks personalizados para reutilização de lógica entre componentes.

**routes:** centraliza a configuração das rotas utilizando React Router.

## Integração com a API
A aplicação utiliza a GitHub REST API para consultar os repositórios públicos de um usuário.

**Endpoint utilizado:**

```text
https://api.github.com/users/gabrielsilveiralim/repos
```

O serviço `githubService.js` realiza a requisição utilizando `fetch` e `async/await`.

Os dados são processados e apresentados na página de projetos através do hook personalizado `useGithubRepos`.

A aplicação também possui tratamento de erros e indicador de carregamento.

Documentação oficial: https://docs.github.com/en/rest

## Gerenciamento de temas
O projeto utiliza Context API para compartilhar o tema visual entre os componentes.

O `ThemeContext` disponibiliza o tema atual e uma função responsável por alternar entre os modos claro e escuro.

A preferência é armazenada no `localStorage`, permitindo que seja restaurada quando a página for recarregada.

O Tailwind CSS utiliza a variante `dark:` para aplicar estilos diferentes conforme o tema selecionado.

## Como executar o projeto

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse a pasta:**

```bash
cd entregavel07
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

**5. Execute o build de produção:**

```bash
npm run build
```

**6. Execute a verificação do ESLint:**

```bash
npm run lint
```

## Conceitos aplicados

### React Router

Responsável pela navegação entre páginas sem recarregamento completo do documento HTML.

### Context API

Permite compartilhar o estado do tema entre componentes sem precisar passar props manualmente por toda a árvore da aplicação.

### localStorage

Armazena a preferência de tema no navegador, permitindo restaurá-la em acessos posteriores.

### Hooks personalizados

O hook `useGithubRepos` centraliza a lógica de consulta de repositórios, incluindo os estados de carregamento, sucesso e erro.

### Consumo de API

A aplicação realiza requisições assíncronas utilizando a Fetch API e apresenta informações reais retornadas pelo GitHub.

## Reflexão — Organização e separação de responsabilidades

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Separar as responsabilidades é importante para manter o código organizado, facilitar sua manutenção e permitir que a aplicação evolua sem acumular funcionalidades em um único arquivo ou componente.

A pasta `pages` contém os componentes que representam as diferentes páginas da aplicação. Cada página organiza os elementos necessários para apresentar determinado conteúdo ao usuário.

Já a pasta `components` armazena elementos reutilizáveis, como botões, Cards e componentes de layout. Essa separação evita a repetição de código e mantém a identidade visual consistente entre as páginas.

A pasta `services`, por sua vez, concentra a comunicação com APIs externas. Dessa maneira, a lógica de requisição e tratamento das respostas fica separada dos componentes responsáveis pela apresentação das informações.

Essa organização também facilita testes, correções e alterações futuras. Caso seja necessário modificar uma API, por exemplo, a alteração pode ficar concentrada no serviço correspondente, sem exigir mudanças em toda a interface.

Em projetos maiores, essa separação contribui para a escalabilidade, reutilização de código e colaboração entre desenvolvedores, tornando a arquitetura mais clara e previsível.

