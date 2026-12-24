# Jogos

Quatro jogos de navegador criados por crianças com a ajuda de agentes de programação. O [catálogo](index.html) reúne os jogos por idade. Cada um tem suas próprias regras, controles e identidade visual.

| Jogo | Como jogar |
| --- | --- |
| [Laserjagd](laserjagd/) · alemão | Aperte **LOS!** e enfrente ninjas em drones e chefes. Saia da mira vermelha para desviar das estrelas. Se três estrelas atingirem o caminhão, use **NOCH MAL!** para repetir o mundo. Mova o caminhão com o ponteiro ou as setas laterais. Clique, toque ou use Espaço para atirar. Segure até **LOSLASSEN!** e solte para o superlaser. Esc pausa. |
| [NinjaTruck](ninjatruck/) · português | Escolha um tema e evite que os inimigos parem o caminhão antes de acabar o tempo. Dirija com as setas, WASD ou o joystick na tela. Use Espaço para o turbo e E ou Shift para sacudir quando disponíveis. P pausa. |
| [Gummibaerchens](gummibaerchens/) · português | Use as pistas visuais e clique ou toque em um ursinho doce para passar de sala. Três escolhas amargas na mesma sala custam uma vida. |
| [Bloca!](blocos/) · português | Em **Modelos**, escolha o carro de polícia. Toque no desenho para ampliar. Escolha na bandeja a peça destacada no desenho, gire se necessário e toque na bancada onde deve ficar o centro dela. Ajuste um pino por vez com as setas diagonais e use **Conferir**. Se errar, siga a pista e tente de novo. Use **‹** para voltar. Na **Caixa livre**, escolha a cor e a peça, gire a peça se quiser e toque nos pinos da base ou de outra peça. Use **Desfazer** para retirar a última peça e **Limpar** para esvaziar a base. Use **Girar vista** para ver outro lado. Trocar de modo mantém as montagens até recarregar a página. |

Nos quatro jogos, use o botão de quatro cantos para entrar e sair da tela cheia. Ele aparece nos navegadores compatíveis. No Laserjagd, o navegador pode usar Esc para sair da tela cheia. Use **Ⅱ** para pausar sem sair.

## Como rodar

Execute este comando com Python 3 na raiz do repositório.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra [o catálogo local](http://127.0.0.1:8000/) e escolha um jogo. Para encerrar, use Ctrl+C no terminal.

O site é estático e dispensa compilação. Use HTTP porque o NinjaTruck carrega módulos JavaScript. NinjaTruck e Gummibaerchens solicitam fontes do Google Fonts.

## Como participar

Leia o [guia de contribuição](CONTRIBUTING.md). Agentes de código começam pelo [AGENTS.md](AGENTS.md).

Licença [Apache 2.0](LICENSE).
