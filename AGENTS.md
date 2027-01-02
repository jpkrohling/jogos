# Trabalhar em Jogos

Antes de editar, rode `git fetch origin main`, `git rev-list --left-right --count HEAD...origin/main` e `git status -sb`. O segundo número indica quantos commits da main faltam no HEAD. Se houver divergência ou o fetch falhar, informe a situação. Preserve o trabalho local.

## Escolha o escopo

- Catálogo em português do Brasil → `index.html`, `catalogo.css` e capas PNG na raiz.
- Jogo → leia o guia de cada jogo afetado antes de editar. [Laserjagd](laserjagd/AGENTS.md), [NinjaTruck](ninjatruck/AGENTS.md), [Corrida de Drones](drones/AGENTS.md), [Turbo Laser](turbolaser/AGENTS.md), [LeseRallye](leserallye/AGENTS.md), [Corrida das Princesas](princesas/AGENTS.md), [Missão Ranger](rangers/AGENTS.md), [World Explorer](explorer/AGENTS.md), [Rainha dos Morcegos](morcegos/AGENTS.md), [Gummibaerchens](gummibaerchens/AGENTS.md) ou [Bloca!](blocos/AGENTS.md).
- Jogo novo → siga [Como adicionar um jogo](CONTRIBUTING.md#como-adicionar-um-jogo).

Cada pasta funciona sozinha. Use caminhos relativos, inclusive em imports e CSS, para que o site funcione em subdiretórios. Preserve `.nojekyll`. Evite criar dependências entre jogos ou exigir compilação.

Preserve as escolhas das crianças sobre regras, idioma e arte. Não inclua novos dados pessoais, rastreamento ou recursos remotos sem autorização. Ao mudar uma regra ou controle, confira as instruções na tela, o README e o guia local.

## Verifique a mudança

- Site ou jogo → [rode o catálogo](README.md#como-rodar) e entre pelo cartão. Confira o console e os recursos locais. Execute os cenários relevantes do guia local. Se mexer no catálogo, teste também sob um prefixo como `/jogos/`, abra todos os cartões e confira as capas em tela larga e estreita.
- Documentação → confira links, comandos e nomes citados contra os arquivos atuais.

## Revisões antes do commit

Revise o diff e os arquivos novos com as skills aplicáveis. Se alguma estiver indisponível, faça a verificação descrita e indique que a revisão foi manual.

- `context-engineer` — ao alterar instruções para agentes, confira se a raiz aponta para o guia certo e se cada regra aparece só no escopo em que é necessária.
- `adversarial-review` — peça uma revisão independente, somente leitura, sem antecipar suas conclusões. Tente refutar as afirmações alteradas comparando documentação, textos na tela e comportamento do jogo. Aponte contradições com arquivo e linha.
- `code-simplicity-reviewer` — procure duplicações, abstrações e dependências dispensáveis. Confira se a mudança pode ser menor sem perder o comportamento pedido.

Rode `/simplify` antes de cada commit. Relate o que testou e as lacunas.

## Publicação

Neste projeto, após testar e revisar, faça o commit das alterações da tarefa e envie diretamente para `origin/main` sem pedir nova confirmação. Confira a publicação no GitHub Pages. Para mensagens e outras publicações em nome do usuário, peça aprovação do texto exato.
