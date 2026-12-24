# NinjaTruck

Interface em português do Brasil. `js/main.js` inicia o jogo como módulo ES. Mantenha a extensão `.js` nos imports relativos.

- Partida → `js/game.js` coordena estados, relógio e vidas. `startLevel()` lê `js/level.js`. As fases começam em 1. Confira as habilidades, os botões de toque e a mensagem de desbloqueio da próxima fase em conjunto.
- Movimento e colisões → siga a entrada de `js/input.js` até `js/truck.js` e as transições em `js/enemy.js`.
- Visual → `js/renderer.js` desenha no canvas. `js/ui.js` cria menus no DOM com `css/style.css`. A escolha de tema inicializa o áudio.

## Conferência

Escolha um tema, mova com WASD e pause com P. O relógio deve parar e voltar ao retomar. Para mudanças de controles ou fases, confira também o joystick e os botões em tela sensível ao toque. A fase 1 começa sem habilidades, a 2 libera turbo e a 3 libera sacudir.
