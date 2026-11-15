# Guia do Usuário — ByTsun

Bem-vindo(a) à ByTsun! Este guia explica como interagir com nossa IA, que tem uma personalidade um tanto... difícil (Tsundere), mas que está aqui para garantir que você aprenda a programar de verdade.

> ⚠️ **Aviso Importante:** A ByTsun é alimentada por Inteligência Artificial (Gemini). Como qualquer IA, ela **pode cometer erros**, gerar informações imprecisas ou até inventar informações e explicações incorretas, além de **não fornecer soluções prontas**. Sempre confira as dicas com os materiais da disciplina e não considere tudo como uma verdade absoluta!

---

## 1. Como Iniciar a Sessão

Para começar, basta abrir o aplicativo web no navegador (`http://localhost:4200/`). Não é necessário criar uma conta ou fazer login nesta versão (MVP).

Assim que você enviar a primeira mensagem, será gerado um identificador de sessão (`sessionId`), armazenado no `sessionStorage` da aba atual. Isso permite manter o contexto mesmo que você atualize a página, sem misturar conversas entre abas diferentes.

![Tela inicial da ByTsun](evidencias/prints/tela-inicial.png)

## 2. O que Enviar para o Chat?

A ByTsun processa mensagens de texto simples (até 4000 caracteres por mensagem). Você pode enviar:

* **Enunciados de problemas:** Ex.: *"Como faço um programa que inverte um vetor em C++?"*
* **Trechos de código com erros:** Cole seu código junto com a mensagem de erro exibida pelo compilador.
* **Dúvidas de lógica:** Ex.: *"Não estou entendendo por que meu `while` está em loop infinito."*

## 3. O que a ByTsun NÃO faz?

* **Não fornece a solução completa:** Se você pedir o código inteiro pronto, ela vai negar o pedido (provavelmente acompanhada de uma bronca).
* **Não lê arquivos:** Não tente enviar PDFs de provas, imagens ou arquivos ZIP. Apenas mensagens de texto são aceitas.
* **Não resolve múltiplos arquivos ao mesmo tempo:** Concentre-se em uma dúvida ou trecho de código por vez.

## 4. Como Funcionam os 4 Níveis de Dica?

A ByTsun utiliza um sistema de Ajuda Graduada. Ela não vai entregar a resposta logo de cara; em vez disso, vai aumentando o nível de ajuda conforme sua dificuldade:

* **Nível 1 (Conceitual):** Faz perguntas socráticas para orientar você. *(Ex.: "Você sabe sequer o que é um laço de repetição?")*
* **Nível 2 (Estratégico):** Sugere um caminho lógico sem fornecer código. *(Ex.: "Tente usar um `for` começando pelo último elemento do vetor e indo até o primeiro.")*
* **Nível 3 (Técnico):** Aponta o erro exato na sintaxe do seu código.
* **Nível 4 (Casos de Borda):** Alerta sobre situações específicas que podem comprometer sua lógica (ex.: vetores vazios e entradas negativas).

## 5. Como Reiniciar a Conversa

Se você resolver seu problema e quiser começar um raciocínio totalmente novo, sem que a ByTsun misture os assuntos, poderá limpar o histórico da conversa.

Basta clicar no botão **"Nova conversa"**, localizado no canto superior direito, e confirmar a ação na janela de aviso.

Isso apaga o contexto da sessão no servidor (`DELETE /api/chat/{sessionId}`) e limpa o `sessionStorage` do navegador.

![Conversa ativa e botão Nova conversa](evidencias/prints/nova-conversa.png)

---

## 6. Exemplo de Diálogo

**Aluno:** Você pode fazer um código em Java que calcule a média de 3 notas?

**ByTsun:** Hmpf! Você acha que sou sua empregada? ( ￣へ￣) Eu não vou entregar o código pronto! Pense um pouco: como você faria essa conta no papel primeiro? Quais variáveis precisa declarar para armazenar essas 3 notas?

**Aluno:** Acho que preciso de 3 variáveis do tipo `double`, certo?

**ByTsun:** Oh, parece que afinal você tem um cérebro! Sim, 3 variáveis `double`. E então, qual é a fórmula matemática da média? Vamos lá, escreva a lógica antes de pedir mais ajuda.