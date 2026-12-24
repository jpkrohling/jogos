import { scene, size, turn } from './desenho.js'
import { models, colors } from './modelo.js'

const $ = selector => document.querySelector(selector)
const board = $('#board')
const base = { x: 0, y: 0, z: -.42, h: .42, w: size, d: size, color: '#78d6a5' }
let model
let angle
let picked
let attempt
let view
let kit

scene($('#logo'), 42, 70).brick({ x: 5, y: 5, z: 0, w: 2, d: 2, color: colors.Vermelho })

for (const item of models) {
  item.step = 0
  const button = document.createElement('button')
  button.id = item.id
  const canvas = document.createElement('canvas')
  canvas.width = 520
  canvas.height = 324
  scene(canvas, item.scale, item.center).build(item.pages)
  button.append(canvas, item.title, document.createElement('small'))
  button.onclick = () => openModel(item)
  $('#library div').append(button)
}

function showLibrary() {
  $('main').hidden = $('#models').hidden = true
  $('#library').hidden = false
  for (const item of models) {
    const { step, pages } = item
    $('#' + item.id + ' small').textContent = step === pages.length ? 'Ver montagem pronta'
      : step ? 'Continuar na página ' + (step + 1) : pages.length + ' páginas'
  }
}

function openModel(item) {
  model = item
  angle = 0
  $('#book h2').textContent = item.title
  $('#library').hidden = true
  $('main').hidden = $('#models').hidden = false
  kit = item.pages.filter((part, i, parts) => parts.findIndex(p => samePart(p, part)) === i)
  kit = kit.map(({ w, d, color, axle, police, window }) => ({
    w: Math.max(w, d), d: Math.min(w, d), color, axle, police, window
  }))
  kit.sort((a, b) => a.w * a.d - b.w * b.d)
  $('#kit').replaceChildren(...kit.map(makeTile))
  goTo(item.step)
}

function samePart(a, b) {
  const sameSize = (a.w === b.w && a.d === b.d) || (a.w === b.d && a.d === b.w)
  return sameSize && a.color === b.color && a.axle === b.axle && a.police === b.police && a.window === b.window
}

function thumbnail(canvas, part, rotation = 0) {
  const { w, d } = turn({ x: 0, y: 0, ...part }, rotation)
  const scale = Math.min(42, 145 / (.8*w + .6*d), 96 / (.3*w + .4*d + 1))
  scene(canvas, scale, 56 + scale * .45, rotation).brick({ ...part, x: 6 - part.w/2, y: 6 - part.d/2, z: 0 })
}

function makeTile(part) {
  const button = document.createElement('button')
  const canvas = document.createElement('canvas')
  canvas.width = 160
  canvas.height = 112
  button.append(canvas, part.w + '×' + part.d, document.createElement('span'))
  const colorName = Object.keys(colors).find(key => colors[key] === part.color)
  button.title = colorName + ' ' + part.w + ' × ' + part.d + (part.axle ? ' com rodas' : '')
  button.onclick = () => {
    picked = part
    attempt = null
    update()
  }
  return button
}

function manual() {
  const { step, pages } = model
  const goal = pages[step]
  const scale = 470 / (9.2 + model.rise)
  const page = scene($('#preview'), scale, 244 + scale * model.rise / 2, angle)
  page.brick(base)
  page.build(pages.slice(0, step))
  if (goal) page.brick(goal, false, true)
  $('#kit').hidden = $('#turn').hidden = !goal
  $('#turn').disabled = !picked || picked.w === picked.d
  $('#place').disabled = !!goal && !attempt
  $('#place').textContent = goal ? 'Conferir' : 'Montar de novo'
  kit.forEach((part, i) => {
    const button = $('#kit').children[i]
    const count = pages.slice(step).filter(p => samePart(p, part)).length
    const active = picked && samePart(picked, part)
    button.disabled = !count
    button.ariaPressed = !!active
    button.lastChild.textContent = '×' + count
    button.ariaLabel = button.title + ', quantidade ' + count
    thumbnail(button.firstChild, active ? picked : part, angle)
  })
  $('#hint').textContent = !goal ? 'Você completou todas as páginas!'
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
  for (const p of model.pages.slice(0, model.step)) {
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
  model.step = page
  picked = attempt = null
  update()
}

$('#place').onclick = () => {
  const goal = model.pages[model.step]
  if (!goal) return goTo(0)
  if (!attempt) return
  if (!samePart(attempt, goal)) $('#hint').textContent = 'Compare a cor e o tamanho com o desenho'
  else if (attempt.w !== goal.w) $('#hint').textContent = 'Peça certa! Tente girá-la'
  else if (attempt.x !== goal.x || attempt.y !== goal.y || attempt.z !== goal.z) {
    $('#hint').textContent = 'Peça certa! Conte os pinos e ajuste o lugar'
  } else {
    goTo(model.step + 1)
    if (model.pages[model.step]) $('#hint').textContent = 'Encaixou! Escolha a próxima peça'
  }
}
$('#back').onclick = () => goTo(model.step - 1)
$('#zoom').onclick = () => {
  const canvas = $('#drawing canvas')
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage($('#preview'), 0, 0)
  $('#drawing').showModal()
}

function draw() {
  if ($('main').hidden) return
  const rise = model.rise
  const ratio = window.devicePixelRatio
  board.width = board.clientWidth * ratio
  board.height = board.clientHeight * ratio
  const scale = Math.min(board.width / 17.4, (board.height - 110 * ratio) / (9.2 + rise))
  const center = (board.height - 24 * ratio + scale * rise) / 2
  view = scene(board, scale, center, angle)
  view.brick(base)
  view.build(model.pages.slice(0, model.step))
  if (attempt) view.brick(attempt, true)
}

function update() {
  const { step, pages } = model
  const finished = step === pages.length
  $('#page').textContent = finished ? 'Parabéns!' : 'Página ' + (step + 1) + ' de ' + pages.length
  $('#task').textContent = pages[step]?.name ?? 'Montagem pronta!'
  $('#back').disabled = !step
  $('#progress').replaceChildren(...pages.map((_, i) => {
    const bar = document.createElement('span')
    if (i < step) bar.className = 'done'
    return bar
  }))
  $('#move').hidden = !attempt
  manual()
  draw()
}

board.onclick = event => {
  if (!picked) return
  const px = event.offsetX * board.width / board.clientWidth
  const py = event.offsetY * board.height / board.clientHeight
  tryAt(view.cell(px, py, model.pages[model.step].z, picked.w, picked.d))
}

$('#models').onclick = showLibrary
$('#left').onclick = () => { angle = (angle + 3) % 4; update() }
$('#right').onclick = () => { angle = (angle + 1) % 4; update() }
$('#full').hidden = !document.fullscreenEnabled
$('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
new ResizeObserver(draw).observe(board)
showLibrary()
