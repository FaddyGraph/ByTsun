# Termo de Abertura do Projeto — ByTsun

## 1. Identificação do Projeto

**Nome do Projeto:** ByTsun

**Tipo de Projeto:** Assistente educacional de programação baseado em Inteligência Artificial.

**Área:** Educação e Tecnologia.

**Tecnologia principal:** Java + Spring.

**Interface:** Aplicação Web.

**Provedor de Inteligência Artificial:** Gemini.

---

## 2. Justificativa

O aprendizado de programação exige que o estudante desenvolva capacidade de raciocínio lógico, interpretação de problemas e compreensão dos conceitos utilizados no código. O uso de ferramentas de Inteligência Artificial pode facilitar esse processo, porém existe o risco de o estudante simplesmente receber uma solução pronta e deixar de desenvolver seu próprio raciocínio.

A ByTsun surge como uma proposta de assistente educacional que utiliza uma abordagem socrática para auxiliar o estudante. Em vez de fornecer diretamente a resposta, o sistema conduz o aluno por meio de perguntas e dicas progressivas. A proposta também está relacionada à visão de plataformas educacionais como o WokDex, nas quais o objetivo é apoiar o desenvolvimento do conhecimento e da capacidade de resolução de problemas.

Dessa forma, a Inteligência Artificial é utilizada como uma ferramenta de orientação e não como substituta do processo de aprendizagem.

---

## 3. Ideologia e Proposta de Valor

A ByTsun tem como princípio incentivar o estudante a construir seu próprio conhecimento.

O sistema deve auxiliar o aluno desde conceitos básicos de lógica de programação até problemas mais complexos, sempre evitando entregar diretamente a solução completa.

A proposta de valor consiste em:

- Estimular o raciocínio lógico;
- Incentivar a resolução independente de problemas;
- Utilizar perguntas para conduzir o estudante;
- Fornecer dicas de maneira progressiva;
- Identificar possíveis erros no código;
- Manter o contexto das interações;
- Tornar o processo de aprendizagem mais interativo.

A personalidade Tsundere é utilizada como elemento de interação, mantendo uma postura exigente e sarcástica sem deixar de cumprir o objetivo pedagógico.

---

## 4. Objetivo Geral

Desenvolver, até o final do semestre letivo, uma aplicação Web capaz de auxiliar estudantes na resolução de problemas de programação por meio de uma Inteligência Artificial com abordagem socrática e personalidade Tsundere, sem fornecer diretamente códigos ou soluções completas.

---

## 5. Objetivos SMART

### 5.1 Desenvolvimento da Aplicação

Desenvolver e disponibilizar 100% do MVP da aplicação Web (Frontend + Backend) integrada com a API até a data limite da entrega final.

### 5.2 Assistência Pedagógica

Implementar um comportamento de IA capaz de analisar problemas e códigos enviados pelos estudantes e responder utilizando perguntas e dicas progressivas, evitando soluções completas.

### 5.3 Integração com Inteligência Artificial

Integrar o Backend desenvolvido em Java e Spring com a API do Gemini, utilizando variáveis de ambiente para proteção das credenciais.

### 5.4 Histórico

Implementar o armazenamento e recuperação do histórico das interações para permitir que a IA mantenha o contexto da conversa.

### 5.5 Desempenho

Buscar um tempo de resposta inferior a 5 segundos em condições normais de utilização.

### 5.6 Qualidade

Alcançar uma cobertura de testes unitários/integrados mínima para os fluxos principais da API no Backend e aprovar 100% das revisões via Merge Requests.

---

## 6. Escopo do Projeto

### 6.1 Dentro do Escopo

O projeto contempla:

- Aplicação Web;
- Interface para interação com o estudante;
- Envio de enunciados;
- Envio de trechos de código;
- Backend desenvolvido com Java e Spring;
- Integração com o Gemini;
- Processamento dos problemas enviados;
- Geração de perguntas e dicas progressivas;
- Personalidade Tsundere;
- Restrição de respostas diretas;
- Histórico das conversas;
- Proteção das chaves de API;
- Testes do sistema;
- Documentação do projeto;
- Organização e acompanhamento por meio do GitLab.

### 6.2 Fora do Escopo

Não fazem parte do escopo inicial:

- Desenvolvimento de um modelo próprio de Inteligência Artificial;
- Treinamento de um LLM próprio;
- Criação de um juiz online completo;
- Correção automática completa de exercícios;
- Suporte obrigatório a uma grande quantidade de linguagens exóticas;
- Substituição completa de plataformas educacionais;
- Criação de uma plataforma educacional completa;
- Funcionalidades não relacionadas ao objetivo principal do projeto;
- Entrega direta de soluções completas aos estudantes.

---

## 7. Critérios de Sucesso

O projeto será considerado bem-sucedido quando:

- A aplicação Web estiver funcional;
- O Frontend estiver integrado ao Backend;
- O Backend conseguir se comunicar com o Gemini;
- O estudante puder enviar problemas e códigos;
- A IA conseguir responder utilizando perguntas e dicas progressivas;
- A IA não entregue diretamente a solução completa;
- O histórico das conversas seja mantido;
- As chaves de API não estejam expostas no código-fonte;
- Os principais componentes do sistema tenham testes;
- A documentação do projeto esteja disponível no repositório;
- O projeto esteja organizado e versionado no GitLab.

---

## 8. Requisitos de Qualidade

O sistema deve:

- Possuir código organizado e documentado quando necessário;
- Utilizar controle de versão;
- Evitar exposição de credenciais;
- Possuir tratamento de erros;
- Manter uma interface adequada para estudantes;
- Apresentar respostas dentro de um tempo adequado;
- Preservar o contexto das conversas;
- Evitar respostas que violem a proposta pedagógica.

---

## 9. Riscos Iniciais

| Risco | Impacto | Estratégia |
|---|---|---|
| A IA fornecer uma solução pronta | Alto | Criar regras e validações específicas no prompt e no sistema |
| Instabilidade da API do Gemini | Alto | Implementar tratamento de erros e respostas alternativas |
| Exposição da chave da API | Alto | Utilizar variáveis de ambiente |
| Tempo de resposta elevado | Médio | Monitorar desempenho e otimizar as requisições |
| Perda de contexto da conversa | Médio | Implementar gerenciamento adequado do histórico |
| Aumento excessivo do escopo | Alto | Priorizar os requisitos definidos para o projeto |
| Conflitos entre branches | Médio | Utilizar Merge Requests e revisão das alterações |
| Problemas na integração Frontend/Backend | Médio | Realizar testes de integração durante o desenvolvimento |

---