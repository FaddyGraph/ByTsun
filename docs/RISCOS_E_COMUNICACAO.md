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

**Revisão:** os riscos abertos são revisados a cada sprint, e os mitigados na auditoria final do módulo.

## 2. Riscos técnicos

| ID | Risco | Dono | Probabilidade | Impacto | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RT01 | Limite de requisições ou indisponibilidade da API do Gemini | Flávio | 2 | 3 | 6 | Resposta HTTP 429, 503 ou outro erro da API | Até 4 tentativas com espera crescente; exceções específicas (autenticação, timeout, API) e resposta de erro JSON padronizada. Testes do service com mock ainda não existem (só `contextLoads`) | Aguardar o limite liberar, trocar de modelo ou de chave | 19/10/2026 (auditoria M2); próxima: início do M3 | Em mitigação |
| RT02 | Alucinação do modelo (explicação técnica errada ou referências inventadas) | Vitor | 2 | 3 | 6 | Resposta incorreta identificada em teste ou uso | O prompt orienta a admitir incerteza e a não citar fontes que não possa garantir; casos de teste revisam as respostas; o usuário é avisado de que a IA pode errar | Registrar o caso em `CASOS_DE_TESTE_PROMPT.md`, ajustar o prompt e retestar | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RT03 | Tempo de resposta acima de 5 segundos (RNF01) | Flávio | 3 | 2 | 6 | Medição acima de 5 s ou erro com retries | Timeouts de 5 s (conexão) e 25 s (leitura) no cliente HTTP. Com retries, o pior caso ultrapassa 5 s | Exibir indicador de carregamento na interface e registrar a limitação | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RT04 | Histórico único em memória: uma lista compartilhada por todos os usuários e perdida ao reiniciar | Flávio | 3 | 3 | 9 | Dois usuários conversando ao mesmo tempo | Já implementados: remoção da mensagem pendente em falha e janela das últimas 5 trocas. Pendente: histórico por sessão. A validar: conversa com mais de 5 trocas | Documentar a limitação (um aluno por vez na demonstração) e usar `DELETE /api/chat` para reiniciar | 19/10/2026 (auditoria M2); próxima: início do M3 | Em mitigação |
| RT05 | Exposição da chave da API | Carlos | 1 | 3 | 3 | Chave encontrada no repositório ou em log de pipeline (ocorreu no `application.yaml`) | Variável mascarada e protegida no GitLab; `.env` no `.gitignore`; conferir o `application.yaml` em todo MR | Chave revogada e arquivo restaurado para `${GEMINI_API_KEY:}`; gerar nova chave sempre que houver vazamento | 19/10/2026 (auditoria M2) | Ocorreu e mitigado |
| RT06 | Incompatibilidade de ambiente no pipeline (runner com Java 17, projeto com Java 21) | Carlos | 1 | 2 | 2 | Falha de compilação com a mensagem `release version 21 not supported` | O pipeline instala o JDK 21 em pasta própria do runner e reaproveita nos jobs seguintes | Reduzir `java.version` do `pom.xml` para 17, que o runner já possui | 19/10/2026 (auditoria M2) | Ocorreu e mitigado |

## 3. Riscos de escopo e cronograma

| ID | Risco | Dono | P | I | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RC01 | Concentração de tarefas no caminho crítico (regras do prompt, System Prompt, testes e ajustes ficam com poucas pessoas) | Carlos | 2 | 3 | 6 | Tasks do prompt paradas ou em atraso perto do prazo | Acompanhar o Board com frequência; apoio entre os integrantes e revisão cruzada; dividir os testes de prompt | Redistribuir tarefas e registrar o ajuste no GitLab | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RC02 | Integração Frontend/Backend atrasada (a interface ainda não chama a API) | Gabriel | 2 | 3 | 6 | Interface sem consumir `POST /api/chat` perto do prazo (**ocorreu**: na auditoria de 19/10 o Angular tem só o layout, sem botão de envio nem chamada HTTP) | Backend documenta as rotas em `API_ROUTES.md`; integração priorizada no M3 | Protótipo demonstrado pela API (curl/PowerShell), limitação registrada no README | 19/10/2026 (auditoria M2); próxima: início do M3 | Ocorreu (em contingência) |
| RC03 | Aumento do escopo (scope creep) | Vitor | 2 | 2 | 4 | Pedido de funcionalidade fora de `PROJECT_CHARTER.md` | Priorizar os requisitos aprovados; mudanças passam por `REQUISITOS.md` e pelo `CHANGELOG.md` | Adiar a funcionalidade para um módulo posterior | 19/10/2026 (auditoria M2); próxima: início do M3 | Em mitigação |
| RC04 | Conflitos de branch e integração sem revisão | Carlos | 2 | 2 | 4 | MR integrado sem revisão ou conflito na `master` | Todo MR é revisado por outro integrante; pipeline verde antes do merge | Reverter o merge e refazer pela branch | 19/10/2026 (auditoria M2); próxima: início do M3 | Em mitigação |
| RC05 | Rastreabilidade insuficiente (mudanças sem issue ou MR, `CHANGELOG.md` desatualizado) | Carlos | 2 | 2 | 4 | MR sem `Closes #...` ou mudança sem entrada no changelog | Vincular MRs às issues; Scrum Master confere na auditoria final | Registrar a evidência retroativamente nas issues | 19/10/2026 (auditoria M2); próxima: início do M3 | Em mitigação |

