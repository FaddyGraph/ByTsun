# Sprint Review — Módulo 3 (ByTsun)

**Período:** 20/10/2026 a 16/11/2026 (4 sprints) · **Scrum Master:** Carlos

> **Como este documento foi montado:** os números vêm da exportação das issues e dos merge requests do GitLab e da `master` da mesma data. Duas informações não existem nos dados e estão marcadas: **horas reais** (ninguém registrou `/spend` no M3) e **comentários de revisão** (a exportação não os inclui). 

## 1. Resumo

| Indicador | Resultado |
| :--- | :--- |
| Issues planejadas para o M3 ([#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55) a [#74](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/74)) | 20 |
| Issues fechadas | 19 (95%). Abertas: [#64](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/64) (esta Sprint Review). A issue [#74](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/74) foi concluída e validada. |
| Horas estimadas | 79h; as 18 issues fechadas originais somavam 71h (90%) |
| Fechadas até o prazo planejado | 5 de 18; as outras 13 fecharam depois do prazo. Atraso médio considerando as 18: 3,8 dias |
| Merge requests do M3 (`!29` a `!49`) | 21 criados: 19 mesclados e 2 fechados sem merge |
| Revisão por outra pessoa | 14 dos 19 MRs mesclados (74%) |
| Pipeline | Back e Front com `lint`, `test` e `build`; as falhas de 14 e 15/11 no Front (tamanho do SCSS e Prettier) foram corrigidas por MR |
| MVP | Fluxo ponta a ponta no navegador (envio, resposta, `sessionId`, Nova conversa, avisos) validado e aceito pelo PO. Evidências em `docs/evidencias/` |
| Principal pendência | O prompt que o backend carrega não contém as regras v1.1/v1.2 (RP05, seção 7) |

Além das 20 issues planejadas, a milestone ainda tem as issues [#21](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/21), [#22](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/22), [#23](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/23), [#24](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/24) (criadas antes do plano, com prazo de 16/11, abertas). Elas se sobrepõem às 20 issues e precisam de decisão (seção 8).

## 2. Entregas por sprint

A coluna "Fechadas" usa a data de fechamento das issues no GitLab.

| Sprint | Período | Foco planejado | Fechadas na sprint | Observação |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 20/10 a 26/10 | Boards e CI, CORS e contrato, prompt v1.1, início da integração do Front | [#63](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/63) (23/10), [#68](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/68) (23/10) | B5 (CI do Back, prazo 26/10) e P1 (prompt v1.1, prazo 23/10) fecharam na Sprint 2 |
| 2 | 27/10 a 02/11 | Histórico por sessão, robustez de entrada, Front conectado, lint do Front | [#70](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/70) (27/10), [#69](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/69) (28/10), [#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65) (30/10), [#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71) (02/11) | O lint do Front (S1, prazo 28/10) e a conexão do Front (F1, prazo 30/10) atrasaram; ver impedimentos |
| 3 | 03/11 a 09/11 | Testes (back, front, prompt), UX, renderização de código | [#66](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/66) (03/11), [#60](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/60) (05/11), [#61](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/61) (05/11), [#67](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/67) (09/11), [#72](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/72) (09/11) | Back e prompt em dia; Front concentrado em S1 e S2 |
| 4 | 10/11 a 16/11 | Congelar funcionalidades em 12/11; demo, documentação e fechamento | [#73](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/73) (13/11), [#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55) (15/11), [#56](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/56) (15/11), [#57](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/57) (15/11), [#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58) (15/11), [#59](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/59) (15/11), [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62) (15/11), [#74](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/74) | Sete issues fechadas na sprint; aceite do MVP (issue #74) validado pelo PO. O congelamento de 12/11 não foi respeitado pelos MRs do Front (`!42`, `!45`, `!46`, `!47` e `!49` são de 14 e 15/11) |

## 3. Estimado × real por pessoa

| Pessoa | Issues fechadas | Estimado (total) | Estimado (das fechadas) | Real (`/spend`) | Fechadas no prazo | Atraso médio das fechadas |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Gabriel | 5/5 | 14h | 14h | não registrado | 0 de 5 | 8,8 dias |
| Carlos | 4/5 | 19h | 15h | não registrado | 1 de 4 | 3,8 dias |
| Flávio | 5/5 | 24h | 24h | não registrado | 2 de 5 | 1,2 dias |
| Vitor | 5/5 | 22h | 22h | não registrado | 3 de 5 | 0,6 dias |
| **Total** | **19/20** | **79h** | **75h** | **não registrado** | **6 de 19** | **3,6 dias** |

- **Real (`/spend`):** nenhuma das 20 issues do M3 tem horas registradas. As únicas issues da exportação com tempo gasto são [#14](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/14) (1h30 de 3h) e [#15](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/15) (3h de 3h), do Módulo 1. Sem esse dado, a comparação estimado × real não pode ser feita; é o risco RC06. Ação para o M4: registrar `/spend` ao fechar cada issue.
- **Prazo:** as datas de fechamento do Gabriel refletem quando as issues foram movidas no Board, não só quando o trabalho aconteceu. Os MRs mostram que a integração inicial entrou em 20/10 (`!28`) e os ajustes continuaram até 15/11 (`!40`, `!42`, `!45`, `!46`, `!47`). Mesmo assim, a regra "mover o card quando o status mudar" não foi seguida (RC07).
- **Distribuição:** as horas estimadas seguem o plano (Gabriel 14h, Carlos 19h, Flávio 24h, Vitor 22h). Carlos tinha 12h estimadas de apoio direto ao Front ([#60](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/60), [#61](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/61), [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62)), como previsto no plano.

## 4. Impedimentos e incidentes

| Impedimento | Evidência | Efeito | Tratamento |
| :--- | :--- | :--- | :--- |
| Integração do Front tardia | [#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55) fechada em 15/11 (prazo 30/10); o risco RC02 já havia ocorrido na auditoria de 19/10 | Issues de UX e `sessionId` ([#56](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/56), [#57](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/57), [#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58)) concentradas nos últimos dias | Fechadas em 15/11; RC02 como "Ocorreu e mitigado" |
| CI do Front dependia do esqueleto do Back (B5 → S1) | B5 fechou em 28/10; o MR do lint do Front foi aberto em 28/10 e mesclado em 05/11 (prazo da S1: 28/10) | Lint e testes do Front só entraram no pipeline na Sprint 3 | Resolvido em [!32](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/32) |
| `build-front` falhando por tamanho do SCSS | `chat.component.scss` com 8,46 kB contra limite de 8 kB (14/11) | Branch de estados de carregamento sem build verde | Limite subido para 10/16 kB em [!43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/43) |
| `lint-front` falhando por formatação | Prettier reprovou os specs do chat (14 e 15/11) | MRs retrabalhados | Corrigido em [!40](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/40), [!44](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/44) |
| Testes do Front dependentes da ordem dos merges | Specs escritos para o código da `master` tiveram de ser reescritos para a branch de estados ([!42](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/42)) | Retrabalho nos testes ([#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62)) | Specs atualizados e mesclados em [!43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/43), [!44](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/44) |
| Divergência entre prompt documentado e em execução | `docs/DIRETRIZES_PROMPT.md` (20 linhas, só o adendo) × arquivo do backend sem as regras | Testes de prompt e requisitos RF05, RF08 podem não refletir o bot real | Aberto (RP05) |
| Horas não registradas | Nenhuma issue do M3 com `/spend` | Impossível comparar estimado × real | Aberto (RC06) |
| Issues antigas do M3 abertas | [#21](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/21), [#22](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/22), [#23](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/23), [#24](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/24) (prazo 16/11, 36h estimadas) | Milestone não fecha com issues abertas | Decisão na seção 8 |

## 5. Retrospectiva

**O que funcionou**
- Revisão cruzada: 14 dos 19 MRs mesclados foram aprovados por quem não era o autor (MRs do Flávio aprovados pelo Vitor, e os do Vitor e do Gabriel pelo Carlos e pelo Flávio).
- Backend entregue quase todo no prazo: as cinco issues do Flávio fecharam entre 0 e 3 dias do prazo.
- Isolamento de sessão de ponta a ponta: backend ([#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65)) e Front ([#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58)), com testes automatizados dos dois lados.
- Pipeline dos dois lados com `lint`, `test` e `build`, o que pegou falhas reais de formatação e de tamanho de estilo antes do merge.
- Documentação viva: `ARQUITETURA.md`, `API_ROUTES.md`, `GUIA_USUARIO.md`, riscos e requisitos atualizados em MRs próprios.

**O que atrapalhou**
- Issues fechadas em bloco no último dia e sem horas registradas, o que escondeu o andamento real.
- Front com pouco tempo disponível (previsto no plano) e entrega concentrada na Sprint 4, depois do congelamento de 12/11.
- Três MRs aprovados pelo próprio autor e dois sem aprovador; só 4 de 21 MRs com `Closes #N`.
- Documentos afirmando "implementado e validado" para itens que o código não sustenta (RP05, RF05, RF08, RNF06 e RNF07, seção 7).

**Ações propostas para o M4**
| Ação | Responsável | Prazo sugerido |
| :--- | :--- | :--- |
| Registrar `/spend` ao fechar cada issue | Todos | A cada issue |
| Bloquear aprovação do próprio MR e exigir `Closes #N` no template | Carlos | Início da Sprint 1 do M4 |
| Copiar as regras v1.1/v1.2 para o prompt do backend e reexecutar os casos | Vitor, com apoio do Flávio | Início da Sprint 1 do M4 |
| Ligar o `casos.json` a um teste automatizado de regressão | Vitor e Flávio | Sprint 1 do M4 |
| Mover cards do Board quando o status mudar (revisar na daily) | Todos | Contínuo |
| Testes de controller do Back (400 e `DELETE`) | Flávio | Sprint 1 do M4 |

## 6. Decisões do módulo

| Decisão | Motivo | Evidência |
| :--- | :--- | :--- |
| Histórico por sessão em memória, com expiração de 60 min | Simples e suficiente para o MVP; evita misturar conversas | [!33](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/33), RT04 |
| Limite de 4000 caracteres, igual no Back e no Front | Entrada validada antes de chamar o Gemini | [!35](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/35), [!42](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/42) |
| `sessionId` no `sessionStorage` | Isolar abas e restaurar a sessão ao recarregar | [!46](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/46) |
| Subir o limite de estilo por componente para 10/16 kB | Build falhou com 8,46 kB; a alternativa (dividir o SCSS) custaria mais tempo | [!43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/43) |
| Manter `master` protegida: tudo entra por MR com pipeline verde | Rastreabilidade e revisão | [#63](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/63) |
| Plano de corte não acionado | As issues cortáveis (F4, botão copiar, job manual do P3) foram entregues ou ficaram como pendência | Seção 7 |
| Relatório JUnit e falha proposital do `test-front` fora do M3 | Prazo; os resultados aparecem no log do job | [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62), RISCOS seção 7 |

## 7. Escopo não entregue e divergências conhecidas

| Item | Situação em 15/11/2026 | Issue |
| :--- | :--- | :--- |
| Regras v1.1 e v1.2 no prompt em execução | Estão só em `docs/DIRETRIZES_PROMPT.md`; o arquivo do backend não tem a regra contra burla, a de incerteza nem a de escopo. O `CHANGELOG.md` e o `SYSTEM_PROMPT.md` afirmam o contrário | [#70](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/70), [#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71) |
| Regressão do prompt | O `casos.json` existe, mas fica em `src/test/java/.../resources/` e nenhum teste o lê; não há teste do texto do prompt nem job manual | [#72](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/72) |
| `REQUISITOS.md` | RF05 e RF08 como "implementado e validado (testado no CI/CD)" e RNF06 como "fixtures JSON na pipeline" não têm correspondência no pipeline; RNF07 cita MRs com `Closes #N`, mas só 4 de 21 têm | [#73](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/73) |
| Testes do Back | Faltam testes de controller (400 e `DELETE`), janela de 5 trocas e erros 429/timeout | [#67](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/67) |
| Checkstyle | Usa `google_checks.xml`, que gera avisos; provavelmente o `lint-back` não reprova o job | [#69](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/69) |
| Relatório JUnit do `test-front` e falha proposital | Não realizados | [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62) |
| Aceite do MVP pelo PO | Validado e concluído com sucesso pelo PO (Issue [#74](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/74) fechada) | [#74](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/74) |
| Modo escuro | Mesclado sem issue (`!49`), fora do plano | RC03 |

> Sugestão: o Vitor deve revisar as linhas de `REQUISITOS.md` e do `CHANGELOG.md` que tratam do prompt, e o Flávio deve confirmar o comportamento do Checkstyle. Este documento registra a divergência; ele não altera os requisitos.

## 8. Evidências de colaboração

- **Merge requests:** apêndice A, com autor, aprovador e quem mesclou ([!29](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/29) a [!49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/49)). Resumo do M3: Gabriel 7 MRs, Flávio 5, Carlos 5, Vitor 4; mesclados por Carlos (15) e Flávio (4); aprovações cruzadas entre os quatro integrantes.
- **Revisão cruzada no Back:** os MRs do Flávio ([!33](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/33), [!35](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/35), [!37](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/37)) foram aprovados pelo Vitor.
- **Revisão cruzada no Front:** os MRs do Gabriel foram aprovados pelo Carlos ([!40](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/40), [!42](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/42)) e pelo Flávio ([!45](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/45), [!46](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/46), [!47](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/47)).
- **Demonstrações:** `docs/evidencias/` traz os GIFs dos cenários de problema básico e de grafos (quatro por cenário) e prints da tela inicial e da Nova conversa ([#59](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/59)).
- **Decisões registradas:** `RISCOS_E_COMUNICACAO.md` (seção 7) e `CHANGELOG.md`. O projeto não tem ADRs formais.
- **Discussões em MRs e issues:** a exportação de 15/11 não inclui comentários. Para anexar essa evidência, abra os MRs com revisão e registre os links dos comentários mais relevantes neste item.

**Pontos de atenção:** [!32](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/32), [!36](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/36), [!44](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/44) foram aprovados pelo próprio autor e [!43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/43), [!49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/49) foram mesclados sem aprovador. As evidências de colaboração não devem se apoiar nesses cinco MRs.

## 9. Milestone 3: situação e fechamento

| Item | Situação |
| :--- | :--- |
| Issues abertas | [#64](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/64) (fecha com o MR desta entrega), [#21](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/21), [#22](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/22), [#23](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/23), [#24](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/24) |
| Decisão sobre [#21](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/21), [#22](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/22), [#23](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/23), [#24](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/24) | Estas issues parecem ser a versão resumida das issues [#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65) (sessão), [#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55), [#56](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/56), [#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58) (integração do Front), [#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71), [#72](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/72) (validação do prompt) e [#60](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/60), [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62) (CI e testes do Front). Sugestão: comentar a correspondência em cada uma e fechar, ou mover para o M4 o que não foi coberto |
| Horas | `/spend` pendente em todas as issues do M3 |
| Fechar a milestone | 16/11/2026, depois do merge deste MR |

## Apêndice A. Merge requests do Módulo 3

| MR | Título | Autor | Aprovador | Mesclado por | Issue | Estado | Revisão |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [!29](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/29) | feat(m3): configura CORS dinâmico, health check da IA e docs | Flávio | Carlos | Carlos | [#68](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/68) | Mesclado | Revisado por outro |
| [!30](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/30) | Resolve "[M3] Aplicar o prompt v1.1 no DIRETRIZES_PROMPT.md  | Vitor | Carlos | Carlos | [#70](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/70) | Mesclado | Revisado por outro |
| [!31](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/31) | Chore/m3 pipeline backend | Flávio | Vitor | Carlos | [#69](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/69) | Mesclado | Revisado por outro |
| [!32](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/32) | Adiciona ESLint, alvo de teste (vitest), scripts, adiciona j | Carlos | Carlos | Carlos | [#60](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/60) | Mesclado | Autoaprovado |
| [!33](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/33) | feat(chat): implementa isolamento de historico por sessionId | Flávio | Vitor | Carlos | [#65](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/65) | Mesclado | Revisado por outro |
| [!34](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/34) | Resolve "[M3] Reexecutar os 3 casos reais e os testes advers | Vitor | Carlos | Carlos | [#71](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/71) | Mesclado | Revisado por outro |
| [!35](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/35) | Feat/66 robustez entrada | Flávio | Vitor | Carlos | [#66](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/66) | Mesclado | Revisado por outro |
| [!36](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/36) | feat(front): renderiza Markdown e código com cópia, rolagem  | Carlos | Carlos | Carlos | [#61](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/61) | Mesclado | Autoaprovado |
| [!37](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/37) | test(backend): implementa testes automatizados sem dependenc | Flávio | Vitor | Carlos | [#67](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/67) | Mesclado | Revisado por outro |
| [!38](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/38) | Resolve "[M3] Testes de regressão de comportamento do prompt | Vitor | Carlos | Carlos | [#72](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/72) | Mesclado | Revisado por outro |
| [!39](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/39) | Draft: Carlos/s3 testes front | Carlos | — | — | [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62) | Fechado | — |
| [!40](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/40) | aplica correcoes de formatacao do prettier nos arquivos do f | Gabriel | Carlos | Carlos | [#55](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/55) | Mesclado | Revisado por outro |
| [!41](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/41) | Resolve "[M3] Atualizar REQUISITOS e RISCOS e escrever o GUI | Vitor | Carlos | Carlos | [#73](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/73) | Mesclado | Revisado por outro |
| [!42](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/42) | Feat/estados carregamento erros | Gabriel | Carlos | Carlos | [#56](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/56) | Mesclado | Revisado por outro |
| [!43](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/43) | Consertando erros e mandando minhas modificações | Carlos | — | Carlos | [#56](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/56) | Mesclado | Sem aprovador |
| [!44](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/44) | Carlos/s3 corrige prettier | Carlos | Carlos | Carlos | [#62](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/62) | Mesclado | Autoaprovado |
| [!45](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/45) | Feat/57 aviso ia nova conversa | Gabriel | Flávio | Flávio | [#57](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/57) | Mesclado | Revisado por outro |
| [!46](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/46) | persiste sessionId no sessionStorage para isolar sessoes por | Gabriel | Flávio | Flávio | [#58](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/58) | Mesclado | Revisado por outro |
| [!47](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/47) | Validacao ponta a ponta mvp | Gabriel | Flávio | Flávio | [#59](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/work_items/59) | Mesclado | Revisado por outro |
| [!48](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/48) | adiciona alternancia de modo escuro com persistencia | Gabriel | — | — | — | Fechado | — |
| [!49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/49) | Modo escuro | Gabriel | — | Flávio | — | Mesclado | Sem aprovador |

Total: 21 MRs ([!29](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/29) a [!49](https://git.juninho.com.br/cefet-gps-2026/gps-projetos-integradores/flamagavi/-/merge_requests/49)); 19 mesclados e 2 fechados sem merge (`!39`, rascunho da primeira versão dos testes do Front, e `!48`, duplicado do `!49`).