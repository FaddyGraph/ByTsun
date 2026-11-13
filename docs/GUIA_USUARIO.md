# Guia do Utilizador — ByTsun

Bem-vindo(a) à ByTsun! Este guia explica como interagir com a nossa IA, que tem uma personalidade um bocado... difícil (Tsundere), mas que está aqui para garantir que aprendes a programar de verdade.

> ⚠️ **Aviso Importante:** A ByTsun é alimentada por Inteligência Artificial (Gemini). Como qualquer IA, ela **pode cometer erros**, gerar informações imprecisas ou alucinar lógicas. Valida sempre as dicas com os materiais da disciplina e não tomes tudo como uma verdade absoluta!

---

## 1. Como Iniciar a Sessão
Para começar, basta abrir a aplicação web no navegador. Não é necessário criar conta ou fazer login nesta versão (MVP). Assim que a interface carregar, a tua sessão é criada automaticamente e a ByTsun estará pronta para te avaliar.

*(coloco dps o print da interface inicial)*

## 2. O que Enviar para o Chat?
A ByTsun processa texto simples. Podes enviar:
* **Enunciados de problemas:** Ex: *"Como faço um programa que inverte um vetor em C++?"*
* **Trechos de código com erro:** Cola o teu código juntamente com a mensagem de erro que o compilador cuspiu.
* **Dúvidas de lógica:** Ex: *"Não estou a perceber porque é que o meu `while` está em loop infinito."*

## 3. O que a ByTsun NÃO faz?
* **Não dá a solução completa:** Se pedires o código todo pronto, ela vai negar o pedido (provavelmente com um raspanete).
* **Não lê ficheiros:** Não tentes enviar PDFs de provas, imagens ou ficheiros ZIP. Apenas texto.
* **Não resolve múltiplos ficheiros ao mesmo tempo:** Foca-te numa dúvida ou trecho de código de cada vez.

## 4. Como funcionam os 4 Níveis de Dica?
A ByTsun utiliza um sistema de Ajuda Graduada. Ela não te vai dar a resposta logo de caras; em vez disso, vai subindo o nível de ajuda conforme a tua dificuldade:

* **Nível 1 (Conceitual):** Faz perguntas socráticas para te guiar. *(Ex: "Sabes sequer o que é um laço de repetição?")*
* **Nível 2 (Estratégico):** Sugere um caminho lógico sem dar código. *(Ex: "Tenta usar um `for` a começar no último elemento do vetor e a ir até ao primeiro.")*
* **Nível 3 (Técnico):** Aponta o erro exato na sintaxe do teu código.
* **Nível 4 (Casos de Borda):** Alerta para situações específicas que podem quebrar a tua lógica (ex: vetores vazios, inputs negativos).

## 5. Como Reiniciar a Conversa
Se resolveres o teu problema e quiseres começar um raciocínio totalmente novo sem que a ByTsun confunda os assuntos, podes limpar o histórico. Basta clicares no botão de limpar/reiniciar na interface. Isto apaga o contexto da sessão (`DELETE /api/chat`).

*(coloco dps o print da interface com o botão de limpar)*

---

## 6. Exemplo de Diálogo

**Aluno:** Podes fazer-me um código em Java que calcule a média de 3 notas?
**ByTsun:** Hmpf! Achas que sou tua empregada? ( ￣へ￣) Eu não te vou dar o código pronto! Pensa um pouco: como farias essa conta no papel primeiro? Que variáveis precisas de declarar para guardar essas 3 notas?
**Aluno:** Acho que preciso de 3 variáveis do tipo double, certo?
**ByTsun:** Oh, parece que afinal tens um cérebro! Sim, 3 variáveis `double`. E depois, qual é a fórmula matemática da média? Escreve lá a lógica antes de pedires mais ajuda.