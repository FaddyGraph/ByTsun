Requisitos do Sistema:
Requisitos Funcionais
RF01 - Envio de Problema: O sistema deve permitir que o estudante envie o enunciado de um problema de programação e trechos de código com erros.

RF02 - Dicas Progressivas: A inteligência artificial (com personalidade Tsundere/sarcástica) deve responder ao aluno fazendo perguntas instigantes e dicas incrementais.

RF03 - Bloqueio de Resposta Direta: O sistema não deve, sob nenhuma hipótese, entregar o código pronto ou a solução completa diretamente ao estudante.

RF04 - Histórico de Interação: O sistema deve manter o histórico da conversa para que a IA acompanhe o raciocínio progressivo do aluno ao longo do exercício.

Requisitos Não Funcionais
RNF01 - Tempo de Resposta: O sistema deve retornar a resposta ou dica da inteligência artificial em um tempo inferior a 5 segundos para garantir a fluidez da interação.

RNF02 - Proteção de Chaves de API: As credenciais e chaves de acesso à API do Gemini devem ser mantidas estritamente em variáveis de ambiente protegidas, nunca expostas no código-fonte.

RNF03 - Disponibilidade: A aplicação deve manter alta disponibilidade durante os horários de aula e laboratório para acesso simultâneo dos alunos.

Consolidação do Produto
Nome: Professor Agente

Linguagem: Java

Interface: Aplicação Web

Backend: Spring + Java

Inteligência Artificial: Gemini

O que o Professor Agente pode fazer: Enviar enunciados, analisar trechos de código com erros e fornecer dicas incrementais e perguntas instigantes.

O que o Professor Agente não pode fazer: Entregar o código pronto ou a solução completa de forma direta ao estudante.

Comportamento/persona Tsundere: Exigente e sarcástica, mas focada em fazer o aluno raciocinar.

Escopo inicial do sistema: Módulo 1 com envio de problemas, restrição de resposta direta e histórico de conversas.

Registro das decisões no projeto: Consolidado e documentado via repositório.
