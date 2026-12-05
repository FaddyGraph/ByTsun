
# Retrospectiva do Projeto — ByTsun

**Elaborado em:** 05/12/2026 · **Responsável:** Carlos (Scrum Master) · **Participantes:** Carlos, Vitor, Gabriel e Flávio

## 1. Resumo do projeto

| Indicador | Resultado |
| :--- | :--- |
| Entrega | ByTsun: tutora de programação com persona Tsundere e abordagem socrática (Spring Boot + Gemini no Back, Angular no Front) |
| Issues criadas | 70 (Módulo 1 a Módulo 4) |
| Issues fechadas em 05/12 | 70 (100%). |
| Estimativa total | 284h, distribuídas entre os quatro integrantes |
| Pipeline | Back e Front com `lint`, `test` e `build` no GitLab CI |
| Frontend | Chat integrado à API, sessão por `sessionId`, aviso "a IA pode errar", Nova conversa, Markdown, LaTeX/KaTeX, blocos de código com cópia e modo escuro |
| Backend | API REST com histórico por sessão, validação de entrada, retries, tratamento padronizado de erros e testes sem chamar a API real |

## 2. O que funcionou muito bem

- **Divisão clara de papéis.** O Scrum Master coordenou a equipe e criou praticamente todas as issues (69 das 70), o PO cuidou da maior parte da documentação e, na reta final, dos slides, e os dois desenvolvedores conduziram a construção do código.
- **Escolha do tema.** A equipe concordou desde o início em um bot Tsundere porque era divertido e interessante de construir. Isso manteve a motivação mesmo com a carga de outras disciplinas.
- **Backend sólido.** O Flávio entregou a base técnica do produto: integração com o Gemini, histórico isolado por sessão, robustez de entrada, retries e testes sem depender da chave. Foi a maior carga estimada do projeto (81h) e ficou no caminho crítico sem travar o Front.
- **Frontend completo apesar do pouco tempo.** O Gabriel entregou a interface inteira (integração, estados de erro, `sessionId`, Nova conversa) e ainda foi além do plano: modo escuro, refinamento das respostas e ASCII art, e a renderização de fórmulas com KaTeX.
- **Adaptação à realidade do Front.** O Gabriel trabalhava fora, então a equipe reduziu as tarefas dele e o Carlos assumiu parte do apoio (lint, testes e renderização de Markdown). A redução evitou que o projeto virasse um fardo para ele e não deixou o Front parado.
- **Documentação viva.** PO e SM mantiveram `REQUISITOS.md`, `RISCOS_E_COMUNICACAO.md`, `CHANGELOG.md` e `GUIA_USUARIO.md` atualizados, o que facilitou a Sprint Review e o Relatório Final.
- **Revisão cruzada.** No M3, 14 dos 19 MRs mesclados foram aprovados por alguém que não era o autor.
- **CI que pegou erros reais.** O pipeline barrou falhas de Prettier e de tamanho de SCSS antes do merge.
- **Resposta rápida a incidentes.** A chave da API exposta no M2 foi revogada e o arquivo corrigido no mesmo ciclo. O conflito entre Java 17 do runner e Java 21 do projeto foi resolvido instalando o JDK em pasta própria.

## 3. O que deu errado ou gerou atrito

