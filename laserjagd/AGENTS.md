# Laserjagd

Mantenha a interface em alemão, inclusive os rótulos acessíveis. Os botões e o canvas ficam em `index.html`. Os textos desenhados e a lógica ficam em `game.js`, um script clássico.

- Mundos e combate → veja `worlds`, `duel()` e `finish()`. Use `enter()` nas mudanças de modo para limpar acertos, disparo e carga. A pausa é independente de `mode`.
- Controles → teclado e ponteiro passam por `press(id)` e `release(id)`. Só a entrada que começou a carga pode disparar. Use `cancelCharge()` ao interromper.

## Conferência

Inicie em **LOS!**. Um toque vale um acerto. Segure Espaço até **LOSLASSEN!** e solte para três acertos. Pause com Esc durante a carga, solte e retome sem disparo. Se alterar a progressão, passe do drone ao chefe e confira o próximo mundo ou a opção de jogar novamente no último.
