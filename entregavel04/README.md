# Entregável04 — Gerenciador de Tarefas

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- Tailwind CSS

## Funcionalidades

- Cadastro de novas tarefas.
- Validação de campos vazios.
- Listagem dinâmica de tarefas.
- Marcação de tarefas como concluídas ou pendentes.
- Exclusão de tarefas.
- Indicadores de tarefas totais, pendentes e concluídas.
- Atualização automática do título da aba do navegador.
- Temporizador que contabiliza o tempo de utilização da página.
- Limpeza do temporizador utilizando `clearInterval`.
- Interface responsiva.


## Componentes principais
### App.jsx

Componente principal responsável por armazenar o estado compartilhado das tarefas utilizando `useState`.

Também contém as funções para adicionar, concluir e remover tarefas, além de utilizar `useEffect` para atualizar o título da página.

### Formulario.jsx

Componente responsável por receber e validar os dados digitados pelo usuário.

Recebe a função `onAdd` através de props e a executa quando uma nova tarefa é cadastrada.

### Lista.jsx

Componente responsável por exibir as tarefas cadastradas.

Recebe o array de tarefas e as funções `onToggle` e `onRemove` através de props, permitindo marcar tarefas como concluídas e removê-las.

### TempoAberto.jsx

Componente responsável por contabilizar o tempo de utilização da página.

Utiliza `useEffect` e `setInterval` para atualizar o contador a cada segundo, realizando a limpeza do intervalo com `clearInterval` quando o componente é desmontado.

## Como executar o projeto

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse a pasta do projeto:**

```bash
cd semana04
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

**5. Acesse o endereço informado pelo Vite no terminal.**
Para verificar a compilação de produção:

```bash
npm run build
```

## Conceitos aplicados

### Lifting State Up

O Lifting State Up consiste em elevar um estado para o componente pai comum quando diferentes componentes precisam acessar ou modificar as mesmas informações.

Na aplicação, o estado das tarefas é armazenado no `App.jsx` e compartilhado com os componentes `Formulario` e `Lista` por meio de props.

### useEffect

O `useEffect` permite executar efeitos colaterais e sincronizar componentes React com sistemas externos.
Neste projeto, o hook é utilizado para:

- Atualizar o título da aba do navegador de acordo com a quantidade de tarefas pendentes.
- Criar um temporizador que contabiliza o tempo de utilização da aplicação.
- Realizar a limpeza do intervalo para evitar a permanência de temporizadores desnecessários.

### Imutabilidade do estado

As operações de adição, atualização e exclusão das tarefas são realizadas sem modificar diretamente o array original.
São utilizados o spread operator (`...`), `map()` e `filter()` para gerar novos valores e atualizar o estado por meio de `setTasks`.

## Reflexão — useEffect e Lifting State Up

**O que acontece se omitirmos o array de dependências do `useEffect`? Como funciona o fluxo de dados no Lifting State Up?**
Quando o array de dependências do `useEffect` é omitido, o efeito é executado após cada renderização do componente. Dependendo da lógica implementada, isso pode causar execuções desnecessárias, prejudicar o desempenho e até gerar ciclos infinitos de atualização caso o efeito altere continuamente um estado.

Ao utilizar um array vazio (`[]`), o efeito é executado na montagem do componente, sem ser repetido em função de alterações de estado ou props. Quando especificamos dependências, como `[pending]`, o efeito é executado novamente sempre que alguma dessas dependências muda.

Já o *Lifting State Up* permite compartilhar informações entre componentes por meio de um estado centralizado no componente pai. Nesse modelo, os dados são enviados aos componentes filhos através de props, enquanto as ações dos filhos são comunicadas ao pai por meio de funções recebidas também por props.

Dessa maneira, o React mantém um fluxo de dados unidirecional, facilitando a organização, a reutilização dos componentes e a consistência das informações apresentadas na interface.
