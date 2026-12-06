# Entregável 06 — Consumo de API Pública

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- Tailwind CSS
- React Router DOM
- Fetch API
- PokéAPI

## Funcionalidades
- Pesquisa de Pokémon por nome ou ID.
- Carregamento automático de um Pokémon inicial utilizando `useEffect`.
- Requisições assíncronas com `async/await`.
- Exibição de informações em Cards reutilizáveis.
- Visualização de imagens, tipos, habilidades, altura e peso dos Pokémon.
- Indicador de carregamento durante as requisições.
- Tratamento de erros de conexão e requisição.
- Mensagem amigável para Pokémon não encontrado (HTTP 404).
- Validação de pesquisas vazias.
- Botão para limpar e redefinir a pesquisa.
- Cancelamento de requisições utilizando `AbortController`.
- Interface responsiva com Tailwind CSS.


## Componentes principais

### Pokemon.jsx
Gerencia o campo de pesquisa, o estado da requisição, os dados do Pokémon e as mensagens de erro utilizando React Hooks.

Utiliza `useEffect` para carregar automaticamente um Pokémon inicial e eventos do formulário para realizar novas pesquisas.

### SearchForm.jsx
Componente responsável pelo campo de pesquisa e pelos botões de pesquisar e limpar.
Recebe valores e funções de atualização através de props.

### PokemonCard.jsx
Apresenta as informações do Pokémon retornadas pela API em um Card reutilizável e responsivo.

### pokemonService.js
Responsável pela comunicação com a PokéAPI utilizando `fetch` e `async/await`.
Verifica os códigos de resposta HTTP, interpreta os dados JSON e retorna as informações necessárias para a aplicação.

## Integração com a API
A aplicação utiliza a API pública PokéAPI.

**Endpoint base:**

```text
https://pokeapi.co/api/v2/pokemon
```

**Exemplo de requisição:**
```http
GET https://pokeapi.co/api/v2/pokemon/pikachu
```

A API disponibiliza informações sobre os Pokémon, como nomes, imagens, tipos, habilidades, altura e peso.
Documentação oficial: https://pokeapi.co/docs/v2

## Como executar o projeto

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse o diretório do projeto:**

```bash
cd entregavel06```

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

## Conceitos aplicados

### useState
O hook `useState` é utilizado para armazenar e atualizar o campo de pesquisa, os dados do Pokémon, o estado da requisição e as mensagens de erro.

### useEffect
O hook `useEffect` permite sincronizar o componente com uma API externa quando a página Pokémon é montada.

Uma requisição inicial é realizada automaticamente para carregar as informações do Pikachu.

### async/await
As funções assíncronas permitem aguardar o resultado de requisições sem bloquear a interface do usuário.

### fetch e códigos de resposta HTTP
A Fetch API é utilizada para realizar requisições HTTP.
A aplicação verifica `response.ok` e trata respostas HTTP 404 separadamente dos demais erros.

### AbortController
O `AbortController` permite cancelar requisições pendentes quando uma nova pesquisa é iniciada, a busca é limpa ou o componente é desmontado.

Isso ajuda a evitar que respostas antigas atualizem a interface com informações desatualizadas.

## Reflexão — useEffect e tratamento de erros em APIs
**Por que o `useEffect` é um local adequado para chamadas de API? Como o `try/catch` e o `response.ok` ajudam a lidar com erros de rede e erros HTTP?**

O hook `useEffect` é utilizado para sincronizar componentes React com sistemas externos, incluindo APIs. Quando é necessário carregar informações automaticamente após a montagem de um componente ou quando uma dependência é alterada, o `useEffect` permite controlar essa operação e realizar sua limpeza quando necessário.

Entretanto, nem toda requisição precisa ser executada dentro de um `useEffect`. Quando uma chamada depende diretamente de uma ação do usuário, como o envio de um formulário de pesquisa, é mais adequado executar a função assíncrona no evento correspondente.

O bloco `try/catch` permite capturar e tratar erros que ocorrem durante operações assíncronas, incluindo falhas de conexão e rejeições de promessas.

Já a propriedade `response.ok` indica se a resposta HTTP possui um código de sucesso, geralmente entre 200 e 299.

Essa verificação é importante porque o `fetch` não rejeita automaticamente uma promessa quando o servidor retorna um erro HTTP, como 404 ou 500.

Ao combinar `try/catch` com `response.ok`, conseguimos identificar diferentes situações de falha e fornecer mensagens apropriadas ao usuário.

Neste projeto, quando a API retorna HTTP 404, a aplicação apresenta uma mensagem informando que o Pokémon não foi encontrado. Já em outros casos de erro, é exibida uma mensagem indicando que houve uma falha na requisição. Essaa prática torna a aplicação mais confiável, previsível e oferecem uma experiência de utilização mais clara.
