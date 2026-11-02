# Documentação das Rotas da API - Bytsun

Este documento destina-se a orientar a integração entre a aplicação Frontend e o Backend do assistente virtual **Bytsun**.

## Sumário

1. [Visão Geral](#1-visão-geral)
2. [Endereço Base (Base URL)](#2-endereço-base-base-url)
3. [Estrutura Padrão de Erros](#3-estrutura-padrao-de-erros)
4. [Rotas Disponíveis](#4-rotas-disponiveis)
    - [POST /api/chat](#41-post-apichat)
    - [DELETE /api/chat/{sessionId}](#42-delete-apichatsessionid)
5. [Rotas de Monitoramento (Health Check)](#5-rotas-de-monitoramento-health-check)
    - [GET /api/health](#51-get-apihealth)
    - [GET /api/health/ai](#52-get-apihealthai)

---

## 1. Visão Geral

Toda a comunicação com o backend é realizada via **HTTP/REST**, utilizando o formato **JSON** para requisições e respostas.

**Nota sobre Sessões:** O sistema utiliza identificadores de sessão (`sessionId`) para garantir que as conversas de diferentes alunos ou abas permaneçam isoladas na memória do servidor.

---

## 2. Endereço Base (Base URL)

- **Desenvolvimento Local:** `http://localhost:8080`

---

## 3. Estrutura Padrão de Erros

Em caso de falha na requisição, o servidor retornará um código HTTP adequado acompanhado por um corpo JSON padronizado (`ErrorResponse`):

**Exemplo de resposta de erro (400 Bad Request):**

```json
{
  "timestamp": "2026-10-12T17:00:00.000000",
  "status": 400,
  "error": "Validação Falhou (Bad Request)",
  "message": "O texto excede o limite máximo de 4000 caracteres."
}
```

### Principais Códigos de Erro Tratados

| Código HTTP | Descrição do Erro | Causas Comuns |
|---|---|---|
| **400 Bad Request** | Requisição Inválida | Corpo da requisição malformado, texto vazio ou limite de 4000 caracteres excedido. |
| **401 / 403 Unauthorized** | Não Autorizado | Chave de API do serviço de IA ausente ou inválida no servidor. |
| **429 Too Many Requests** | Cota Excedida | Limite de requisições do modelo excedido temporariamente. |
| **500 Internal Error** | Erro Interno | Falha inesperada ou erro de processamento interno no backend. |
| **503 / 504 Service Unavailable / Gateway Timeout** | Serviço Indisponível | O serviço de IA/Gemini encontra-se temporariamente sobrecarregado ou ocorreu um timeout. |

---

## 4. Rotas Disponíveis

### 4.1. POST `/api/chat`

Envia uma mensagem do usuário para o assistente **Bytsun** e retorna a resposta gerada com a sua personalidade Tsundere.

O backend aplica **sanitização de entrada**, removendo caracteres de controle ocultos, e impõe limites de tamanho às mensagens.

O backend irá gerar e devolver um novo `sessionId` na primeira requisição. O Frontend deve guardar esse ID e enviá-lo nas chamadas seguintes para manter o contexto da conversa.

- **Método:** `POST`
- **Endpoint:** `/api/chat`
- **Cabeçalhos (Headers):**
    - `Content-Type: application/json`

#### Corpo da Requisição (Request Body)

| Campo | Tipo | Obrigatório | Descrição e Limites |
|---|---|---|---|
| `texto` | String | **Sim** | Mensagem enviada pelo usuário ao chat. Não pode ser vazia e está limitada a um máximo de 4000 caracteres. |
| `sessionId` | String | Não | Identificador da sessão atual (UUID). Se não enviado, um novo será gerado. |

#### Exemplo de Requisição (Primeira Mensagem, sem ID)

```json
{
  "texto": "Oi, estou na graduação de Engenharia da Computação, como uma árvore AVL funciona?"
}
```

#### Exemplo de Requisição (Mensagens Seguintes, mantendo contexto)

```json
{
  "texto": "Pode me dar um exemplo em Java?",
  "sessionId": "123e4567-e89b-12d3-a456-426614174000"
}
```

#### Respostas (Responses)

##### 200 OK (Sucesso)

Retorna a resposta textual gerada pelo Bytsun e o ID da sessão correspondente.

```json
{
  "resposta": "N-não é como se eu quisesse te ensinar isso, tá?! Mas uma árvore AVL é uma árvore de busca binária auto-balanceada onde as alturas das duas subárvores de qualquer nó diferem no máximo em um!",
  "sessionId": "123e4567-e89b-12d3-a456-426614174000"
}
```

##### 400 / 401 / 429 / 500 / 503 / 504 (Erro)

Retorna o formato padrão de erro detalhado na seção [Estrutura Padrão de Erros](#3-estrutura-padrao-de-erros).

---

### 4.2. DELETE `/api/chat/{sessionId}`

Limpa o histórico de conversas armazenado exclusivamente na sessão informada, encerrando o contexto.

Sessões inativas por mais de 60 minutos são expiradas automaticamente pelo servidor para liberar memória.

- **Método:** `DELETE`
- **Endpoint:** `/api/chat/{sessionId}`
- **Parâmetros de Rota (Path Variable):**
    - `sessionId` (String) — O UUID da sessão a ser limpa.

#### Respostas (Responses)

##### 204 No Content (Sucesso)

Sessão fechada e histórico limpo com sucesso. Não retorna corpo na resposta.

##### 500 Internal Error (Erro)

Erro ao tentar redefinir o contexto da aplicação.

---

## 5. Rotas de Monitoramento (Health Check)

### 5.1. GET `/api/health`

Verifica se o servidor Spring Boot está no ar e operacional de forma rápida e leve.

- **Método:** `GET`
- **Endpoint:** `/api/health`

#### Respostas

- **200 OK:** Retorna uma *string* de confirmação (exemplo: `OK - ByTsun Backend está operacional!`).

---

### 5.2. GET `/api/health/ai`

Realiza uma chamada de diagnóstico testando a comunicação direta com a API externa do Google Gemini.

A sessão de teste gerada é limpa da memória imediatamente após a verificação.

- **Método:** `GET`
- **Endpoint:** `/api/health/ai`

#### Respostas

- **200 OK:** `OK - IA (Gemini) está online e respondendo!`
- **503 Service Unavailable:** Retornado caso o Gemini esteja fora do ar, a quota esteja esgotada ou ocorra falha de timeout.