# Estrutura Analítica do Projeto — ByTsun

## 1.0 ByTsun

### 1.1 Interface com o Usuário

#### 1.1.1 Estrutura da aplicação Web
Definição e implementação da estrutura inicial da interface Web.

#### 1.1.2 Entrada de problemas
Implementação da interface para envio de enunciados e problemas de programação.

#### 1.1.3 Entrada de código
Implementação da interface para envio de trechos de código pelo estudante.

#### 1.1.4 Exibição das respostas
Implementação da apresentação das perguntas e dicas fornecidas pela IA.

#### 1.1.5 Histórico da conversa
Implementação da visualização das interações anteriores.

#### 1.1.6 Experiência de usuário
Organização da interface para proporcionar uma utilização simples e adequada ao contexto educacional.

---

### 1.2 Core Lógico e Prompt

#### 1.2.1 Definição da personalidade Tsundere
Definição das características e comportamento da personalidade utilizada pela IA.

#### 1.2.2 Estratégia pedagógica
Definição das regras para utilização de perguntas e dicas progressivas.

#### 1.2.3 Restrição de respostas diretas
Implementação das regras que impedem a IA de fornecer código pronto ou solução completa.

#### 1.2.4 Processamento do problema
Definição da forma como os enunciados e códigos enviados pelo estudante serão interpretados.

#### 1.2.5 Validação pedagógica das respostas
Verificação de que as respostas geradas estão de acordo com a proposta educacional do projeto.

---

### 1.3 Integração com a Inteligência Artificial

#### 1.3.1 Cliente de comunicação
Implementação da comunicação entre o Backend e a API de Inteligência Artificial.

#### 1.3.2 Configuração do Gemini
Configuração da integração com o provedor Gemini.

#### 1.3.3 Proteção das credenciais
Implementação do armazenamento das chaves de API por meio de variáveis de ambiente.

#### 1.3.4 Tratamento de erros
Implementação do tratamento de falhas nas requisições à API.

#### 1.3.5 Controle de requisições
Implementação de mecanismos para lidar com limites e excesso de requisições.

---

### 1.4 Gestão do Contexto e Histórico

#### 1.4.1 Registro das mensagens
Implementação do armazenamento das mensagens enviadas pelo estudante e pela IA.

#### 1.4.2 Recuperação do contexto
Implementação da recuperação das mensagens anteriores necessárias para manter o contexto.

#### 1.4.3 Integração do histórico com a IA
Envio do contexto relevante para a IA durante as novas interações.

---

### 1.5 Backend e Regras de Negócio

#### 1.5.1 Estrutura do Backend
Configuração inicial do projeto utilizando Java e Spring.

#### 1.5.2 API da aplicação
Implementação dos endpoints necessários para comunicação entre Frontend e Backend.

#### 1.5.3 Regras de negócio
Implementação das regras responsáveis pelo funcionamento da ByTsun.

#### 1.5.4 Integração Frontend-Backend
Implementação da comunicação entre a aplicação Web e a API do Backend.

---

### 1.6 Testes e Qualidade

#### 1.6.1 Testes do Backend
Criação de testes para verificar as funcionalidades do Backend.

#### 1.6.2 Testes do Frontend
Criação de testes para verificar os principais componentes da interface.

#### 1.6.3 Testes de integração
Verificação da comunicação entre Frontend, Backend e serviço de Inteligência Artificial.

#### 1.6.4 Testes pedagógicos
Verificação de que a IA realiza perguntas e fornece dicas sem entregar diretamente a solução.

#### 1.6.5 Testes de desempenho
Avaliação do tempo de resposta e do comportamento do sistema em condições de utilização previstas.

---

### 1.7 Infraestrutura e DevOps

#### 1.7.1 Controle de versão
Organização do código e dos documentos utilizando Git e GitLab.

#### 1.7.2 Ambiente de desenvolvimento
Configuração dos ambientes necessários para execução do projeto.

#### 1.7.3 Integração contínua
Configuração de processos automatizados para validação do projeto.

#### 1.7.4 Configuração de execução
Definição das configurações necessárias para executar a aplicação.

---

### 1.8 Documentação e Gestão do Projeto

#### 1.8.1 Documentação do produto
Documentação da proposta, funcionamento e características da ByTsun.

#### 1.8.2 Documentação dos requisitos
Registro dos requisitos funcionais e não funcionais do sistema.

#### 1.8.3 Planejamento do projeto
Elaboração e manutenção do Termo de Abertura e da EAP.

#### 1.8.4 Gerenciamento das atividades
Organização das Issues, Milestones, Labels, branches e Merge Requests.

---

## Regra dos 100%

A EAP foi estruturada seguindo a Regra dos 100%, na qual os elementos de cada nível representam a totalidade do trabalho necessário para produzir o escopo definido no nível superior.

O conjunto de pacotes de trabalho apresentados contempla o desenvolvimento da ByTsun, incluindo interface, lógica, integração com IA, histórico, Backend, testes, infraestrutura e documentação.

Os itens de nível inferior representam unidades de trabalho que podem ser planejadas, atribuídas, acompanhadas e posteriormente integradas ao produto final.

graph TD
    A[1.0 ByTsun] --> B[1.1 Interface]
    A --> C[1.2 Core & Prompt]
    A --> D[1.3 Integração IA]
    A --> E[1.4 Contexto & Histórico]
    A --> F[1.5 Backend & Regras]
    A --> G[1.6 Testes & Qualidade]
    A --> H[1.7 DevOps & Infra]
    A --> I[1.8 Documentação & Gestão]