# React Chat Offline

Projeto de estudo criado durante o curso Full Stack IA da B7Web. O aplicativo simula uma interface de chat totalmente no navegador, sem banco de dados, API ou conexão com a internet.

## Funcionalidades

- Envio de mensagens pelo usuário ou pelo robô
- Alternância de remetente
- Identificação visual das mensagens
- Textarea com altura adaptável
- Rolagem automática para a mensagem mais recente
- Envio com o botão ou com a tecla Enter
- Nova linha com Shift + Enter
- Layout responsivo

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- ESLint

## Estrutura

```text
src/
├── components/
│   ├── Chat.tsx
│   ├── ChatInput.tsx
│   ├── MessageBubble.tsx
│   ├── MessageList.tsx
│   └── SenderToggle.tsx
├── types/
│   └── message.ts
├── App.tsx
├── index.css
└── main.tsx
```

As mensagens são armazenadas apenas na memória do componente React. Elas são removidas ao atualizar ou fechar a página.

## Pré-requisitos

- Node.js
- npm

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Acesse a URL exibida pelo Vite no terminal, normalmente:

```text
http://localhost:5173
```

## Comandos disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção
npm run lint     # executa o ESLint
npm run preview  # executa a versão de produção localmente
```
