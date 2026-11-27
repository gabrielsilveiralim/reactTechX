# Entregável 3 -  Interatividade e useState

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- Tailwind CSS


## Como executar

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta:

```bash
cd devcomponents
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npm run dev
```

## Conceitos aplicados

### useState

O `useState` é um hook do React utilizado para armazenar e atualizar estados em componentes funcionais.

Ao atualizar um estado por sua função atualizadora, o React pode renderizar novamente o componente para refletir os novos valores.

### Manipulação de eventos

Foram utilizados eventos como `onClick`, `onChange` e `onSubmit` para responder às ações do usuário.

### Validação de formulários

O formulário de checkout verifica se o nome foi preenchido. Caso esteja vazio, o sistema exibe uma borda vermelha e uma mensagem de erro utilizando Tailwind CSS.

## Reflexão — Imutabilidade do estado no React

**Por que não devemos mutar o estado diretamente (exemplo: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

No React, os estados devem ser tratados como imutáveis, não devemos modificar diretamente seus valores originais.

Quando utilizamos `carrinho.push(item)`, alteramos o array existente sem criar uma nova referência. Essa prática pode causar problemas na atualização da interface, pois o React utiliza a comparação de referências para identificar mudanças no estado.

Já o spread operator (`...`) permite criar um novo array preservando os elementos anteriores e adicionando novos dados.

Por exemplo:

```jsx
setCarrinho(prev => [...prev, item])
```

Nesse exemplo, criamos um novo array a partir do estado anterior, adicionamos o item e utilizamos a função atualizadora para informar a mudança ao React.
A imutabilidade torna as atualizações mais previsíveis, facilita a manutenção do código e contribui para o funcionamento correto da renderização.

