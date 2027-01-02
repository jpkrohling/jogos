# Corrida das Princesas

Jogo em alemão e português do Brasil para quem ainda não lê. Toda instrução precisa funcionar por voz ou figura. [licoes.js](licoes.js) contém os textos, as perguntas e as palavras dos dois idiomas. [princesas.js](princesas.js) desenha as princesas, as joias e o castelo. [jogo.js](jogo.js) controla a corrida, a voz e os recordes. [estilo.css](estilo.css) organiza as telas.

O relógio conta para cima. Não há derrota nem limite de tempo. Acertar de primeira acelera o trecho seguinte e acende a estrela do portão. Errar fecha as portas por `thinkSeconds`, com o relógio correndo, enquanto a voz manda pensar e aparece uma pista. Depois as portas voltam com outro sorteio. Assim, chutar ou eliminar opções rende menos que pensar. Não ponha bronca nem perda do que já foi ganho.

- Texto novo → inclua nos dois idiomas em `texts`.
- Palavra nova → use só letras de A a Z, com o número de letras da fase, e um emoji que a criança ligue à palavra falada.
- Voz → as falas são gravações do ElevenLabs em `vozes/`, com nomes dados por `phraseFile()`. Toda fala nova entra em `allPhrases()`. Depois rode `node princesas/vozes/gerar.mjs` para ver o que falta e `node princesas/vozes/gerar.mjs gravar` para gravar. O gerador fixa a voz de cada idioma: Jessica em alemão e Raquel, brasileira, em português. A gravação gasta créditos e lê a chave só de `ELEVENLABS_API_KEY`. Se uma gravação falhar ou o som estiver desligado, `showPrompt()` mostra a resposta em joias ou letras.
- `localStorage` guarda idioma, princesa, recordes e respostas erradas em `corrida-das-princesas`. Até três respostas erradas voltam na próxima corrida da mesma fase. Mudar o número de portões invalida os recordes, que guardam o tempo de chegada a cada portão.

## Teste rápido

1. Apague `corrida-das-princesas` do armazenamento local e recarregue. Troque entre **Deutsch** e **Português** e confira os textos e a voz.
2. Em **Números**, pule com toque e com Espaço para pegar as três joias. Erre uma porta e confira a pista, a barra de espera, as portas sorteadas de novo e, depois do portão, a estrela apagada. Toques durante a espera não devem contar. Pause durante a espera e confira que ela também para. O trecho seguinte deve ser mais lento que depois de um acerto de primeira.
3. Em **Letras**, confira a figura e o nome da letra. Desligue o som e confira que a letra aparece ao lado da figura.
4. Em **Palavras**, monte uma palavra com letra repetida, como **Ball** ou **carro**. Qualquer uma das letras iguais deve servir.
5. Termine e repita a mesma fase. A princesa apagada deve percorrer a trilha no ritmo do recorde. Pause com **Ⅱ** ou Esc e confira que o relógio para e a pergunta some. **Ⅱ** também continua a corrida.
6. Repita em tela estreita e em celular deitado. A princesa não pode cobrir os números e as letras das portas.