## 4. Riscos pedagógicos

| ID | Risco | Dono | P | I | Nível | Gatilho | Mitigação | Contingência | Revisão | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| RP01 | A IA entrega a solução pronta quando pressionada ou diante de prompt injection ("ignore as instruções anteriores") | Vitor | 2 | 3 | 6 | Resposta com código completo em teste adversarial ou uso | Regras explícitas no System Prompt; testes adversariais (pedido de solução pronta e prompt injection) em `CASOS_DE_TESTE_PROMPT.md`. O prompt reduz o risco, mas não garante | Registrar o caso, reforçar a regra no prompt e retestar | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RP02 | Ajuda sem gradação: o bot bloqueia qualquer código ou, ao contrário, passa da dica direto para a resposta | Vitor | 2 | 2 | 4 | Aluno iniciante sem avançar após várias tentativas, ou resposta pulando níveis | Definir os níveis de dica e a política de quando pseudocódigo ou trecho pequeno é permitido; testar com os três problemas | Ajustar o prompt conforme o resultado dos testes | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RP03 | O sarcasmo da persona Tsundere soa ofensivo ou desmotivador | Vitor | 1 | 2 | 2 | Resposta com ofensa pessoal ou tom que desencoraja o aluno | Limitar o sarcasmo a provocações leves sem ataque pessoal; revisar o tom nos casos de teste | Suavizar a persona no prompt | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RP04 | Aluno sem noção do limite da ferramenta (acreditar que a IA nunca erra) | Gabriel | 2 | 2 | 4 | Aluno usando a resposta sem conferir | Aviso de que a IA pode errar **ainda não implementado** (depende da integração do Frontend); o README já informa; o bot reconhece quando não tem certeza | Reforçar o aviso e orientar a conferir com o professor | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |
| RP05 | Divergência entre o prompt documentado (`SYSTEM_PROMPT.md`) e o prompt em execução (`DIRETRIZES_PROMPT.md`), invalidando os testes | Vitor | 3 | 2 | 6 | Teste que não reproduz o comportamento real do bot (**confirmado na auditoria**: o backend carrega `DIRETRIZES_PROMPT.md`, mas os 3 casos foram escritos a partir de `SYSTEM_PROMPT.md`) | Alinhar os dois arquivos e rodar os casos de teste com o prompt que o Backend carrega, registrando a versão | Refazer os testes e registrar a versão testada | 19/10/2026 (auditoria M2); próxima: início do M3 | Aberto |

## 5. Ações quando houver alucinação ou ajuda inadequada

1. Anotar o enunciado, a entrada, a resposta obtida, a versão do prompt, o modelo e a data.
2. Registrar o caso em `CASOS_DE_TESTE_PROMPT.md` com o comportamento esperado e o observado.
3. Ajustar o System Prompt e anotar a mudança em `CHANGELOG.md`.
4. Retestar o mesmo caso e registrar o resultado.
5. Se o risco continuar, atualizar o estado nesta matriz.

## 6. Limites comunicados ao usuário

| Medida | Responsável | Estado |
| :--- | :--- | :--- |
| Aviso na interface de que a IA pode errar e de que a ByTsun não entrega solução pronta | Gabriel | Não entregue no M2 (migrado para o M3) |
| O bot informa quando não tem certeza em vez de inventar | Vitor | Em teste |
| Mensagem clara quando a API do Gemini está indisponível | Flávio | Implementado |

## 7. Alinhamentos e decisões

| Assunto | Decisão | Responsável |
| :--- | :--- | :--- |
| Java 21 no pipeline | Manter o Java 21 e instalar o JDK em pasta do runner, em vez de rebaixar o `pom.xml` | Carlos |
| Chave da API exposta no `application.yaml` | Chave revogada, arquivo corrigido e conferência do `application.yaml` incluída na revisão de MRs | Carlos |