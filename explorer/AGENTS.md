# World Explorer

Jogo em inglês para quem está no primeiro ano e ainda aprende o idioma. Tudo o que a criança vê e ouve fica em inglês. [licoes.js](licoes.js) contém os países, os objetos, as falas e as perguntas. [desenhos.js](desenhos.js) desenha as bandeiras, o mapa, os exploradores, o globo e o baú. [jogo.js](jogo.js) controla a viagem, a voz e o passaporte. [estilo.css](estilo.css) organiza as telas.

O jogo ensina antes de perguntar. O mapa mostra as bandeiras antes de **Find the flag**, e a capital é dita e repetida antes de aparecer no baú. Um erro custa só a estrela da pergunta, que apaga quando ela é resolvida. O globo diz o nome do que foi tocado, as opções trocam de lugar, menos no mapa, e, depois de dois erros, a resposta brilha. Não há relógio nem derrota.

- Arte → os personagens são desenhos originais. Não use nomes nem figuras de séries existentes.
- País novo → preencha `countries`, `trips`, `flags` e `pinOffsets`. Cada viagem tem três países, um por cadeado do baú. Evite bandeiras parecidas entre si e países com mais de uma capital. Cada `need` e cada `sight` pertence a um só país, para que nenhuma opção se repita.
- Mapa → os contornos são simplificados, em longitude e latitude. `views` define o recorte de cada viagem.
- Voz → as falas são gravações do ElevenLabs em `vozes/`, com nomes dados por `phraseFile()`. Toda fala nova entra em `allPhrases()`. Depois rode `node explorer/vozes/gerar.mjs` para ver o que falta e grave com a mesma voz, a Jessica (`cgSgspJ2msm6clMCkdW9`). A gravação gasta créditos e lê a chave só de `ELEVENLABS_API_KEY`. Com o som desligado ou se uma gravação falhar, os nomes aparecem nas figuras e nas bandeiras. No mapa, o nome do continente aparece só depois do toque, no balão do globo. A frase seguinte sempre tenta a voz de novo.
- `say()` e `wait()` esperam uma fala ou um tempo, um de cada vez. `hush()` abandona a espera, e o passo interrompido não continua. É assim que a casinha encerra a viagem.
- `localStorage` guarda o explorador, os carimbos e o melhor número de estrelas em `world-explorer`.

## Teste rápido

1. Apague `world-explorer` do armazenamento local e recarregue. O **Big Challenge** deve estar trancado e o passaporte vazio.
2. Comece **Europe**. Toque em um continente errado e confira que o globo diz o nome dele. Depois do segundo erro, a Europa deve piscar.
3. Erre um objeto, uma bandeira e uma figura das moitas. O nome do que foi tocado aparece, as opções trocam de lugar e, depois do acerto, a estrela fica apagada. Um toque duplo só pode contar uma vez.
4. No baú, confira que as três capitais são lidas uma a uma e que cada acerto abre um cadeado. No fim, o passaporte deve ter os três países. Toque em um carimbo para ouvir o país e a capital.
5. Toque no globo logo depois de **Let's go!**. A viagem deve seguir. Saia pela casinha durante uma fala e durante uma caminhada. Nada da viagem pode aparecer depois sobre o menu.
6. Desligue o som e confira que os nomes aparecem nas figuras e nas bandeiras e que a viagem continua.
7. Complete as cinco viagens e confira o **Big Challenge**, com bandeiras, países, capitais e continentes.
8. Repita em tela estreita e em celular deitado. Os cartões não podem cobrir a pergunta.
