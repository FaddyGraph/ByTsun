# Relatório Final de Gestão — ByTsun

**Data base dos dados:** 27/11/2026 · **Responsável:** Vitor Cardoso

## 1. Balanço de Escopo (EAP do M1)

Com base na EAP do M1 (`1.0 ByTsun`, ramificações `1.1` a `1.8`) e na evolução até o M4:

### Concluído
- **1.1 Interface com o Usuário:** estrutura Web inicial em Angular, entrada de enunciado/código, exibição de perguntas e dicas, histórico/sessão por aba (`sessionStorage`), botão "Nova conversa", avisos de limitação/erro e renderização de Markdown/blocos de código.
- **1.2 Core Lógico e Prompt:** definição da personalidade Tsundere, estratégia socrática com dicas progressivas, restrição de entrega de solução direta, processamento de problema/código e validação pedagógica/aceite do MVP pelo PO.
- **1.3 Integração com a Inteligência Artificial:** cliente HTTP no Backend, integração com o Gemini, gestão de chave via configuração/variáveis, tratamento de erros e retries/timeouts.
- **1.4 Gestão do Contexto e Histórico:** registro de mensagens, recuperação de contexto por `sessionId` (expiração de 60 min e limpeza via `DELETE /api/chat/{sessionId}`) e envio do contexto nas interações.
- **1.5 Backend e Regras de Negócio:** estrutura Java/Spring, endpoints da API, regras de negócio/validação de entrada e integração com o Frontend.
- **1.6 Testes e Qualidade:** testes automatizados no Backend e no Frontend, cenários de teste de prompt e validação ponta a ponta do MVP.
- **1.7 Infraestrutura e DevOps:** controle de versão no Git/GitLab, ambientes de desenvolvimento/execução e pipelines CI/CD com lint, testes e build para Back e Front.
- **1.8 Documentação e Gestão do Projeto:** `PROJECT_CHARTER.md`, `EAP.md`, `REQUISITOS.md`, `RISCOS_E_COMUNICACAO.md`, `ARQUITETURA.md`, `API_ROUTES.md`, `GUIA_USUARIO.md`, `CHANGELOG.md`, `SPRINT_REVIEW_M3.md` e gestão por issues/MRs/milestones.

### Adaptado
- **1.4 Gestão do Contexto e Histórico:** histórico mantido em memória por `sessionId` (com expiração de 60 min e `sessionStorage` no Front) em vez de persistência externa em banco de dados.
- **1.6 Testes e Qualidade:** regressão automatizada do prompt (`casos.json`) e suítes complementares mantidas em evolução/ajuste no M4 sem travar o aceite do MVP.
- **1.7 Infraestrutura e DevOps:** Java 21 instalado na pasta do runner no CI em vez de rebaixar o `pom.xml` para Java 17; limite de estilo de componente no Angular ajustado para `10 kB / 16 kB` após o build falhar com `chat.component.scss` em `8,46 kB`.
- **1.8 Documentação e Gestão do Projeto:** organização das issues do M4 e revisão de duplicidades/sobreposições na planilha (`#25`–`#28` vs. `#75`–`#78`).

### Despriorizado
- **Persistência em banco de dados e recursos extras fora do núcleo do MVP:** funcionalidades secundárias ou otimizações não essenciais ao fluxo socrático principal ficaram fora do escopo fechado do MVP (com o modo escuro mesclado fora do planejamento inicial via `!49` e registrado no changelog).

---

## 2. Métricas de Esforço: Estimado × Realizado

Dados extraídos da exportação do GitLab em **27/11/2026** (`ByTsun_estimado_vs_realizado.xlsx`).

