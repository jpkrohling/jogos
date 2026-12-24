import { scene, size, turn } from './desenho.js'
import { car, colors } from './modelo.js'

const $ = selector => document.querySelector(selector)
const board = $('#board')
const shapes = [[1,1], [2,1], [2,2], [4,2], [8,2], [2,4,true]]
let color = colors.Vermelho
let shape = 1
let rotated = false
let angle = 0
let guided = true
let step = 0
let blocks = []
let view
let candidate

function showCar(canvas) {
  scene(canvas, canvas.height / 8.3, canvas.height * .7).build(car)
}
showCar($('#car canvas'))
scene($('#logo'), 42, 70).brick({ x: 5, y: 5, z: 0, w: 2, d: 2, color })

function selected() {
  const [a, b, axle] = shapes[shape]
  return { w: rotated ? b : a, d: rotated ? a : b, color, axle }
}

function choices(parent, items, select) {
  return items.map((_, index) => {
    const button = document.createElement('button')
    button.onclick = () => {
      select(index)
      if (!guided) palette()
      update()
    }
    $(parent).append(button)
    return button
  })
}

const swatches = choices('#colors', Object.keys(colors), i => color = Object.values(colors)[i])
Object.entries(colors).forEach(([name, value], i) => {
  swatches[i].style.background = value
  swatches[i].title = name
  swatches[i].ariaLabel = name
})
const tiles = choices('#pieces', shapes, i => {
  shape = i
  rotated = false
})
shapes.forEach(([w, d, axle], i) => {
  const canvas = document.createElement('canvas')
  canvas.width = 160
  canvas.height = 112
  tiles[i].append(canvas, axle ? 'Eixo' : w + ' × ' + d)
})

function palette() {
  swatches.forEach(button => button.ariaPressed = colors[button.title] === color)
  tiles.forEach((button, i) => {
    button.ariaPressed = i === shape
    const [w, d, axle] = shapes[i]
    thumbnail(button.firstChild, { w, d, axle, color })
  })
}
palette()

const base = { x: 0, y: 0, z: -.42, h: .42, w: size, d: size, color: '#78d6a5' }
const kit = [3, 8, 6, 2, 0, 10, 5, 4, 11].map(index => {
  const { w, d, color, axle, police } = car[index]
  return { w: Math.max(w, d), d: Math.min(w, d), color, axle, police }
})
let picked
let attempt

function samePart(a, b) {
  const sameSize = (a.w === b.w && a.d === b.d) || (a.w === b.d && a.d === b.w)
  return sameSize && a.color === b.color && a.axle === b.axle && a.police === b.police
}

function thumbnail(canvas, part, rotation = 0) {
  const { w, d } = turn({ x: 0, y: 0, ...part }, rotation)
  const scale = Math.min(42, 145 / (.8*w + .6*d), 96 / (.3*w + .4*d + 1))
  scene(canvas, scale, 56 + scale * .45, rotation).brick({ ...part, x: 6 - part.w/2, y: 6 - part.d/2, z: 0 })
}

const tray = choices('#kit', kit, i => {
  picked = kit[i]
  attempt = null
})
tray.forEach((button, i) => {
  const canvas = document.createElement('canvas')
  canvas.width = 160
  canvas.height = 112
  button.append(canvas, document.createElement('span'))
  const part = kit[i]
  const colorName = Object.keys(colors).find(key => colors[key] === part.color)
  button.title = colorName + ' ' + part.w + ' × ' + part.d + (part.axle ? ' com rodas' : '')
})

function manual() {
  const goal = car[step]
  const page = scene($('#preview'), 39, 288, angle)
  page.brick(base)
  page.build(car.slice(0, step))
  if (goal) page.brick(goal, false, true)
  $('#kit').hidden = $('#turn').hidden = !goal
  $('#turn').disabled = !picked || picked.w === picked.d
  $('#place').disabled = !!goal && !attempt
  $('#place').textContent = goal ? 'Conferir' : 'Montar de novo'
  tray.forEach((button, i) => {
    const part = kit[i]
    const count = car.slice(step).filter(p => samePart(p, part)).length
    const active = picked && samePart(picked, part)
    button.disabled = !count
    button.ariaPressed = !!active
    button.lastChild.textContent = '×' + count
    button.ariaLabel = button.title + ', quantidade ' + count
    thumbnail(button.firstChild, active ? picked : part, angle)
  })
  $('#hint').textContent = !goal ? 'Você montou o carro de polícia!'
    : !picked ? 'Escolha uma peça para a página ' + (step + 1)
    : !attempt ? 'Toque onde ficará o centro da peça'
    : 'Ajuste com as setas e confira'
}

function tryAt(rect) {
  if (rect.x < 0 || rect.y < 0 || rect.x + rect.w > size || rect.y + rect.d > size) {
    $('#hint').textContent = 'A peça precisa caber na base'
    return
  }
  let z = 0
  for (const p of car.slice(0, step)) {
    if (rect.x < p.x + p.w && rect.x + rect.w > p.x &&
        rect.y < p.y + p.d && rect.y + rect.d > p.y) z = Math.max(z, p.z + 1)
  }
  attempt = { ...picked, x: rect.x, y: rect.y, z }
  update()
}

$('#turn').onclick = () => {
  const { w, d } = picked
  picked = { ...picked, w: d, d: w }
  if (!attempt) return update()
  const x = Math.max(0, Math.min(size - d, Math.round(attempt.x + (w - d) / 2)))
  const y = Math.max(0, Math.min(size - w, Math.round(attempt.y + (d - w) / 2)))
  tryAt({ ...picked, x, y })
}

