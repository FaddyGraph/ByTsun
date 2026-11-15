# ByTsun

Um assistente educacional de programação que ajuda o aluno a pensar, sem entregar a solução pronta.

## Sobre o Projeto

A ByTsun é um assistente educacional baseado em Inteligência Artificial, desenvolvido para auxiliar estudantes no aprendizado de programação.

A proposta é utilizar uma abordagem socrática, na qual a IA não entrega diretamente o código ou a solução completa de um problema. Em vez disso, ela faz perguntas, apresenta dicas progressivas e conduz o estudante até que ele consiga compreender e resolver o problema por conta própria.

A IA possui uma personalidade Tsundere, combinando uma postura exigente e pequenos toques de sarcasmo com uma orientação pedagógica.

## Objetivo

O objetivo da ByTsun é auxiliar estudantes no desenvolvimento do raciocínio lógico e das habilidades de programação, incentivando a construção do conhecimento em vez da simples obtenção de respostas.

## Funcionalidades

- Envio de enunciados de problemas de programação;
- Envio de trechos de código com erros;
- Análise dos problemas apresentados;
- Perguntas para estimular o raciocínio;
- Dicas progressivas;
- Histórico das interações;
- Personalidade Tsundere;
- Orientação sem entrega direta da solução.

## Limitações

A ByTsun não deve:

- Entregar código pronto para o estudante;
- Fornecer a solução completa diretamente;
- Substituir o processo de raciocínio do aluno;
- Atuar como um juiz online completo de programação.

## Identidade do Projeto

**Nome:** ByTsun

**Proposta:** Ensinar programação por meio de perguntas, dicas e estímulo ao raciocínio.

**Personalidade:** Tsundere, exigente e sarcástica, mas com foco educacional.

## Stack Tecnológica

- **Linguagem:** Java 21
- **Backend:** Spring Boot + Maven
- **Interface:** Angular (pasta `FrontEnd/`)
- **Inteligência Artificial:** Gemini
- **Controle de versão e CI/CD:** Git + GitLab

## Execução Local

### Pré-requisitos

