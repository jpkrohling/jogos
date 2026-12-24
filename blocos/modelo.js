export const colors = {
  Vermelho: '#ff4747', Laranja: '#ff9336', Amarelo: '#ffda36', Verde: '#40cd77',
  Azul: '#2476ee', Celeste: '#77dfff', Branco: '#ffffff', Preto: '#34425b'
}

const { Vermelho, Azul, Branco, Preto, Celeste, Amarelo } = colors
export const car = [
  ['Eixo de trás', 2, 4, 0, 2, 4, Preto, { axle: true }],
  ['Eixo da frente', 8, 4, 0, 2, 4, Preto, { axle: true }],
  ['Base azul', 2, 5, 1, 8, 2, Azul, { police: true }],
  ['Porta-malas', 2, 5, 2, 2, 2, Branco],
  ['Cabine branca', 4, 5, 2, 4, 2, Branco],
  ['Capô', 8, 5, 2, 1, 2, Branco],
  ['Primeiro farol', 9, 5, 2, 1, 1, Amarelo],
  ['Segundo farol', 9, 6, 2, 1, 1, Amarelo],
  ['Janelas', 4, 5, 3, 4, 2, Celeste],
  ['Teto', 4, 5, 4, 4, 2, Branco],
  ['Luz vermelha', 6, 5, 5, 1, 1, Vermelho],
  ['Luz azul', 6, 6, 5, 1, 1, Azul]
].map(([name, x, y, z, w, d, color, extra]) => ({ name, x, y, z, w, d, color, ...extra }))
