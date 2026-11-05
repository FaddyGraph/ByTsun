# Changelog — ByTsun

Histórico de mudanças relevantes do Módulo 2. Cada entrada registra a mudança, o motivo, o impacto e o responsável. O vínculo com cada mudança pode ser consultado nas Issues e Merge Requests do GitLab.

| Mudança | Motivo | Impacto | Responsável |
| :--- | :--- | :--- | :--- |
| Variável `GEMINI_API_KEY` criada no GitLab como mascarada e protegida | Permitir o pipeline sem expor a chave | Chave disponível só em branches protegidas e oculta nos logs | Carlos |
| Remoção do `CommandLineRunner` da classe principal e valor padrão `${GEMINI_API_KEY:}` | O `contextLoads` chamava a API real e quebrava sem chave | Testes passam a rodar sem chamar o Gemini | Carlos |
| Criação do `.gitlab-ci.yml` com os jobs `compilar` e `testar` | Automatizar compilação e testes | Falhas aparecem antes do merge | Carlos |
| Instalação do JDK 21 em pasta do runner (shell executor com Java 17) | Compilação falhava com `release version 21 not supported` | Pipeline usa Java 21 sem alterar o servidor | Carlos |
| `GeminiService` com histórico, janela de 5 turnos, retries e remoção da mensagem pendente em falha | Manter contexto e tolerar falhas da API | Conversa contínua e menos erros para o usuário | Flávio |
| Exceções específicas, `GlobalExceptionHandler` e timeouts no cliente Gemini | Respostas de erro claras e padronizadas | Erros 400, 401/403, 429 e 503 tratados | Flávio |
| Criação de `docs/API_ROUTES.md` | Orientar a integração do Frontend | Contrato da API documentado | Flávio |
| Criação de `SYSTEM_PROMPT.md`, `CASOS_DE_TESTE_PROMPT.md` e documentos de persona e dicas progressivas | Transformar a ideologia pedagógica em prompt e validação | Define o comportamento da ByTsun | Vitor |
| Atualização de `RISCOS_E_COMUNICACAO.md` e `REQUISITOS.md` | Refletir o estado do M2 | Riscos com dono, gatilho e contingência; requisitos com controle de mudanças | Carlos |
| Atualização do `README.md` com stack, execução local, protótipo e CI/CD | Ambiente reproduzível (M2) | Qualquer integrante consegue rodar o projeto | Carlos |
| Chave da API encontrada em texto aberto no `application.yaml`; chave revogada e arquivo restaurado para `${GEMINI_API_KEY:}` | Violação do RNF02 | Chave antiga inutilizada; riscos RT05 e requisito RNF02 revisados | Carlos |
| Correção de `docs/API_ROUTES.md` (`DELETE /api/chat/historico` → `DELETE /api/chat`) | Documento divergia do código | Frontend passa a ter o contrato correto | Carlos |
| README: remoção de seção duplicada e correção do trecho do Frontend (Angular, ainda sem integração) | README citava `tsunbot.html` e uma stack repetida | Informação fiel ao estado real | Carlos |
| Riscos e requisitos atualizados com o resultado da auditoria final (RC02 ocorreu; RP05 confirmado; RF08 e RNF06 pendentes) | Refletir o estado real na entrega | Pendências assumidas e documentadas | Carlos |
| Criação de `docs/AUDITORIA_M2.md` | Registrar a auditoria final e a rastreabilidade | Evidência para a rubrica de GitLab | Carlos |
| Aplicação da v1.1 no `DIRETRIZES_PROMPT.md` e alinhamento de documentação (Issue #70 / MR) | Resolver pendência crítica do M2 (risco RP05) de divergência de documentos | Prompt centralizado com regras de níveis, pseudocódigo, burla e incerteza ativas | Vitor |
| Subida do prompt para v1.2 e execução de testes adversariais (Issue #71) | Falha no teste de escopo (IA respondeu dúvida de português "dacueba") | Cláusula adicionada no DIRETRIZES_PROMPT.md para cortar assuntos fora de programação | Vitor |
| Criação das labels, do board, da milestone "Módulo 3", do template de MR e proteção da `master` | Organizar o Módulo 3 e garantir revisão em todo código | Todo código passa por MR, revisão e pipeline verde | Carlos |
| Configuração do ESLint e do alvo de testes (Vitest) no Angular e criação dos jobs `lint-front`, `test-front` e `build-front` | O pipeline só cobria o Backend | Erros de lint, build e teste do Front aparecem antes do merge | Carlos |
| Renderização de Markdown e blocos de código (com botão copiar), rolagem automática e ajustes de responsividade no chat | Respostas com código e listas apareciam como texto cru e o layout quebrava no celular | Respostas legíveis em desktop e celular, sem risco de HTML injetado | Carlos |