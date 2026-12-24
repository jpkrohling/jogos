# Contribuir com Jogos

Comece pela experiência de quem joga. Descreva o que a criança quer fazer, o que acontece hoje e como saber se a mudança funcionou. Para um erro, inclua o jogo, o navegador, o dispositivo e os passos para reproduzir. Remova dados pessoais de relatos e capturas de tela.

## Trabalhar com um agente

1. Indique o jogo ou o catálogo e peça ao agente para seguir o [AGENTS.md](AGENTS.md) e o guia da pasta afetada.
2. Mantenha a mudança focada. Evite reformular outros jogos ao corrigir um controle.
3. [Abra o catálogo local](README.md#como-rodar) e reproduza a situação antes e depois. Para mudanças visuais ou de controle, confira também uma tela pequena com toque.
4. Faça as [revisões antes do commit](AGENTS.md#revisões-antes-do-commit).
5. Na proposta de mudança, resuma o efeito para quem joga, os cenários testados e o que ficou sem testar. Para alterações visuais, inclua uma captura quando ela ajudar na revisão.

## Mensagens de commit

Todos os commits devem seguir o padrão Conventional Commits. Escreva a primeira linha no formato `tipo: descrição` ou `tipo(escopo): descrição`. O escopo é opcional e pode indicar o jogo ou a área afetada.

- `feat(ninjatruck): adiciona uma pista de gelo`
- `fix(laserjagd): cancela a carga do laser ao pausar`
- `docs: documenta as skills de revisão antes do commit`

## Como adicionar um jogo

1. Crie uma pasta com nome curto, em minúsculas e sem espaços. Inclua um `index.html` que funcione por HTTP e mantenha os recursos do jogo dentro da pasta.
2. Escreva um `AGENTS.md` local com idioma, arquivos de entrada, regras fáceis de quebrar e um roteiro curto de teste com resultados esperados.
3. Na raiz, adicione uma capa PNG de 720 × 444 pixels com o nome da pasta. Em `index.html`, siga o padrão dos cartões da faixa de idade escolhida. Para uma pasta `exemplo`, use `href="exemplo/"` e `src="exemplo.png"`.
4. Confira a grade em `catalogo.css`. Acima de 780 px, cada faixa de idade tem duas colunas de cartões. Teste os cartões nos dois lados desse limite e abra o novo jogo também pela URL direta.
5. Inclua os controles no [README](README.md) e um link para o guia local no [AGENTS.md da raiz](AGENTS.md).

Use código, imagens e sons que possam ser distribuídos com o projeto. Registre a origem e os créditos exigidos para materiais de terceiros. O projeto usa a [licença Apache 2.0](LICENSE).
