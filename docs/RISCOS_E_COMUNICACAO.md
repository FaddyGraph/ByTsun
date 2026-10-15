# Riscos e Comunicação — ByTsun (Módulo 2)

Este documento atualiza a matriz de riscos do Termo de Abertura (seção 9 de `PROJECT_CHARTER.md`) com o que foi aprendido no Módulo 2. As mitigações reduzem os riscos, mas não garantem que eles deixem de ocorrer.

## 1. Escala utilizada

| Nível | Valor | Probabilidade | Impacto |
| :--- | :---: | :--- | :--- |
| Baixa | 1 | Improvável no período | Pouco efeito no resultado |
| Média | 2 | Pode ocorrer | Prejudica uma entrega ou a qualidade |
| Alta | 3 | Provável ou já ocorrendo | Compromete o objetivo do projeto |

**Nível do risco = Probabilidade × Impacto.** De 1 a 2: baixo. De 3 a 4: médio. De 6 a 9: alto.

**Estados:** Aberto, Em mitigação, Mitigado, Ocorreu e mitigado.

## 2. Riscos técnicos

| ID | Risco | Dono | P | I | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RT01 | Limite de requisições ou indisponibilidade da API do Gemini | Flávio | 2 | 3 | 6 | Resposta HTTP 429, 503 ou outro erro da API | O Backend captura erros HTTP e devolve mensagem amigável ao usuário; testes do service com mock, sem chamar a API real | Aguardar o limite liberar, trocar de modelo ou de chave | 19/10/2026 | Em mitigação |
| RT02 | Alucinação do modelo (explicação técnica errada ou referências inventadas) | Vitor | 2 | 3 | 6 | Resposta incorreta identificada em teste ou uso | O prompt orienta a admitir incerteza e a não citar fontes que não possa garantir; casos de teste revisam as respostas; o usuário é avisado de que a IA pode errar | Registrar o caso em `CASOS_DE_TESTE_PROMPT.md`, ajustar o prompt e retestar | 19/10/2026 | Aberto |
| RT03 | Tempo de resposta acima de 5 segundos (RNF01) | Flávio | 2 | 2 | 4 | Medição acima de 5 s em condições normais | Medir o tempo nos testes; configurar timeout no cliente HTTP; manter o prompt enxuto | Exibir indicador de carregamento na interface e registrar a limitação | 19/10/2026 | Aberto |
| RT04 | Histórico único em memória: uma única lista é compartilhada por todos os usuários, é perdida ao reiniciar e guarda a mensagem do usuário mesmo se a API falhar | Flávio | 3 | 3 | 9 | Dois usuários conversando ao mesmo tempo, ou erro da API no meio da conversa | Separar o histórico por sessão ou conversa; remover do histórico a mensagem pendente quando a API falha | Documentar a limitação (uso por um aluno por vez na demonstração) e usar o `DELETE /api/chat` para reiniciar | 16/10/2026 | Aberto |
| RT05 | Exposição da chave da API | Carlos | 1 | 3 | 3 | Chave encontrada no repositório ou em log de pipeline | Variável `GEMINI_API_KEY` mascarada e protegida no GitLab; `.env` no `.gitignore`; logs dos pipelines verificados | Revogar a chave no Google AI Studio e gerar outra | 19/10/2026 | Mitigado |
| RT06 | Incompatibilidade de ambiente no pipeline (runner com Java 17, projeto com Java 21) | Carlos | 1 | 2 | 2 | Falha de compilação com a mensagem `release version 21 not supported` | O pipeline instala o JDK 21 em pasta própria do runner e reaproveita nos jobs seguintes | Reduzir `java.version` do `pom.xml` para 17, que o runner já possui | 19/10/2026 | Ocorreu e mitigado (09/10/2026) |

## 3. Riscos de escopo e cronograma