- Java 21;
- Maven (ou use o `mvnw` incluído em `BackEnd/tsunderebot/`);
- Uma chave da API do Gemini, gerada no [Google AI Studio](https://aistudio.google.com/).

### Passo a passo

1. Clone o repositório e entre na pasta do Backend:

```bash
git clone <url-do-repositorio>
cd flamagavi/BackEnd/tsunderebot
```

2. Defina a variável `GEMINI_API_KEY` (veja a seção de variáveis de ambiente abaixo).

3. Inicie a aplicação:

```bash
./mvnw spring-boot:run
# Windows: mvnw.cmd spring-boot:run
```

A API sobe em `http://localhost:8080`. Sem a chave, a aplicação inicia normalmente, mas as chamadas ao Gemini falham.

Para rodar os testes: `./mvnw test`.

## Execução do Protótipo

Com o Backend rodando, o chat é feito pela API REST (detalhes em `docs/API_ROUTES.md`):

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Envia uma mensagem e recebe a resposta da ByTsun |
| `DELETE` | `/api/chat` | Limpa o histórico da conversa (retorna 204) |

O corpo do `POST` é um JSON com o campo `texto`:

```bash
curl -X POST http://localhost:8080/api/chat \
  -H "Content-Type: application/json" \
  -d '{"texto": "Meu programa em C está em loop infinito no while."}'
```

No PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/chat `
  -ContentType "application/json" `
  -Body '{"texto": "Meu programa em C está em loop infinito no while."}'
```

### Histórico e contexto

O histórico fica em memória enquanto a aplicação está rodando e mantém as últimas 5 trocas (usuário e ByTsun). Para testar o contexto entre turnos, envie de 3 a 5 mensagens seguidas sobre o mesmo problema e observe se a ByTsun continua a conversa sem recomeçar. O `DELETE /api/chat` reinicia a conversa.

Em caso de falha da API do Gemini, o Backend tenta novamente até 4 vezes, com espera crescente, e devolve uma mensagem de erro padronizada.

### Interface web (Frontend)

A interface é uma aplicação Angular em `FrontEnd/` (componente `src/app/tsunbot.html`). Para rodar: `cd FrontEnd && npm install && npm start` (abre `http://localhost:4200`).

> **Estado atual:** a interface entrega o layout do chat (mensagens, campo de texto e campo de código), mas **ainda não está integrada ao `POST /api/chat`** (sem botão de envio nem chamada HTTP). Por isso a demonstração do protótipo é feita pela API (curl ou PowerShell, acima). Limitação registrada em RC02 (`docs/RISCOS_E_COMUNICACAO.md`).

## Integração Contínua (CI/CD)

O projeto usa o pipeline do GitLab, definido no arquivo `.gitlab-ci.yml` na raiz do repositório. A cada push, o pipeline compila a aplicação Spring Boot e executa os testes automatizados.

### Etapas do pipeline

| Etapa | Job | O que faz |
| :--- | :--- | :--- |
| build | `compilar` | Compila o Backend (`mvn compile`) |
| test | `testar` | Executa os testes (`mvn test`) e publica o relatório JUnit |

O `pom.xml` do Backend fica em `BackEnd/tsunderebot/`, por isso os comandos usam `-f BackEnd/tsunderebot/pom.xml`.

### Variável de ambiente `GEMINI_API_KEY`

A chave da API do Gemini **nunca é versionada** no repositório. A aplicação a lê da variável de ambiente `GEMINI_API_KEY` (configurada em `application.yaml`). Antes de aprovar qualquer Merge Request, confira se o `application.yaml` continua usando `${GEMINI_API_KEY:}`.

No GitLab ela foi criada em **Settings → CI/CD → Variables** com as seguintes opções:

- **Mascarada (Mask variable):** o valor aparece como `[MASKED]` caso seja impresso em algum log;
- **Protegida (Protect variable):** só está disponível em pipelines de branches protegidas, como a `master`. Em branches de feature e Merge Requests ela não é injetada.

Por isso, fora de branches protegidas o job `testar` exibe o aviso `GEMINI_API_KEY indisponivel`. Isso é esperado e não faz o pipeline falhar.

Para rodar localmente, defina a variável antes de iniciar a aplicação:

```bash
# Linux / macOS
export GEMINI_API_KEY="sua-chave"

# Windows (PowerShell)
$env:GEMINI_API_KEY="sua-chave"
```

Não coloque a chave em arquivos do projeto. Arquivos `.env` já são ignorados pelo `.gitignore`.

### Ambiente do runner

O projeto usa **Java 21**. O servidor do runner vem apenas com o Java 17, e o runner usa o *shell executor* (executa os comandos direto na máquina, sem Docker). Por isso o pipeline instala o JDK 21 na primeira execução, em uma pasta do usuário `gitlab-runner`, e o reaproveita nos jobs seguintes. O Java 17 do sistema não é alterado nem utilizado pelo pipeline.

- `/home/gitlab-runner/shared_envs/jdk21`: JDK 21 (Eclipse Temurin), usado apenas dentro dos jobs;
- `/home/gitlab-runner/shared_envs/m2-flamagavi`: repositório local do Maven, para não baixar as dependências a cada execução.

O primeiro pipeline demora mais por causa do download do JDK. Os seguintes são mais rápidos.

## Gestão ágil e ritual da equipe

| Item | Combinado |
| :--- | :--- |
| Sprints | 4 sprints semanais de 20/10 a 16/11 (Sprint 1: 20/10 a 26/10; Sprint 2: 27/10 a 02/11; Sprint 3: 03/11 a 09/11; Sprint 4: 10/11 a 16/11) |
| Daily | Curta, por chat, a cada dia de trabalho: o que fiz, o que farei, o que me impede |
| Planning | No início de cada sprint: escolher as issues, conferir estimativa e dono |
| Review e retrospectiva | No fim de cada sprint: registrar em `docs/SPRINT_REVIEW_M3.md` entregas, impedimentos e decisões |
| Board | Colunas Backlog, To Do, Doing, Review e Done. Limite de WIP: 2 issues em Doing por pessoa e 4 em Review |
| Labels | `FrontEnd`, `BackEnd`, `Prompt`, `Docs`, `Teste`, `Gestão` e as de estado do Board |
| Merge request | Sempre com `Closes #N` na descrição, pipeline verde e 1 aprovação de outra pessoa. A `master` é protegida contra push direto |
| Tempo | Registrar `/spend` na issue ao fechá-la e mover o card quando o status mudar |

## Documentação

| Documento | Conteúdo |
| :--- | :--- |
| `docs/PROJECT_CHARTER.md` | Termo de abertura e escopo |
| `docs/EAP.md` | Estrutura analítica do projeto |
| `docs/REQUISITOS.md` | Requisitos e controle de mudanças |
| `docs/SYSTEM_PROMPT.md` | Especificação do System Prompt e da persona |
| `docs/CASOS_DE_TESTE_PROMPT.md` | Testes de diálogo com problemas reais |
| `docs/RISCOS_E_COMUNICACAO.md` | Matriz de riscos e decisões |
| `docs/API_ROUTES.md` | Rotas da API |
| `CHANGELOG.md` | Histórico de mudanças relevantes |
| `docs/ARQUITETURA.md` | Arquitetura, fluxo de dados e tratamento de erros |
| `docs/GUIA_USUARIO.md` | Como usar a ByTsun |
| `docs/SPRINT_REVIEW_M3.md` | Sprint Review do Módulo 3: entregas, impedimentos, retrospectiva e evidências |
| `docs/AUDITORIA_M2.md` | Auditoria final do Módulo 2 |

## Equipe:
## Scrum Master

- Nome: Carlos Matheus de Almeida Eufrazio
- Usuário GitLab: @Carlos_Matheus_2005
- E-mail: carlos.eufrazio1@gmail.com // carlos.matheus@commmitjr.com

Responsabilidade principal: organização do projeto, acompanhamento das tarefas, organização das Issues e apoio no desenvolvimento do Frontend.

## Product Owner

- Nome: Vitor Oliveira Cardoso
- Usuário GitLab: @Vitor
- E-mail: vitorolivecard@gmail.com

Responsabilidade principal: definição e acompanhamento dos requisitos do produto, priorização das funcionalidades e apoio no desenvolvimento do Backend.

## Desenvolvedor Frontend

- Nome: Gabriel Silva Gonçalves
- Usuário GitLab: @Mewndigo
- E-mail:goncalvesgabrisilva@gmail.com

Responsabilidade principal: desenvolvimento da interface Web e integração da interface com o Backend.

## Desenvolvedor Backend

- Nome: Flávio Samora
- Usuário GitLab: @FlavioCorcini
- E-mail: flaviosamora06@gmail.com

Responsabilidade principal: desenvolvimento da API, regras de negócio, integração com o Gemini e demais componentes do Backend.