### Resumo por Pessoa
| Integrante | Issues (Total) | Estimado Total (h) | Estimado Fechadas (h) | Estimado Abertas M4 (h) | Realizado `/spend` (h) | Issues com `/spend` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Carlos Eufrazio | 18 | 63,0h | 52,0h | 11,0h | 0,0h | 0 |
| Flávio Samora | 17 | 81,0h | 73,0h | 8,0h | 4,5h | 2 |
| Gabriel Silva Gonçalves | 16 | 65,0h | 55,0h | 10,0h | 0,0h | 0 |
| Vitor Cardoso | 18 | 75,0h | 61,0h | 14,0h | 0,0h | 0 |
| **Total** | **69** | **284,0h** | **241,0h** | **43,0h** | **4,5h** | **2** |

### Estimado e Realizado por Módulo
| Módulo / Grupo | Estimado (h) | Realizado `/spend` (h) | Observação |
| :--- | :---: | :---: | :--- |
| Módulo 1 | 17,0h | 4,5h | Único módulo com `/spend` registrado (`#14`: 1,5h; `#15`: 3,0h) |
| Módulo 2 | 108,0h | 0,0h | Sem registro de `/spend` na exportação |
| Módulo 3 | 115,0h | 0,0h | Sem registro de `/spend` na exportação |
| Módulo 4 | 43,0h | 0,0h | `#25`–`#28` somam 28,0h e `#75`–`#78` somam 15,0h (se `#25`–`#28` forem fechadas como duplicadas, o M4 cai para 15,0h) |
| Sem milestone | 1,0h | 0,0h | Issue `#4` (`[TESTE]`) |
| **Total** | **284,0h** | **4,5h** | Inclui issues `[TESTE]` (`#1`–`#4`, 4,0h) e issue `#8` sem estimativa |

### Limitação da Métrica de Realizado e Saneamento do Backlog
- **Apontamento incompleto:** apenas **2 de 69 issues** (`#14` e `#15`, ambas no Módulo 1, totalizando `4,5h`) possuem tempo gasto registrado via `/spend` até `27/11/2026`. Por isso, não é possível apurar o realizado completo da equipe nem calcular o desvio real de horas nos Módulos 2, 3 e 4 sem o lançamento individual e reexportação do CSV — limitação já mapeada no risco **RC06**.
- **Higiene do backlog:** as issues `#25` a `#28` (M4) aparentam duplicar `#75` a `#78` (caso encerradas como duplicadas, a estimativa das abertas no M4 reduz de `43,0h` para `15,0h`); além disso, a issue `#8` consta sem estimativa, a `#4` sem *milestone* e as issues `"[TESTE]"` (`#1` a `#4`, `4,0h`) foram incluídas nos totais da planilha.

---

## 3. Encerramento dos Riscos

### Riscos Técnicos
| ID | Risco | O que aconteceu | Como a mitigação funcionou / Status |
| :--- | :--- | :--- | :--- |
| **RT01** | Limite de requisições / indisponibilidade da API Gemini | Ocorrências de limites/erros externos da API durante desenvolvimento e testes. | Mitigado com retries com backoff, exceções tratadas, timeout no Front (30 s) e testes mockados em `GeminiServiceTest`. Status: **Mitigado** (sujeito a limites externos da API). |
| **RT02** | Alucinação do modelo | Respostas técnicas exigiram revisão em testes; parte das diretrizes v1.1/v1.2 ficou fora do prompt carregado no backend (ligado ao RP05). | Mitigado com aviso de erro na interface, revisão de casos de teste e alinhamento de prompt. Status: **Em mitigação** / encerramento no fechamento do M4. |
| **RT03** | Tempo de resposta acima de 5 s (RNF01) | Chamadas à API e cenários com retry podem exceder 5 s em picos/latência de rede. | Mitigado com timeouts configurados (5 s conexão / 25 s leitura no Back; 30 s no Front), estado "Pensando..." e bloqueio de envio duplicado. Status: **Em mitigação** (limitação documentada). |
| **RT04** | Histórico em memória / sessão | Reinício do backend ou inatividade > 60 min limpa o histórico em memória. | Isolamento por `sessionId`, expiração de 60 min, `DELETE /api/chat/{sessionId}` e `sessionStorage` no Front resolveram mistura entre sessões. Status: **Mitigado** (persistência em banco fora do escopo do MVP). |
| **RT05** | Exposição da chave da API | Ocorreu exposição anterior no `application.yaml`. | Chave revogada, arquivo ajustado para variável de ambiente/configuração segura e conferência adicionada à revisão de MRs. Status: **Ocorreu e mitigado**. |
| **RT06** | Incompatibilidade Java 17 × Java 21 no pipeline | Runner possuía Java 17 enquanto o projeto usava Java 21. | Resolvido instalando JDK 21 na pasta do runner no CI e reaproveitando entre jobs. Status: **Ocorreu e mitigado**. |