| ID | Risco | Dono | P | I | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RC01 | Concentração de tarefas no caminho crítico (regras do prompt, System Prompt, testes e ajustes ficam com poucas pessoas) | Carlos | 2 | 3 | 6 | Tasks do prompt paradas ou em atraso perto do prazo | Acompanhar o Board com frequência; apoio entre os integrantes e revisão cruzada; dividir os testes de prompt | Redistribuir tarefas e registrar o ajuste no GitLab | 16/10/2026 | Aberto |
| RC02 | Integração Frontend/Backend atrasada (a interface ainda não chama a API) | Gabriel | 2 | 3 | 6 | Interface sem consumir `POST /api/chat` perto do prazo | Backend documenta as rotas; testar a integração assim que o endpoint estiver estável | Demonstrar o protótipo pela API (curl ou Postman) e registrar a limitação | 16/10/2026 | Aberto |
| RC03 | Aumento do escopo (scope creep) | Vitor | 2 | 2 | 4 | Pedido de funcionalidade fora de `PROJECT_CHARTER.md` | Priorizar os requisitos aprovados; mudanças passam por `REQUISITOS.md` e pelo `CHANGELOG.md` | Adiar a funcionalidade para um módulo posterior | 19/10/2026 | Em mitigação |
| RC04 | Conflitos de branch e integração sem revisão | Carlos | 2 | 2 | 4 | MR integrado sem revisão ou conflito na `master` | Todo MR é revisado por outro integrante; pipeline verde antes do merge | Reverter o merge e refazer pela branch | 19/10/2026 | Em mitigação |
| RC05 | Rastreabilidade insuficiente (mudanças sem issue ou MR, `CHANGELOG.md` desatualizado) | Carlos | 2 | 2 | 4 | MR sem `Closes #...` ou mudança sem entrada no changelog | Vincular MRs às issues; Scrum Master confere na auditoria final | Registrar a evidência retroativamente nas issues | 19/10/2026 | Em mitigação |

## 4. Riscos pedagógicos

| ID | Risco | Dono | P | I | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RP01 | A IA entrega a solução pronta quando pressionada ou diante de prompt injection ("ignore as instruções anteriores") | Vitor | 2 | 3 | 6 | Resposta com código completo em teste adversarial ou uso | Regras explícitas no System Prompt; testes adversariais (pedido de solução pronta e prompt injection) em `CASOS_DE_TESTE_PROMPT.md`. O prompt reduz o risco, mas não garante | Registrar o caso, reforçar a regra no prompt e retestar | 19/10/2026 | Aberto |
| RP02 | Ajuda sem gradação: o bot bloqueia qualquer código ou, ao contrário, passa da dica direto para a resposta | Vitor | 2 | 2 | 4 | Aluno iniciante sem avançar após várias tentativas, ou resposta pulando níveis | Definir os níveis de dica e a política de quando pseudocódigo ou trecho pequeno é permitido; testar com os três problemas | Ajustar o prompt conforme o resultado dos testes | 19/10/2026 | Aberto |
| RP03 | O sarcasmo da persona Tsundere soa ofensivo ou desmotivador | Vitor | 1 | 2 | 2 | Resposta com ofensa pessoal ou tom que desencoraja o aluno | Limitar o sarcasmo a provocações leves sem ataque pessoal; revisar o tom nos casos de teste | Suavizar a persona no prompt | 19/10/2026 | Aberto |
| RP04 | Aluno sem noção do limite da ferramenta (acreditar que a IA nunca erra) | Gabriel | 2 | 2 | 4 | Aluno usando a resposta sem conferir | Exibir na interface um aviso de que a IA pode errar; o bot reconhece quando não tem certeza | Reforçar o aviso e orientar a conferir com o professor | 19/10/2026 | Aberto |

## 5. Ações quando houver alucinação ou ajuda inadequada

1. Anotar o enunciado, a entrada, a resposta obtida, a versão do prompt, o modelo e a data.
2. Registrar o caso em `CASOS_DE_TESTE_PROMPT.md` com o comportamento esperado e o observado.
3. Ajustar o System Prompt e anotar a mudança em `CHANGELOG.md`.
4. Retestar o mesmo caso e registrar o resultado.
5. Se o risco continuar, atualizar o estado nesta matriz.

## 6. Limites comunicados ao usuário

| Medida | Responsável | Estado |
| :--- | :--- | :--- |
| Aviso na interface de que a IA pode errar e de que a ByTsun não entrega solução pronta | Gabriel | Planejado |
| O bot informa quando não tem certeza em vez de inventar | Vitor | Em teste |
| Mensagem clara quando a API do Gemini está indisponível | Flávio | Implementado |

## 7. Alinhamentos e decisões

| Data | Assunto | Decisão | Responsável | Vínculo |
| :--- | :--- | :--- | :--- | :--- |
| 19/10/2026 | Java 21 no pipeline | Manter o Java 21 e instalar o JDK em pasta do runner, em vez de rebaixar o `pom.xml` | Carlos | #issue |
| | | | | |