export const colors = {
  Vermelho: '#ff4747', Amarelo: '#ffda36', Cinza: '#8897ae',
  Azul: '#2476ee', Celeste: '#77dfff', Branco: '#ffffff', Preto: '#34425b'
}

const { Vermelho, Azul, Branco, Preto, Celeste, Amarelo, Cinza } = colors
const car = [
  ['Eixo de trás', 2, 4, 0, 2, 4, Preto, 'axle'],
  ['Eixo da frente', 8, 4, 0, 2, 4, Preto, 'axle'],
  ['Base azul', 2, 5, 1, 8, 2, Azul, 'police'],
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
  ['Janela esquerda', 3, 6, 1, 2, 2, Celeste, 'window'],
  ['Topo da porta', 5, 6, 1, 2, 2, Azul],
  ['Janela direita', 7, 6, 1, 2, 2, Celeste, 'window'],
  ['Acima dos fundos', 3, 4, 2, 6, 2, Amarelo],
  ['Acima das janelas', 3, 6, 2, 6, 2, Amarelo],
  ['Beiral do telhado', 2, 3, 3, 8, 6, Vermelho],
  ['Segunda camada', 3, 3, 4, 6, 6, Vermelho],
  ['Terceira camada', 4, 3, 5, 4, 6, Vermelho],
  ['Topo do telhado', 5, 3, 6, 2, 6, Vermelho],
  ['Base da chaminé', 4, 5, 6, 1, 2, Cinza],
  ['Topo da chaminé', 4, 5, 7, 1, 2, Cinza]
]

const helicopter = [
  ['Primeiro patim', 4, 4, 0, 7, 1, Preto, 'skid'],
  ['Segundo patim', 4, 8, 0, 7, 1, Preto, 'skid'],
  ['Suporte de trás', 5, 4, .5, 1, 5, Cinza, 'strut'],
  ['Suporte da frente', 9, 4, .5, 1, 5, Cinza, 'strut'],
  ['Piso da cabine', 5, 5, 1, 6, 3, Vermelho],
  ['Faixa traseira', 5, 5, 2, 2, 3, Branco],
  ['Faixa dianteira', 7, 5, 2, 3, 3, Branco],
  ['Nariz', 10, 5, 2, 1, 3, Vermelho],
  ['Braço da cauda', 0, 6, 3, 6, 1, Vermelho],
  ['Lateral esquerda', 5, 5, 3, 1, 1, Vermelho],
  ['Lateral direita', 5, 7, 3, 1, 1, Vermelho],
  ['Portas de resgate', 6, 5, 3, 2, 3, Vermelho, 'rescue'],
  ['Vidro da cabine', 8, 5, 3, 3, 3, Celeste, 'canopy'],
  ['Estabilizador', 2, 5, 4, 1, 3, Branco],
  ['Rotor de cauda', 0, 6, 4, 1, 1, Amarelo, 'fan'],
  ['Luz da cauda', 0, 6, 5, 1, 1, Vermelho],
  ['Fundo da cabine', 5, 5, 4, 1, 3, Vermelho],
  ['Janelas laterais', 6, 5, 4, 2, 3, Celeste, 'glass'],
  ['Teto da cabine', 5, 5, 5, 4, 3, Vermelho, 'roof'],
  ['Motor', 6, 6, 5.5, 2, 1, Cinza],
  ['Eixo principal', 7, 6, 6.5, 1, 1, Preto],
  ['Primeiro par de pás', 3, 6, 7.5, 9, 1, Preto, 'blade'],
  ['Segundo par de pás', 7, 2, 7.75, 1, 9, Preto, 'blade'],
  ['Tampa do rotor', 7, 6, 8, 1, 1, Vermelho]
]

const heights = { skid: .5, strut: .5, roof: .5, blade: .25, canopy: 2 }

function pages(rows) {
  return rows.map(([name, x, y, z, w, d, color, kind]) => ({ name, x, y, z, w, d, color, kind, h: heights[kind] ?? 1 }))
}

export const models = [
  { id: 'helicopter', title: 'Helicóptero', pages: pages(helicopter), stages: ['Patins e base', 'Cabine e cauda', 'Motor e rotores'], unit: .55, rise: 4, scale: 32, center: 204 },
  { id: 'house', title: 'Casa', pages: pages(house), rise: 4, scale: 30, center: 243 },
  { id: 'car', title: 'Carro de polícia', pages: pages(car), rise: 3, scale: 39, center: 227 }
]
