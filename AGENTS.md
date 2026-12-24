# Trabalhar em Jogos

Antes de editar, rode `git fetch origin main`, `git rev-list --left-right --count HEAD...origin/main` e `git status -sb`. O segundo número indica quantos commits da main faltam no HEAD. Se houver divergência ou o fetch falhar, informe a situação. Preserve o trabalho local.

## Escolha o escopo

- Catálogo em português do Brasil → `index.html`, `catalogo.css` e capas PNG na raiz.
- Jogo → leia o guia de cada jogo afetado antes de editar. [Laserjagd](laserjagd/AGENTS.md), [NinjaTruck](ninjatruck/AGENTS.md) ou [Gummibaerchens](gummibaerchens/AGENTS.md).
- Jogo novo → siga [Como adicionar um jogo](CONTRIBUTING.md#como-adicionar-um-jogo).

Cada pasta funciona sozinha. Use caminhos relativos, inclusive em imports e CSS, para que o site funcione em subdiretórios. Preserve `.nojekyll`. Evite criar dependências entre jogos ou exigir compilação.

Preserve as escolhas das crianças sobre regras, idioma e arte. Não inclua novos dados pessoais, rastreamento ou recursos remotos sem autorização. Ao mudar uma regra ou controle, confira as instruções na tela, o README e o guia local.

## Verifique a mudança

- Site ou jogo → [rode o catálogo](README.md#como-rodar) e entre pelo cartão. Confira o console e os recursos locais. Execute os cenários relevantes do guia local. Se mexer no catálogo, teste também sob um prefixo como `/jogos/`, abra todos os cartões e confira as capas em tela larga e estreita.
- Documentação → confira links, comandos e nomes citados contra os arquivos atuais.
- Revise o diff e os arquivos novos. Relate o que testou e as lacunas. Antes de um commit, rode `/simplify`. Não publique em nome de outra pessoa sem aprovação do texto exato.
