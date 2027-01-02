# Missão Ranger

Jogo em alemão e português do Brasil para quem está aprendendo a ler e escrever no primeiro ano. O foco são as palavras. As contas vão até 20. [licoes.js](licoes.js) contém os textos e as perguntas dos dois idiomas. [rangers.js](rangers.js) desenha os heróis, os robôs e o robô gigante. [jogo.js](jogo.js) controla a corrida, os escudos, a voz e os recordes. [estilo.css](estilo.css) organiza as telas.

O desafio foi escolhido pela criança. Não inclua pistas nem pausas para pensar. A voz dita a palavra na primeira fase de **Ler** e nas de palavras de **Escrever**. Nas outras, ela não diz a resposta antes do acerto. Cada erro custa um dos três escudos, e pegar os três raios de um trecho devolve um. Nas perguntas de uma resposta só, um erro só troca as placas de lugar, porque opções novas denunciariam a resposta. Não há limite de tempo.

- **Escrever** → as duas primeiras fases usam só as letras da palavra, e a terceira põe duas a mais. A fase de frases tem `afterAll` e só abre quando as anteriores têm recorde naquele idioma.
- Arte → os heróis são desenhos originais. Não use nomes, símbolos ou uniformes de séries existentes.
- Texto novo → inclua nos dois idiomas em `texts`.
- Palavra nova → em `lookalikes`, junte três palavras parecidas e dê figura só às que não deixam dúvida. Em `sentences`, a primeira opção é a certa, e as palavras da frase só podem ter uma ordem possível, porque ela também serve para montar.
- Voz → as falas são gravações do ElevenLabs em `vozes/`, com nomes dados por `phraseFile()`. `allPhrases()` reúne as falas das lições. Rode `node rangers/vozes/gerar.mjs` para ver o que falta e `node rangers/vozes/gerar.mjs gravar` para gravar. O gerador fixa a voz de cada idioma: Jessica em alemão e Raquel, brasileira, em português. A gravação gasta créditos e lê a chave só de `ELEVENLABS_API_KEY`. Sem som, toda pergunta precisa continuar clara na tela.
- `localStorage` guarda idioma, herói, recordes e respostas erradas em `missao-ranger`. Até três respostas erradas voltam na próxima corrida da mesma fase. Mudar o número de portões invalida os recordes, que guardam o tempo de chegada a cada portão.

## Teste rápido

1. Apague `missao-ranger` do armazenamento local e recarregue. Troque entre **Deutsch** e **Português** e confira os textos e a voz.
2. Em **Ler**, acerte uma placa e confira o laser. Erre outra e confira que um escudo apaga, as placas trocam de lugar e nenhuma pista aparece. Um toque duplo só pode custar um escudo.
3. Pule e pegue os três raios de um trecho. Um escudo deve voltar, sem passar de três.
4. Erre até ficar sem escudos. O painel deve oferecer uma nova tentativa com três escudos, sem gravar recorde.
5. Em **Escrever**, confira o cadeado na fase de frases e termine as três de palavras para abri-la. Monte uma palavra com letra repetida, como **Brille** ou **carro**, e uma frase. Um erro não deve apagar o que já foi montado.
6. Em **Calcular**, confira que cada pedra do muro é a soma das duas de baixo e que os desafios cabem na tela.
7. Termine e repita a mesma fase. O herói apagado deve seguir o ritmo do recorde. Pause com **Ⅱ** ou Esc e confira que o relógio para e a pergunta some.
8. Repita em tela estreita e em celular deitado. As placas devem mostrar as palavras inteiras.