### Riscos de Escopo e Cronograma
| ID | Risco | O que aconteceu | Como a mitigação funcionou / Status |
| :--- | :--- | :--- | :--- |
| **RC01** | Concentração no caminho crítico | Tarefas de prompt, testes e integração exigiram atenção próxima. | Mitigado com acompanhamento do Board, divisão de testes e apoio cruzado. Status: **Mitigado**. |
| **RC02** | Integração Frontend/Backend atrasada | Integração HTTP e ajustes de UX concentraram-se na reta final do M3. | Concluída no M3 (`POST /api/chat`, estados de erro/loading, `sessionId` e validação E2E). Status: **Ocorreu e mitigado**. |
| **RC03** | Aumento de escopo (scope creep) | Modo escuro (`!49`) entrou sem issue prévia no plano do M3. | Registrado no `CHANGELOG.md` e mantido controle sobre o escopo principal. Status: **Em mitigação**. |
| **RC04** | Conflitos de branch / revisão de MRs | Houve MRs com autoaprovação ou sem aprovador explícito no M3. | Fluxo por MR com pipeline verde mantido; reforço de regra de revisão no M4. Status: **Em mitigação**. |
| **RC05** | Rastreabilidade insuficiente | Parte dos MRs do M3 não trouxe `Closes #N` inicialmente. | `CHANGELOG.md` atualizado com vínculos e template/revisão reforçados no M4. Status: **Em mitigação**. |
| **RC06** | Esforço não registrado (`/spend`) | Apenas 2 issues (`#14` e `#15`) tiveram `/spend` registrado até `27/11/2026`. | Documentado na métrica e reforçado para o encerramento do M4. Status: **Ocorreu**. |
| **RC07** | Issues fechadas em bloco no fim do prazo | Várias issues do M3 foram fechadas na reta final. | Acompanhamento de Board e encerramento formal na milestone. Status: **Ocorreu**. |

### Riscos Pedagógicos
| ID | Risco | O que aconteceu | Como a mitigação funcionou / Status |
| :--- | :--- | :--- | :--- |
| **RP01** | IA entregar resposta direta ou ceder a prompt injection | Testes adversariais desafiaram o prompt para forçar código pronto ou quebra de regras. | Diretrizes/regras no prompt e bateria de testes adversariais validaram a postura pedagógica e a resistência a burlas. Status: **Em mitigação** / consolidado nos testes. |
| **RP02** | Ajuda sem gradação | Necessidade de manter dicas progressivas e pseudocódigo sem pular direto para a resposta. | Níveis de dica e regras pedagógicas definidos e testados em cenários reais/adversariais. Status: **Em mitigação**. |
| **RP03** | Tom Tsundere soar ofensivo | Sarcasmo excessivo poderia gerar ruído com o estudante. | Persona calibrada para provocações leves sem ataque pessoal. Status: **Mitigado**. |
| **RP04** | Estudante achar que a IA nunca erra | Risco de uso acrítico das respostas geradas. | Aviso visível na interface de que a IA pode errar e não entrega solução pronta, além de "Nova conversa". Status: **Mitigado**. |
| **RP05** | Divergência entre prompt documentado e em execução | Diferenças entre documentação e arquivo carregado pelo backend exigiram alinhamento. | Alinhamento das diretrizes/arquivo de prompt e reexecução dos testes. Status: **Em mitigação / encerramento no M4**. |