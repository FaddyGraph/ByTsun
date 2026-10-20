# Requisitos — ByTsun

Documento atualizado no Módulo 2. Mudanças relevantes também são registradas no `CHANGELOG.md`.

## 1. Requisitos Funcionais

| ID | Requisito | Estado |
| :--- | :--- | :--- |
| RF01 | **Envio de Problema:** o sistema deve permitir que o estudante envie o enunciado de um problema de programação ou um trecho de código com erro | Implementado na API; interface ainda sem envio (M3) |
| RF02 | **Dicas Progressivas:** a IA, com personalidade Tsundere, deve responder com perguntas instigantes e dicas incrementais | Em validação |
| RF03 | **Ajuda Graduada (revisado):** o sistema não deve entregar a solução completa; prioriza diagnóstico, perguntas e pistas, e a política define quando pseudocódigo ou trechos pequenos são permitidos | Em validação |
| RF04 | **Histórico de Interação:** o sistema deve manter o histórico da conversa para acompanhar o raciocínio do aluno | Parcial (histórico global, janela de 5 trocas) |
| RF05 | **Níveis de Dica (novo):** as dicas seguem quatro níveis: conceitual, estratégico, técnico e casos de borda | Em validação (casos de teste ainda sem rodar no prompt real) |
| RF06 | **Reiniciar Conversa (novo):** o sistema deve permitir limpar o histórico (`DELETE /api/chat`) | Implementado |
| RF07 | **Falhas da API (novo):** quando o Gemini falha, o sistema deve devolver mensagem clara ao usuário, sem interromper a aplicação | Implementado |
| RF08 | **Resistência a Burla (novo):** o sistema deve resistir a pedidos de solução pronta e a prompt injection, com testes registrados | Pendente (testes adversariais não registrados) |
| RF09 | **Prompt Externo (novo):** o System Prompt deve ficar em arquivo próprio e versionado, e não dentro do código | Implementado |

## 2. Requisitos Não Funcionais

| ID | Requisito | Estado |
| :--- | :--- | :--- |
| RNF01 | **Tempo de Resposta:** a resposta deve voltar em menos de 5 segundos em condições normais | Em medição (retries podem ultrapassar 5 s) |
| RNF02 | **Proteção de Chaves (detalhado):** a chave do Gemini fica em variável de ambiente, mascarada e protegida no GitLab CI/CD, e nunca no repositório | Implementado (exposição no `application.yaml` corrigida) |
| RNF03 | **Uso Simultâneo (revisado):** conversas de alunos diferentes devem ser independentes. O requisito anterior de "alta disponibilidade" foi trocado por algo verificável | Pendente (depende do RT04) |
| RNF04 | **Integração Contínua (novo):** a cada push, o GitLab deve compilar e executar os testes automaticamente | Implementado |
| RNF05 | **Ambiente Reproduzível (novo):** o README deve explicar Java 21, Maven, variável de ambiente e execução local | Implementado |
| RNF06 | **Testes sem API Real (novo):** os testes automatizados não devem chamar o Gemini nem depender de cota ou de chave | Parcial (só `contextLoads`; testes do `GeminiService` com mock pendentes) |
| RNF07 | **Rastreabilidade (novo):** mudanças significativas devem estar vinculadas a uma issue ou MR | Em andamento (conferência no GitLab registrada em `docs/AUDITORIA_M2.md`) |

## 3. Controle de Mudanças (Módulo 2)

| ID | Mudança | Motivo | Impacto | Responsável |
| :--- | :--- | :--- | :--- | :--- |
| RF03 | "Sob nenhuma hipótese" trocado por ajuda graduada com limites | Alinhar o requisito à proposta de ajuda graduada do M2 | Muda o prompt e os testes de prompt | Vitor |
| RF05 | Novo: níveis de dica | Transformar a abordagem pedagógica em critério testável | Define a estrutura do System Prompt | Vitor |
| RF06 | Novo: reiniciar conversa | Endpoint `DELETE /api/chat` já existe | Permite testar conversas do zero | Flávio |
| RF07 | Novo: tratamento de falhas da API | Reduzir o risco RT01 | Usuário recebe mensagem em vez de erro técnico | Flávio |
| RF08 | Novo: resistência a burla | Exigência do M2 e risco RP01 | Exige testes adversariais | Vitor |
| RF09 | Novo: prompt externo | Facilitar ajustes e versionamento | O prompt deixa de depender de recompilação | Flávio |
| RNF02 | Detalhamento: variável mascarada e protegida | Configuração feita no GitLab | Chave não aparece em logs nem na branch comum | Carlos |
| RNF02 | Reforço: conferir arquivos de configuração antes do merge | Chave encontrada no `application.yaml` | Revisão de MRs passa a verificar o arquivo | Carlos |
| RNF03 | "Alta disponibilidade" trocada por uso simultâneo | Termo não verificável e risco real no histórico | Exige histórico por sessão | Carlos |
| RNF04 | Novo: integração contínua | Pipeline de compilação e testes criado | Falhas aparecem antes do merge | Carlos |
| RNF05 | Novo: ambiente reproduzível | Exigência do M2 | README atualizado | Carlos |
| RNF06 | Novo: testes sem API real | Evitar custo, cota e falhas externas | Testes usam mock | Flávio |
| RNF07 | Novo: rastreabilidade | Exigência do M2 | MRs com `Closes #...` | Carlos |

## 4. Consolidação do Produto

- **Nome:** ByTsun
- **Linguagem:** Java 21
- **Backend:** Spring Boot
- **Interface:** Aplicação Web
- **IA:** Gemini
- **O que pode fazer:** receber enunciados e código com erro, e responder com perguntas e dicas graduadas
- **O que não pode fazer:** entregar a solução completa de forma direta
- **Persona:** Tsundere, exigente e sarcástica, mas focada no aprendizado
- **Escopo do Módulo 2:** System Prompt com ajuda graduada, histórico de conversa, testes de prompt e gestão de riscos