const directions = [[-1,0], [0,-1], [0,1], [1,0]]
$('#move').querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => {
    const rect = turn(attempt, angle)
    const [dx, dy] = directions[i]
    rect.x += dx
    rect.y += dy
    tryAt(turn(rect, 4 - angle))
  }
})

function goTo(page) {
  step = page
  picked = attempt = null
  update()
}

$('#place').onclick = () => {
  const goal = car[step]
  if (!goal) return goTo(0)
  if (!attempt) return
  if (!samePart(attempt, goal)) $('#hint').textContent = 'Compare a cor e o tamanho com o desenho'
  else if (attempt.w !== goal.w) $('#hint').textContent = 'Peça certa! Tente girá-la'
  else if (attempt.x !== goal.x || attempt.y !== goal.y || attempt.z !== goal.z) {
    $('#hint').textContent = 'Peça certa! Conte os pinos e ajuste o lugar'
  } else {
    goTo(step + 1)
    if (car[step]) $('#hint').textContent = 'Encaixou! Escolha a próxima peça'
  }
}
$('#back').onclick = () => goTo(step - 1)
$('#zoom').onclick = () => {
  const canvas = $('#drawing canvas')
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage($('#preview'), 0, 0)
  $('#drawing').showModal()
}

function draw() {
  const pieces = guided ? car.slice(0, step) : blocks
  const ghost = guided ? attempt : candidate
  const height = Math.max(0, ...pieces.map(p => p.z + 1))
  const rise = guided ? 3 : .82 * (height + 1)
  const ratio = window.devicePixelRatio
  board.width = board.clientWidth * ratio
  board.height = board.clientHeight * ratio
  const scale = Math.min(board.width / 17.4, (board.height - 110 * ratio) / (9.2 + rise))
  const center = (board.height - 24 * ratio + scale * rise) / 2
  view = scene(board, scale, center, angle)
  view.brick(base)
  view.build(pieces)
  if (ghost) view.brick(ghost, true)
}

function update() {
  candidate = null
  $('#book').hidden = !guided
  $('#box').hidden = guided
  $('#free').ariaPressed = !guided
  $('#models').ariaPressed = guided
  $('#undo').disabled = $('#clear').disabled = !blocks.length
  const { w, d } = selected()
  $('#rotate').disabled = w === d
  const finished = step === car.length
  $('#page').textContent = finished ? 'Parabéns!' : 'Página ' + (step + 1) + ' de ' + car.length
  $('#task').textContent = car[step]?.name ?? 'Carro pronto!'
  $('#back').disabled = !step
  $('#progress').replaceChildren(...car.map((_, i) => {
    const bar = document.createElement('span')
    if (i < step) bar.className = 'done'
    return bar
  }))
  $('#move').hidden = !guided || !attempt
  if (guided) manual()
  else $('#hint').textContent = 'Toque nos pinos para encaixar ' + w + ' × ' + d
  draw()
}

function contains(piece, cell) {
  return cell.x >= piece.x && cell.x < piece.x + piece.w &&
         cell.y >= piece.y && cell.y < piece.y + piece.d
}

function position(px, py) {
  let target = view.cell(px, py, 0)
  let z = 0
  for (const piece of blocks) {
    if (piece.z < z) continue
    const cell = view.cell(px, py, piece.z + 1)
    if (contains(piece, cell)) {
      target = cell
      z = piece.z + 1
    }
  }
  if (!contains({ x: 0, y: 0, w: size, d: size }, target)) return
  const part = selected()
  const clamp = (n, length) => Math.max(0, Math.min(size - length, n - Math.floor((length - 1)/2)))
  const x = clamp(target.x, part.w)
  const y = clamp(target.y, part.d)
  if (blocks.some(p => p.z >= z && p.x < x + part.w && p.x + p.w > x &&
    p.y < y + part.d && p.y + p.d > y)) return
  return { ...part, x, y, z }
}

function pointer(event) {
  const px = event.offsetX * board.width / board.clientWidth
  const py = event.offsetY * board.height / board.clientHeight
  if (guided) {
    if (!picked) return
    tryAt(view.cell(px, py, car[step].z, picked.w, picked.d))
    return
  }
  const next = position(px, py)
  if (event.type === 'pointermove' && next?.x === candidate?.x &&
      next?.y === candidate?.y && next?.z === candidate?.z) return
  candidate = next
  if (event.type === 'click') {
    if (candidate) {
      blocks.push(candidate)
      update()
      return
    }
    $('#hint').textContent = 'Tente outro pino ou gire a vista'
  }
  draw()
}

board.onclick = pointer
board.onpointermove = event => {
  if (!guided && event.pointerType === 'mouse') pointer(event)
}
board.onpointerleave = () => {
  candidate = null
  draw()
}

$('#free').onclick = () => { guided = false; update() }
$('#models').onclick = () => {
  const label = step ? 'Continuar na página ' + (step + 1) : car.length + ' páginas'
  $('#car small').textContent = step === car.length ? 'Ver carro pronto' : label
  $('#library').showModal()
}
$('#car').onclick = () => {
  guided = true
  update()
}
$('#left').onclick = () => { angle = (angle + 3) % 4; update() }
$('#right').onclick = () => { angle = (angle + 1) % 4; update() }
$('#rotate').onclick = () => { rotated = !rotated; update() }
$('#undo').onclick = () => { blocks.pop(); update() }
$('#clear').onclick = () => {
  if (confirm('Tirar todas as peças da caixa livre?')) {
    blocks = []
    update()
  }
}
$('#full').hidden = !document.fullscreenEnabled
$('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
new ResizeObserver(draw).observe(board)
update()
