# Documento de Arquitetura - ByTsun Bot

Este documento descreve a arquitetura de software, o fluxo de dados e os padrões técnicos adotados no desenvolvimento do projeto **Bytsun** (Backend em Spring Boot e Frontend em Angular).

## 1. Visão Geral da Arquitetura

O sistema adota uma arquitetura em camadas orientada a microsserviços/APIs REST, desacoplando o cliente de interface (Frontend Angular) do motor de inteligência artificial (Google Gemini API) através de um servidor intermediário robusto (Spring Boot).

## 2. Diagrama de Blocos e Fluxo de Dados

O fluxo detalhado desde a interação do usuário no frontend até a resposta da IA está representado no diagrama abaixo:

```mermaid
graph TD
    A[Angular Frontend] -->|POST /api/chat| B[TsundereController]
    B --> C[GeminiService]
    C --> D[GeminiApiClient]
    D -->|HTTPS POST + API Key| E[Google Gemini API]
    E -->|Resposta Bruta| D
    D --> C
    C --> B
    B -->|Resposta Formatada| A
```

## 3. Descrição dos Componentes Principais

### 3.1. Camada Frontend (Angular)
* **`ChatComponent`:** Componente principal responsável por gerenciar o estado da conversa, capturar o input do usuário (`userInput`), controlar o indicador visual de digitação (`assistantStatus`) e processar as mensagens recebidas.
* **Comunicação HTTP:** Utiliza o `HttpClient` do Angular configurado com suporte a `responseType: 'text'` para evitar falhas de *parsing* JSON e garantir total compatibilidade com os retornos do backend.

### 3.2. Camada Controller (Spring Boot)
* **`TsundereController`:** Expõe os endpoints REST (`/api/chat`, `/api/health`, `/api/health/ai`) aplicando as políticas de **CORS** configuradas dinamicamente via `application.yaml` para autorizar conexões seguras originadas em `http://localhost:4200`.

### 3.3. Camada de Serviço e Integração com a IA
* **`GeminiService`:** Contém a regra de negócio do assistente, a injeção do **System Prompt** (responsável por conferir a personalidade *tsundere* e o método socrático ao modelo) e o mecanismo de resiliência com **retentativas automáticas** (*backoff* programado).
* **`GeminiApiClient`:** Utiliza o `RestClient` do Spring para formatar a requisição estruturada exigida pelo Google AI Studio e efetuar a chamada segura à API externa.

## 4. Tratamento de Erros e Resiliência

* **Timeout e Conectividade:** O cliente HTTP do backend está configurado com limites de tempo (*timeouts*) ajustados para evitar falhas abruptas caso a API do Gemini apresente alta latência.
* **Mecanismo de Retry:** Em caso de falhas temporárias de rede ou restrições da API externa, o `GeminiService` executa tentativas controladas antes de propagar um erro HTTP `400 Bad Request` ou `503 Service Unavailable` para o frontend.
* **Padronização:** As exceções de negócio e falhas de comunicação retornam estruturas JSON detalhadas contendo o carimbo temporal (`timestamp`), código de estado e mensagem descritiva.