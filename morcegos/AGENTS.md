# Rainha dos Morcegos

Interface em português do Brasil. Abra [index.html](index.html) por HTTP. [rainha.js](rainha.js) contém o guarda-roupa com os preços e desenha a rainha, os morcegos e as moedas. [cenarios.js](cenarios.js) desenha a noite, a caverna e o salão. [jogo.js](jogo.js) controla as fases, a loja e o som. [estilo.css](estilo.css) organiza as telas.

A ordem é arrumar a rainha, pegar 15 morcegos, pegar moedas e gastá-las na loja, que é o mesmo salão da fase 1. Não há derrota. A teia só prende a rainha por um segundo.

- Enfeite novo → inclua o item em `wardrobe` e seu desenho. As miniaturas da loja usam a própria rainha, recortada por `foco`. Cada parte do corpo tem pelo menos três itens de preço 0.
- Tocar em um item à venda só experimenta. A compra acontece em `buyItem()`. A rainha voa com `save.look`, sem o item experimentado.
- `localStorage` guarda moedas, compras e aparência em `rainha-dos-morcegos`. Mudar o id de um item faz a criança perder a compra.

## Teste rápido

1. Apague `rainha-dos-morcegos` do armazenamento local e recarregue. Em **Coroa**, toque em **Tiara** e depois em **Rubis**. Confira **Faltam 35 moedas** com o botão desativado. Aperte **Pronta!** e confira que a rainha voa com a tiara.
2. Pegue os 15 morcegos com o ponteiro e com as setas. Pause com **Ⅱ** ou P e continue. No toque, a rainha deve ficar acima do dedo.
3. Na fase 3, encoste em uma teia e confira **Grudou na teia!**. Os morcegos também pegam moedas. A fase acaba em cerca de 45 segundos.
4. Na loja, compre um enfeite e confira o desconto. Recarregue a página. As moedas e o enfeite devem continuar.
5. Repita o salão em tela estreita e em celular deitado. Os seis itens e o botão de voar devem ficar acessíveis.
