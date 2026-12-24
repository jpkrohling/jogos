# Gummibaerchens

Edite `index.html` na própria pasta. Ele reúne CSS, SVG, áudio e lógica. A interface é em português do Brasil.

- Aparência e dificuldade → `setupLevel()` usa `LEVEL_THEMES` para sortear quatro doces e quatro amargos. Confira as pistas de `createGummyBearSVG()` antes de revelar o resultado. Ao alterar as salas, confira também `TOTAL_LEVELS` e os indicadores de progresso.
- Escolha → `pickBear()` usa `canClick` durante a animação e `revealed` para bloquear uma segunda escolha do mesmo ursinho. `renderBears()` recria os elementos, então guarde o estado em `bears`.

## Conferência

Em **Jogar!**, clique rápido em dois ursinhos. Só uma escolha deve contar. Um doce permite avançar. Três erros na mesma sala custam uma vida. Com vidas restantes, repita a primeira sala ou volte uma sala nas demais. Se alterar o fim da partida, confira vitória, derrota e reinício com vidas e tentativas restauradas.
