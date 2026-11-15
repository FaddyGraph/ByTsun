# Auditoria final do Módulo 2 — ByTsun

## 1. Escopo

Conferir, ao final do M2, se o que foi entregue estava coerente com o que os documentos descreviam, e se havia rastreabilidade entre issues, MRs e documentação.

## 2. Achados da auditoria

| # | Achado | Risco ou requisito | Tratamento no M2 | Situação em 15/11/2026 |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Chave da API encontrada em texto aberto no `application.yaml` | RT05, RNF02 | Chave revogada, arquivo restaurado para `${GEMINI_API_KEY:}` e conferência do arquivo incluída na revisão de MRs ([#49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/49), [#53](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/53)) | Ocorreu e mitigado |
| 2 | O frontend Angular tinha só o layout: sem botão de envio e sem chamada HTTP | RC02 | Registrado como risco que ocorreu; integração priorizada no M3 | Resolvido no M3 ([#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55)) |
| 3 | O backend carrega `DIRETRIZES_PROMPT.md`, mas os 3 casos de teste foram escritos a partir de `SYSTEM_PROMPT.md` | RP05 | Confirmado e registrado; alinhamento pedido no M3 ([#70](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/70)) | **Aberto**: o arquivo do backend ainda não tem as regras v1.1/v1.2 |
| 4 | Histórico de conversa único e compartilhado por todos os usuários | RT04, RNF03 | Documentada a limitação (um aluno por vez na demonstração) | Resolvido no M3 ([#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65)) |
| 5 | Único teste do backend era o `contextLoads` (que chamava a API real) | RNF06, RT01 | `CommandLineRunner` removido e valor padrão da chave; testes do `GeminiService` mesclados em [!27](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/27) (22/10) | Resolvido no M3 ([#67](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/67)) |
| 6 | Resistência a burla (prompt injection) sem teste adversarial | RF08, RP01 | Registrado como pendente | Testes adversariais feitos no M3 ([#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71)); regra ainda ausente do prompt em execução (RP05) |
| 7 | `API_ROUTES.md` citava `DELETE /api/chat/historico`, mas o código expõe `DELETE /api/chat` | Documentação × código | Documento corrigido | Atualizado no M3 para `DELETE /api/chat/{sessionId}` |
| 8 | README citava `tsunbot.html` e repetia a seção de stack | Documentação × código | Seção duplicada removida e trecho do Frontend corrigido | Atualizado no M3 |
| 9 | Pipeline: runner com Java 17 e projeto com Java 21 | RT06 | JDK 21 instalado em pasta do runner ([#50](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/50)) | Ocorreu e mitigado |
| 10 | Tempo de resposta pode passar de 5 s com retries | RT03, RNF01 | Registrado como risco aberto | Em mitigação (indicador "Pensando..." e timeout no Front) |
| 11 | `CHANGELOG.md` e documentos sem vínculo com issues e MRs | RC05, RNF07 | Pendência assumida para o M3 | Coluna Issue/MR adicionada em 15/11 ([#64](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/64)) |

## 3. Rastreabilidade do Módulo 2

Nas 24 issues do M2 listadas abaixo, todas estão fechadas. A coluna "Diferença" compara a data de fechamento com o prazo.

| Issue | Título | Responsável | Prazo | Fechada | Diferença |
| :--- | :--- | :--- | :---: | :---: | :---: |
| [#16](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/16) | Implementação do Service de Comunicação com a API Gemini | Flávio | 19/10 | 20/10 | +1 d |
| [#17](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/17) | Calibração e Construção do System Prompt Tsundere Socrático | Vitor | 19/10 | 19/10 | +0 d |
| [#19](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/19) | Prototipagem da Interface Web e Componente de Chat | Gabriel | 19/10 | 20/10 | +1 d |
| [#20](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/20) | Configuração de Variáveis de Ambiente no GitLab CI/CD | Carlos | 19/10 | 20/10 | +1 d |
| [#35](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/35) | Implementar GeminiService e DTOs da API Gemini | Flávio | 06/10 | 09/10 | +3 d |
| [#36](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/36) | Implementar tratamento de erros da API Gemini | Flávio | 10/10 | 16/10 | +6 d |
| [#37](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/37) | Implementar histórico de conversação do assistente | Flávio | 14/10 | 19/10 | +5 d |
| [#38](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/38) | Testar e integrar o motor de diálogo | Flávio | 18/10 | 20/10 | +2 d |
| [#39](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/39) | Definir regras pedagógicas do System Prompt | Vitor | 06/10 | 05/10 | -1 d |
| [#40](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/40) | Definir personalidade Tsundere do Professor Agente | Vitor | 09/10 | 15/10 | +6 d |
| [#41](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/41) | Implementar os quatro níveis de dicas progressivas | Vitor | 11/10 | 15/10 | +4 d |
| [#42](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/42) | Criar e documentar o System Prompt | Vitor | 13/10 | 19/10 | +6 d |
| [#43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/43) | Criar e documentar casos de teste do Prompt | Vitor | 18/10 | 19/10 | +1 d |
| [#44](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/44) | Criar layout responsivo da tela de chat | Gabriel | 06/10 | 20/10 | +14 d |
| [#45](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/45) | Implementar entrada de texto e código | Gabriel | 09/10 | 20/10 | +11 d |
| [#46](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/46) | Implementar componente de mensagens e histórico | Gabriel | 12/10 | 20/10 | +8 d |
| [#47](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/47) | Implementar fluxo inicial do usuário com dados mockados | Gabriel | 15/10 | 20/10 | +5 d |
| [#48](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/48) | Integrar componente de chat com o Backend | Gabriel | 18/10 | 15/10 | -3 d |
| [#49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/49) | Configurar GEMINI_API_KEY no GitLab CI/CD | Carlos | 06/10 | 06/10 | +0 d |
| [#50](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/50) | Configurar pipeline de compilação e testes | Carlos | 09/10 | 15/10 | +6 d |
| [#51](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/51) | Validar segurança do pipeline e atualizar documentação | Carlos | 13/10 | 15/10 | +2 d |
| [#52](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/52) | Atualizar documentação de riscos e requisitos | Carlos | 16/10 | 15/10 | -1 d |
| [#53](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/53) | Realizar auditoria final e garantir rastreabilidade do M2 | Carlos | 18/10 | 20/10 | +2 d |
| [#54](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/54) | Documentar rotas da API para integração do Frontend | Flávio | 10/10 | 16/10 | +6 d |

### Merge requests do M2 ([!6](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/6) a [!28](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/28))

| MR | Título | Autor | Estado | Atualizado |
| :--- | :--- | :--- | :--- | :---: |
| [!6](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/6) | Setup/backend inicial | Flávio | Mesclado | 12/09 |
| [!7](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/7) | Atualização da documentação | Carlos | Mesclado | 13/09 |
| [!8](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/8) | Editar README.md | Vitor | Mesclado | 14/09 |
| [!9](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/9) | Feature/backend ia | Carlos | Mesclado | 14/09 |
| [!10](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/10) | Feature/backend ia | Flávio | Mesclado | 14/09 |
| [!11](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/11) | cria o front inicial | Gabriel | Mesclado | 17/09 |
| [!12](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/12) | docs: adiciona regras pedagogicas do system prompt | Vitor | Mesclado | 05/10 |
| [!13](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/13) | chore(git): remover ficheiros de IDE e build do repositório | Flávio | Mesclado | 07/10 |
| [!14](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/14) | Pipeline build test | Carlos | Mesclado | 09/10 |
| [!15](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/15) | Resolve "[M2] Definir personalidade Tsundere do Professor Agen | Vitor | Mesclado | 15/10 |
| [!16](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/16) | Resolve "[M2] Implementar os quatro níveis de dicas progressiv | Vitor | Mesclado | 15/10 |
| [!17](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/17) | Draft: Resolve "[M2] Implementar tratamento de erros da API Ge | Flávio | Fechado (rascunho) | 18/10 |
| [!18](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/18) | Draft: Resolve "[M2] Documentar rotas da API para integração d | Flávio | Fechado (rascunho) | 18/10 |
| [!19](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/19) | Scrum master - Mais Documentação | Carlos | Mesclado | 19/10 |
| [!20](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/20) | Docs/54 documentar rotas api | Flávio | Mesclado | 18/10 |
| [!21](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/21) | Resolve "[M2] Criar e documentar o System Prompt" | Vitor | Mesclado | 19/10 |
| [!22](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/22) | Feat/tratamento erros gemini | Flávio | Mesclado | 18/10 |
| [!23](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/23) | Resolve "[M2] Criar e documentar casos de teste do Prompt" | Vitor | Mesclado | 19/10 |
| [!24](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/24) | Resolve "[M2] Calibração e Construção do System Prompt Tsunder | Vitor | Mesclado | 19/10 |
| [!25](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/25) | Draft: Resolve "[M2] Implementar histórico de conversação do a | Flávio | Fechado (rascunho) | 18/10 |
| [!26](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/26) | feat(service): implementar historico de conversacao com janela | Flávio | Mesclado | 19/10 |
| [!27](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/27) | test: adiciona testes unitários e validação do GeminiService ( | Flávio | Mesclado | 22/10 |
| [!28](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/28) | Integracao frontend | Gabriel | Mesclado | 20/10 |

Observações: os rascunhos `!17`, `!18` e `!25` foram fechados sem merge e substituídos por `!22`, `!20` e `!26`. A maioria dos MRs do M2 não traz `Closes #N` na descrição; só `!6`, `!15`, `!16`, `!21`, `!23` e `!24` trazem.

## 4. Pendências que migraram para o Módulo 3

| Pendência do M2 | Issue do M3 | Situação em 15/11/2026 |
| :--- | :--- | :--- |
| Integração Front × Back | [#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55) | Concluída |
| Histórico por sessão | [#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65) (Back), [#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58) (Front) | Concluída |
| Prompt v1.1 e alinhamento de documentos | [#70](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/70) | Docs atualizados; prompt do backend sem as regras novas |
| Testes adversariais e casos reais | [#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71) | Registrados em `CASOS_DE_TESTE_PROMPT.md` |
| Testes do backend sem API real | [#67](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/67) | Concluída, com lacunas (controller) |
| CORS, contrato da API e arquitetura | [#68](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/68) | Concluída |
| Pipeline em estágios e CI do Front | [#69](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/69), [#60](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/60) | Concluída |
| CHANGELOG com vínculos e este documento | [#64](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/64) | Concluída nesta entrega |