- **Prazos.** Das 68 issues fechadas, 21 (31%) foram fechadas até a data prevista. Os atrasos foram pequenos na maioria dos casos (média de 1 a 2 dias para Carlos, Flávio e Vitor), mas o Front concentrou os maiores (média de 5 dias). Provas e trabalhos de outras disciplinas pesaram, principalmente no M2 e no M3.
- **Fechamento em bloco.** 11 issues foram fechadas no mesmo dia, 15/11, no fim do M3. O Board não refletia o andamento real e a regra "mover o card quando o status mudar" não foi seguida (risco RC07).
- **Horas não registradas.** Só 2 das 70 issues têm `/spend` (#14 e #15, ambas do M1, 4,5h no total). Por isso não foi possível medir o desvio real entre estimado e realizado nos módulos 2, 3 e 4 (risco RC06). Foi o maior ponto fraco de gestão do projeto.
- **Integração do Front atrasada.** A conexão do chat com a API só foi fechada em 15/11, com prazo original em 30/10 (risco RC02). Isso empurrou UX, `sessionId` e testes do Front para os últimos dias.
- **Congelamento não respeitado.** O congelamento de funcionalidades combinado para 12/11 foi quebrado por MRs do Front entre 14 e 15/11, incluindo o modo escuro, que entrou sem issue prévia (RC03).
- **Rigor nos MRs.** Três MRs foram aprovados pelo próprio autor, dois foram mesclados sem aprovador e só 4 dos 21 MRs do M3 traziam `Closes #N` (RC04 e RC05).
- **Prompt documentado × prompt em execução.** A documentação do prompt e o arquivo que o backend carrega divergiram durante boa parte do projeto (RP05). Isso fez alguns documentos afirmarem como validado o que o código não sustentava, e os testes de prompt corriam o risco de não refletir o bot real.
- **Issues sobrepostas.** As issues #21 a #28, criadas cedo, se sobrepuseram às issues detalhadas dos planos do M3 e do M4. Isso gerou retrabalho de organização e dados duplicados nas métricas.
- **Incidentes técnicos.** Chave da API em texto aberto no `application.yaml` (M2), build do Front falhando por tamanho de SCSS, specs do Front reescritos por dependência da ordem dos merges e limites da API Gemini durante os testes.

## 4. Métricas de esforço e prazo

| Integrante | Papel | Issues | Fechadas | Estimado | Realizado (`/spend`) | Fechadas até o prazo | Atraso médio |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Carlos | Scrum Master | 19 | 18 | 63h | não registrado | 7 de 18 | 1,4 dia |
| Flávio | Dev Backend | 17 | 17 | 81h | 4,5h (2 issues) | 4 de 17 | 1,8 dia |
| Gabriel | Dev Frontend | 16 | 15 | 65h | não registrado | 3 de 15 | 5,1 dias |
| Vitor | Product Owner | 18 | 18 | 75h | não registrado | 7 de 18 | 1,3 dia |
| **Total** | | **70** | **68** | **284h** | **4,5h** | **21 de 68** | **2,3 dias** |

| Módulo | Estimado | Fechadas até o prazo |
| :--- | :---: | :---: |
| Módulo 1 | 17h | 1 de 11 |
| Módulo 2 | 108h | 5 de 25 |
| Módulo 3 | 115h | 10 de 24 |
| Módulo 4 | 43h | 4 de 7 |

**Leitura dos números**
- A pontualidade melhorou ao longo do semestre: de 1 em 11 issues no M1 para 10 em 24 no M3 e 4 em 7 no M4.
- Como as horas realizadas não foram registradas, a comparação por tempo ficou limitada. O que se mede com segurança é o atraso em dias, e mesmo ele depende de quando o card foi movido.
- Parte do atraso do Front foi esperada: o plano do M3 já previa pouca disponibilidade (cerca de 3,5h por semana) e redistribuiu horas para o Carlos.
- O total de 284h inclui issues de teste (#1 a #4, 4h) e a sobreposição entre as issues #25 a #28 e as do plano do M4. O balanço detalhado está em `docs/RELATORIO_FINAL_GESTAO.md`.

## 5. O que faríamos diferente se começássemos hoje

| O que mudaríamos | Por quê | Como |
| :--- | :--- | :--- |
| Registrar `/spend` ao fechar cada issue | Sem horas reais, a estimativa nunca é calibrada | Incluir o `/spend` no checklist do MR e conferir na daily |
| Integrar Front e Back na primeira sprint | A integração tardia concentrou o retrabalho no fim | Contrato da API definido logo e uma conversa ponta a ponta antes de qualquer refinamento |
| Manter uma única fonte do prompt | A divergência entre documento e arquivo em execução gerou risco de validação falsa | O backend carregar o próprio arquivo da pasta de documentação, ou um teste que compare os dois |
| Criar issues detalhadas desde o início | Issues genéricas se sobrepuseram às detalhadas | Planejar por sprint com estimativa e responsável, sem issue "guarda-chuva" |
| Bloquear a aprovação do próprio MR e exigir `Closes #N` | Rastreabilidade e revisão ficaram abaixo do combinado | Template de MR obrigatório e regra de aprovação do projeto |
| Mover o card quando o status mudar | O Board não mostrou o andamento real | Revisar o Board em cada daily |
| Estimar com folga para o Front e para semanas de prova | Provas e outros trabalhos atrasaram as entregas | Calendário de provas no planejamento de cada sprint |
| Não aceitar funcionalidade fora do plano depois do congelamento | O modo escuro entrou sem issue e depois da data | Todo extra vira issue e passa pelo PO antes de começar |

## 6. Autoavaliação de maturidade da equipe

Escala de 1 (inicial) a 5 (maduro).

| Eixo | Nota | Justificativa |
| :--- | :---: | :--- |
| Colaboração | 4 | Revisão cruzada, apoio entre papéis (SM no Front, PO no Back) e comunicação ágil no chat |
| Respeito a prazos | 3 | Atrasos pequenos, mas frequentes, e fechamento em bloco no fim de ciclos. Melhorou do M1 para o M4 |
| Autonomia | 4 | Cada integrante conduziu a própria frente sem depender de cobrança constante |
| Qualidade técnica | 4 | Pipeline com lint, testes e build nos dois lados e produto funcional de ponta a ponta |
| Disciplina de processo (`/spend`, Board, `Closes #N`) | 2 | Foi o ponto mais fraco: poucas horas registradas e rastreabilidade irregular |

**Evolução ao longo do semestre.** No M1 a equipe ainda aprendia a usar o GitLab e as issues eram genéricas. No M2 surgiram o pipeline e a primeira integração com a IA, e o incidente da chave deu uma lição prática sobre segredos. No M3 a gestão ficou mais formal (Board, WIP, MR com revisão, Sprint Review), e no M4 o time estabilizou o produto e fechou a documentação. A equipe saiu mais autônoma e mais cuidadosa com revisão, mas ainda precisa amadurecer o registro contínuo de esforço.

## 7. Contribuição de cada integrante

- **Carlos (Scrum Master):** organização do projeto, criação e acompanhamento das issues, Board, milestones e proteção da branch principal, CI/CD (variáveis, pipeline do Back e do Front), apoio ao Front (lint, testes e renderização de Markdown), Sprint Review, CHANGELOG e fechamento do M4.
- **Vitor (Product Owner):** requisitos, riscos, `GUIA_USUARIO.md`, definição do System Prompt, personalidade Tsundere, níveis de dica, casos de teste do prompt, aceite do MVP, Relatório Final e slides do pitch.
- **Gabriel (Dev Frontend):** interface Angular completa, integração com a API, estados de erro e carregamento, `sessionId`, Nova conversa, evidências em GIF e prints, modo escuro e refinamento das respostas, mesmo com pouco tempo por trabalhar fora.
- **Flávio (Dev Backend):** integração com o Gemini, histórico por sessão, robustez de entrada, retries, CORS, `API_ROUTES.md` e `ARQUITETURA.md`, pipeline e testes do Back, e o teste final de ponta a ponta antes da release.

## 8. Aprendizados que levamos para projetos futuros

1. Estimar é um hábito que só melhora se o tempo real for registrado.
2. Integrar cedo reduz o retrabalho no fim.
3. Documentação só vale se descrever o que realmente roda no sistema.
4. Segredos nunca entram no código, mesmo em protótipo.
5. Em um produto com IA, o prompt é parte do código: precisa de versão, revisão e teste.
6. Um bom clima de equipe sustenta o projeto nas semanas de prova e de acúmulo de trabalhos.