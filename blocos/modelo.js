export const colors = {
  Vermelho: '#ff4747', Amarelo: '#ffda36', Cinza: '#8897ae',
  Azul: '#2476ee', Celeste: '#77dfff', Branco: '#ffffff', Preto: '#34425b'
}

const { Vermelho, Azul, Branco, Preto, Celeste, Amarelo, Cinza } = colors
const car = [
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
]

const house = [
  ['Parede dos fundos', 3, 4, 0, 6, 2, Amarelo],
  ['Canto esquerdo', 3, 6, 0, 2, 2, Amarelo],
  ['Base da porta', 5, 6, 0, 2, 2, Azul],
  ['Canto direito', 7, 6, 0, 2, 2, Amarelo],
  ['Parede dos fundos', 3, 4, 1, 6, 2, Amarelo],
  ['Janela esquerda', 3, 6, 1, 2, 2, Celeste, { window: true }],
  ['Topo da porta', 5, 6, 1, 2, 2, Azul],
  ['Janela direita', 7, 6, 1, 2, 2, Celeste, { window: true }],
  ['Acima dos fundos', 3, 4, 2, 6, 2, Amarelo],
  ['Acima das janelas', 3, 6, 2, 6, 2, Amarelo],
  ['Beiral do telhado', 2, 3, 3, 8, 6, Vermelho],
  ['Segunda camada', 3, 3, 4, 6, 6, Vermelho],
  ['Terceira camada', 4, 3, 5, 4, 6, Vermelho],
  ['Topo do telhado', 5, 3, 6, 2, 6, Vermelho],
  ['Base da chaminé', 4, 5, 6, 1, 2, Cinza],
  ['Topo da chaminé', 4, 5, 7, 1, 2, Cinza]
]

function pages(rows) {
  return rows.map(([name, x, y, z, w, d, color, extra]) => ({ name, x, y, z, w, d, color, ...extra }))
}

export const models = [
  { id: 'house', title: 'Casa', pages: pages(house), rise: 4, scale: 30, center: 243 },
  { id: 'car', title: 'Carro de polícia', pages: pages(car), rise: 3, scale: 39, center: 227 }
]
