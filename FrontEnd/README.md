# ByTsun — Front-End

Aplicação web *standalone* em **Angular 22** que fornece a interface de chat socrático da tutora **ByTsun**.

## Pré-requisitos

* **Node.js** (versão LTS recomendada) e **npm** (`11+`)[cite: 19]
* **Back-End Spring Boot** em execução (por omissão em `http://localhost:8080`)

## Instalação

Na raiz do repositório, aceda à pasta do front-end e instale as dependências:

```bash
cd FrontEnd
npm install
```

## Configuração e Variáveis de Ambiente

Como aplicações Angular correm no navegador, a configuração da API é feita através dos ficheiros de ambiente em `src/environments/` (`environment.ts` para desenvolvimento e `environment.prod.ts` para produção)[cite: 20]:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/chat',
};
```

Caso o back-end esteja a correr noutra porta ou endereço, atualize a propriedade `apiUrl` em `FrontEnd/src/environments/environment.ts` (e no `ChatService` em `src/app/chat.service.ts`, caso utilize URL fixa).

## Execução Local

Com o back-end ativo, inicie o servidor de desenvolvimento na pasta `FrontEnd`:

```bash
npm start
```

O comando executa `ng serve --open` e disponibiliza a aplicação em `http://localhost:4200/`.

## Testes e Qualidade de Código

A suíte de testes unitários utiliza **Vitest** sem dependências externas nem chamadas reais à API:

```bash
# Testes em modo interativo (watch)
npm test

# Execução única dos testes (CI)
npm run test:ci

# Verificação de lint (ESLint) e formatação (Prettier)
npm run lint
npm run format:check
```

## Build de Produção

Para gerar os artefactos otimizados na pasta `dist/`[cite: 18, 19]:

```bash
npm run build
```