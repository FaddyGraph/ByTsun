# ByTsun

[![Version](https://img.shields.io/badge/version-v1.0.0-blue)](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/tags/v1.0.0)
[![Pipeline](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/badges/master/pipeline.svg)](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/pipelines)
[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitLab%20Pipeline-orange)](#integração-contínua-cicd)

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
- Renderização híbrida de **Markdown + LaTeX/KaTeX** nas respostas da tutora socrática (equações matemáticas inline com `$...$` e em bloco com `$$...$$`, fórmulas dentro de trechos em negrito, blocos de código com botão de cópia e sanitização contra XSS);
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
- **Interface:** Angular 22, TypeScript e KaTeX (`katex`) (pasta `FrontEnd/`)
- **Inteligência Artificial:** Gemini
- **Controle de versão e CI/CD:** Git + GitLab

## Demonstração e Evidências

As capturas e gravações de tela do fluxo da aplicação ficam em `docs/evidencias/`:

### Telas da interface
- **Tela inicial:**
  ![Tela inicial da ByTsun](docs/evidencias/prints/tela-inicial.png)
- **Nova conversa / reinício de sessão:**
  ![Fluxo de nova conversa na ByTsun](docs/evidencias/prints/nova-conversa.png)

### Cenário A — Problema Básico
- `01-cenario-basico.gif`: ![Cenário Básico 01](docs/evidencias/CenarioA-ProblemaBásico/01-cenario-basico.gif)
- `02-cenario-basico.gif`: ![Cenário Básico 02](docs/evidencias/CenarioA-ProblemaBásico/02-cenario-basico.gif)
- `03-cenario-basico.gif`: ![Cenário Básico 03](docs/evidencias/CenarioA-ProblemaBásico/03-cenario-basico.gif)
- `04-cenario-basico.gif`: ![Cenário Básico 04](docs/evidencias/CenarioA-ProblemaBásico/04-cenario-basico.gif)

### Cenário B — Problema de Grafos
- `01-cenario-Grafo.gif`: ![Cenário Grafos 01](docs/evidencias/CenarioB-ProblemaGrafos/01-cenario-Grafo.gif)
- `02-cenario-Grafo.gif`: ![Cenário Grafos 02](docs/evidencias/CenarioB-ProblemaGrafos/02-cenario-Grafo.gif)
- `03-cenario-Grafo.gif`: ![Cenário Grafos 03](docs/evidencias/CenarioB-ProblemaGrafos/03-cenario-Grafo.gif)
- `04-cenario-Grafo.gif`: ![Cenário Grafos 04](docs/evidencias/CenarioB-ProblemaGrafos/04-cenario-Grafo.gif)

## Execução Local

### Pré-requisitos

- Java 21;
- Maven (ou use o `mvnw` incluído em `BackEnd/tsunderebot/`);
- Node.js e npm (para executar o Frontend em `FrontEnd/`);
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

Com o Backend e o Frontend rodando, o chat é usado pela interface web em `http://localhost:4200`. A API REST também pode ser chamada diretamente (detalhes em `docs/API_ROUTES.md`):

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Envia uma mensagem e recebe a resposta da ByTsun |
| `DELETE` | `/api/chat/{sessionId}` | Limpa o histórico da sessão informada (retorna 204) |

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

O histórico é isolado por sessão em memória no Backend (com expiração por inatividade) e mantido no `sessionStorage` no Frontend. Para testar o contexto entre turnos, envie de 3 a 5 mensagens seguidas sobre o mesmo problema e observe se a ByTsun continua a conversa sem recomeçar. O botão de nova conversa ou o `DELETE /api/chat/{sessionId}` reinicia a conversa.

Em caso de falha da API do Gemini, o Backend tenta novamente até 4 vezes, com espera crescente, e devolve uma mensagem de erro padronizada.

### Interface web (Frontend)

A interface é uma aplicação Angular 22 (TypeScript) em `FrontEnd/` integrada ao `POST /api/chat` e ao histórico por sessão. O componente de mensagens (`MessageContentComponent`) realiza formatação híbrida de **Markdown + LaTeX/KaTeX** (`katex`), exibindo equações inline (`$...$`), blocos matemáticos (`$$...$$`), fórmulas dentro de trechos em negrito e blocos de código com botão de cópia, mantendo sanitização contra XSS (`trust: false` e escapamento padrão do Angular).

No build de produção (`FrontEnd/angular.json`), a folha de estilos `node_modules/katex/dist/katex.min.css` é carregada globalmente e o *budget* inicial (`initial`) está configurado com aviso em `800kB` e limite máximo em `1MB`.

Para rodar localmente: `cd FrontEnd && npm install && npm start` (abre `http://localhost:4200`).

## Integração Contínua (CI/CD)

O projeto usa o pipeline do GitLab, definido no arquivo `.gitlab-ci.yml` na raiz do repositório. A cada push, o pipeline valida o Backend (Spring Boot) e o Frontend (Angular) com lint, testes automatizados e build.

### Etapas do pipeline

| Etapa | Job | O que faz |
| :--- | :--- | :--- |
| lint | `lint-back` | Verifica o estilo do Backend com Checkstyle |
| lint | `lint-front` | Roda o ESLint e a checagem do Prettier no Frontend |
| test | `testar` | Executa os testes do Backend (`mvn test`) e publica o relatório JUnit |
| test | `test-front` | Executa os testes do Frontend e publica o relatório JUnit |
| build | `build-back` | Gera o `.jar` do Backend como artefato (`mvn package -DskipTests`) |
| build | `build-front` | Gera o build de produção do Angular (`FrontEnd/dist/`) |

Os jobs do Frontend rodam apenas quando há mudanças em `FrontEnd/` ou no `.gitlab-ci.yml`.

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
| Sprints | Módulo 3: 4 sprints semanais de 20/10 a 16/11 (Sprint 1: 20/10 a 26/10; Sprint 2: 27/10 a 02/11; Sprint 3: 03/11 a 09/11; Sprint 4: 10/11 a 16/11). Módulo 4: 17/11 a 07/12 (estabilização, documentação final, pitch e release `v1.0.0`) |
| Daily | Curta, por chat, a cada dia de trabalho: o que fiz, o que farei, o que me impede |
| Planning | No início de cada sprint: escolher as issues, conferir estimativa e dono |
| Review e retrospectiva | No fim de cada sprint: registrar em `docs/SPRINT_REVIEW_M3.md` entregas, impedimentos e decisões. No fim do projeto: retrospectiva final em `docs/RETROSPECTIVA.md` |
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
| `docs/RELATORIO_FINAL_GESTAO.md` | Relatório final de gestão do projeto |
| `docs/RETROSPECTIVA.md` | Retrospectiva final da equipe: acertos, problemas, métricas e lições aprendidas |
| `docs/slides/apresentacao_pitch.pdf` | Slides do pitch final |

## Autores

| Nome | Login GitLab | Papel no Projeto |
| :--- | :--- | :--- |
| Carlos Matheus de Almeida Eufrazio | `@Carlos_Matheus_2005` | Scrum Master |
| Vitor Oliveira Cardoso | `@Vitor` | Product Owner |
| Gabriel Silva Gonçalves | `@Mewndigo` | Desenvolvedor Frontend |
| Flávio Samora | `@FlavioCorcini` | Desenvolvedor Backend |

## Equipe

### Scrum Master

- **Nome:** Carlos Matheus de Almeida Eufrazio
- **Usuário GitLab:** `@Carlos_Matheus_2005`
- **E-mail:** `carlos.eufrazio1@gmail.com` / `carlos.matheus@commmitjr.com`
- **Responsabilidade principal:** organização do projeto, acompanhamento das tarefas, organização das Issues e apoio no desenvolvimento do Frontend.

### Product Owner

- **Nome:** Vitor Oliveira Cardoso
- **Usuário GitLab:** `@Vitor`
- **E-mail:** `vitorolivecard@gmail.com`
- **Responsabilidade principal:** definição e acompanhamento dos requisitos do produto, priorização das funcionalidades e apoio no desenvolvimento do Backend.

### Desenvolvedor Frontend

- **Nome:** Gabriel Silva Gonçalves
- **Usuário GitLab:** `@Mewndigo`
- **E-mail:** `goncalvesgabrisilva@gmail.com`
- **Responsabilidade principal:** desenvolvimento da interface Web e integração da interface com o Backend.

### Desenvolvedor Backend

- **Nome:** Flávio Samora
- **Usuário GitLab:** `@FlavioCorcini`
- **E-mail:** `flaviosamora06@gmail.com`
- **Responsabilidade principal:** desenvolvimento da API, regras de negócio, integração com o Gemini e demais componentes do Backend.