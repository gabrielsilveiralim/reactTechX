# Entregável 05 — React Router e SPA

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- React Router DOM
- Tailwind CSS

## Funcionalidades

- Navegação entre páginas sem recarregamento completo.
- Página inicial de apresentação.
- Listagem dinâmica de produtos.
- Visualização dos detalhes de cada produto.
- Rotas dinâmicas com parâmetros de URL.
- Navbar responsiva com indicação da rota ativa.
- Layout compartilhado utilizando `Outlet`.
- Tratamento de rotas inexistentes com página 404.

## Páginas e rotas

| Rota | Página | Descrição |
| `/` | Home | Página inicial da aplicação |
| `/listagem` | Listagem | Catálogo de produtos |
| `/item/:id` | Detalhes | Informações de um produto específico |
| `*` | NotFound | Tratamento de rotas inexistentes |

### Home
Página inicial responsável por apresentar o projeto e disponibilizar acesso à listagem de produtos.

### Listagem
Página que exibe os produtos disponíveis utilizando componentes reutilizáveis e o método `map()`.

Cada produto possui um link de navegação para sua página de detalhes.

### Detalhes
Página responsável por apresentar informações individuais de um produto.

Utiliza o hook `useParams` para recuperar o identificador presente na URL e localizar o produto correspondente.

### NotFound
Página exibida quando o usuário tenta acessar uma rota não configurada.

## Organização das rotas
A configuração de navegação foi centralizada no arquivo `src/routes/routes.jsx`, separando as responsabilidades de roteamento da estrutura principal da aplicação.

O arquivo `App.jsx` apenas renderiza o componente `AppRoutes`, enquanto o `BrowserRouter` é configurado no `main.jsx`.

O componente `Layout` utiliza `Outlet` para renderizar as páginas dentro de uma estrutura compartilhada, evitando a repetição da Navbar e do Footer.

## Como executar

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse o diretório:**

```bash
cd semana05
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o servidor:**

```bash
npm run dev
```

**5. Execute o build de produção:**

```bash
npm run build
```

## Conceitos aplicados

### BrowserRouter
Responsável por gerenciar a navegação da aplicação utilizando a API de histórico do navegador.

### Routes e Route
Definem os caminhos disponíveis e os componentes que devem ser renderizados conforme a URL acessada.

### NavLink
Permite criar links de navegação e identificar automaticamente a rota ativa, aplicando estilos específicos ao item selecionado.

### Outlet
Utilizado para renderizar as páginas filhas dentro de um layout compartilhado, mantendo componentes como Navbar e Footer.

### useParams
Hook que permite acessar parâmetros dinâmicos da URL. Foi utilizado para recuperar o ID de um produto na rota `/item/:id`.

## Reflexão — Roteamento tradicional e SPA
**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos `.html`) e o roteamento de uma SPA (Single Page Application) com React Router?**

No roteamento tradicional, cada página geralmente corresponde a um documento HTML diferente. Ao acessar uma nova página, o navegador realiza uma requisição ao servidor e carrega o documento correspondente, provocando uma atualização completa da página.

Em uma SPA, como uma aplicação React com React Router, a navegação pode acontecer sem recarregar completamente o documento HTML.

Nesse modelo, o React Router identifica o endereço acessado e determina quais componentes devem ser renderizados, atualizando apenas as partes necessárias da interface. Isso proporciona uma experiência de navegação mais fluida, facilita a reutilização de componentes e permite manter estruturas compartilhadas entre diferentes páginas. Outra vantagem é o suporte a rotas dinâmicas, permitindo utilizar parâmetros na URL, como `/item/:id`, para apresentar diferentes conteúdos através de um mesmo componente.

Entretanto, aplicações SPA também exigem cuidados com a configuração do servidor para garantir que o acesso direto às rotas internas funcione corretamente.

Portanto, o React Router facilita a organização da navegação em aplicações React, permitindo desenvolver interfaces dinâmicas, reutilizáveis e com uma experiência de utilização contínua.
