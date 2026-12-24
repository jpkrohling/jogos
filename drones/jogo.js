const drones = [
  { nome: 'Foguete', cor: '#ff434d' },
  { nome: 'Raio', cor: '#ffcb13' },
  { nome: 'Menta', cor: '#19e4a6' },
  { nome: 'Violeta', cor: '#af68ff' }
]
const buscar = seletor => document.querySelector(seletor)
const inicio = buscar('#inicio')
const equipe = buscar('#equipe')
const corrida = buscar('#corrida')
const pista = buscar('#pista')
const contagem = buscar('#contagem')
const posicao = buscar('#posicao')
const turbo = buscar('#turbo')
const final = buscar('#final')
const pausa = buscar('#pausa')
const dialogo = buscar('dialog')
const robo = '<svg class="robo" viewBox="0 0 240 152" aria-hidden="true"><use href="#drone"/></svg>'
const recarga = 2.4
let escolhido = drones[0]
let pilotos, tempo, carga, quadro, anterior
let audio
let som = true

function tocar(nota, duracao = .12, atraso = 0) {
  if (!som || !window.AudioContext) return
  audio ??= new AudioContext()
  const onda = audio.createOscillator()
  const volume = audio.createGain()
  const agora = audio.currentTime + atraso
  onda.frequency.value = nota
  volume.gain.setValueAtTime(.12, agora)
  volume.gain.exponentialRampToValueAtTime(.001, agora + duracao)
  onda.connect(volume).connect(audio.destination)
  onda.start(agora)
  onda.stop(agora + duracao)
}

buscar('#som').onclick = event => {
  som = !som
  event.currentTarget.setAttribute('aria-label', som ? 'Desligar som' : 'Ligar som')
  buscar('#ondas').setAttribute('d', som ? 'M16 8Q20 12 16 16M19 5Q26 12 19 19' : 'M16 9L22 15M22 9L16 15')
  tocar(660)
}

const tela = buscar('#tela')
tela.hidden = !document.fullscreenEnabled
tela.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () => {
  tela.setAttribute('aria-label', document.fullscreenElement ? 'Sair da tela cheia' : 'Entrar em tela cheia')
}

drones.forEach((drone, indice) => {
  const opcao = document.createElement('button')
  opcao.className = 'escolha'
  opcao.style.color = drone.cor
  opcao.innerHTML = robo + '<span class="nome">' + drone.nome + '</span>'
  opcao.setAttribute('aria-pressed', drone === escolhido)
  opcao.onclick = () => {
    escolhido = drone
    equipe.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', false)
    opcao.setAttribute('aria-pressed', true)
    tocar(440 + indice * 88)
  }
  equipe.append(opcao)
})

for (let i = 0; i < 16; i++) {
  const risco = document.createElement('i')
  risco.style.top = Math.random() * 100 + '%'
  risco.style.animationDuration = (600 + Math.random() * 500) + 'ms'
  risco.style.animationDelay = -Math.random() + 's'
  buscar('#vento').append(risco)
}

function alinhar(drone) {
  const faixa = document.createElement('div')
  faixa.className = 'faixa'
  const piloto = document.createElement('div')
  piloto.className = 'piloto'
  piloto.classList.toggle('eu', drone === escolhido)
  piloto.style.color = drone.cor
  piloto.innerHTML = robo
  faixa.append(piloto)
  pista.insertBefore(faixa, contagem)
  return { drone, piloto, distancia: 0, ritmo: 7.4 + Math.random() * .6, fase: Math.random() * 6.28 }
}

function largar() {
  inicio.hidden = true
  corrida.hidden = false
  final.hidden = true
  buscar('#comandos').hidden = false
  pausa.hidden = false
  corrida.focus({ preventScroll: true })
  pista.querySelectorAll('.faixa').forEach(faixa => faixa.remove())
  pilotos = drones.map(alinhar)
  tempo = -2.4
  carga = recarga
  posicao.textContent = 'Prepare-se!'
  contagem.textContent = '3'
  turbo.disabled = true
  turbo.style.setProperty('--carga', '0%')
  tocar(330)
  continuar()
}

function acelerar() {
  if (corrida.hidden || dialogo.open || !final.hidden || tempo < 0 || carga < recarga) return
  carga = 0
  turbo.disabled = true
  tocar(540)
  tocar(880, .25, .08)
}

function voar(segundos) {
  const eu = pilotos.find(p => p.drone === escolhido)
  const impulso = Math.min(segundos, Math.max(0, .8 - carga))
  carga = Math.min(recarga, carga + segundos)
  turbo.disabled = carga < recarga
  turbo.style.setProperty('--carga', carga / recarga * 100 + '%')
  eu.piloto.classList.toggle('impulso', impulso > 0)

  for (const p of pilotos) {
    p.avanco = p === eu ? 6.65 * segundos + 5.2 * impulso :
      (p.ritmo + 1.65 * Math.sin(tempo * 1.6 + p.fase)) * segundos
  }
  // Avança todos só até o instante em que o primeiro toca a linha.
  const fracao = Math.min(1, ...pilotos.map(p => (100 - p.distancia) / p.avanco))
  for (const p of pilotos) {
    p.distancia += p.avanco * fracao
    p.piloto.style.left = p.distancia + '%'
  }
  const ordem = [...pilotos].sort((a, b) => b.distancia - a.distancia)
  const lugar = (ordem.indexOf(eu) + 1) + 'º lugar'
  if (posicao.textContent !== lugar) posicao.textContent = lugar
  if (ordem[0].distancia >= 100) terminar(ordem[0])
}

function animar(agora) {
  const segundos = Math.min(.1, (agora - anterior) / 1000)
  anterior = agora
  tempo += segundos
  if (tempo < .6) {
    const texto = tempo < 0 ? String(Math.ceil(-tempo / .8)) : 'Já!'
    if (texto !== contagem.textContent) tocar(tempo < 0 ? 330 : 740, .25)
    contagem.textContent = texto
  } else {
    contagem.textContent = ''
  }
  if (tempo > 0 && segundos > 0) voar(Math.min(segundos, tempo))
  if (final.hidden) quadro = requestAnimationFrame(animar)
}

function terminar(vencedor) {
  pausa.hidden = true
  buscar('#comandos').hidden = true
  final.hidden = false
  vencedor.piloto.classList.add('campeao')
  buscar('#final h2').textContent = vencedor.drone === escolhido ? 'Você ganhou!' : vencedor.drone.nome + ' ganhou!'
  buscar('#repetir').focus({ preventScroll: true })
  const melodia = [523, 659, 784, 1047]
  melodia.forEach((nota, i) => tocar(nota, .45, i * .12))
}

function pausar() {
  if (corrida.hidden || !final.hidden || dialogo.open) return
  cancelAnimationFrame(quadro)
  dialogo.showModal()
}

function continuar() {
  dialogo.close()
  anterior = performance.now()
  quadro = requestAnimationFrame(animar)
}

function escolher() {
  dialogo.close()
  corrida.hidden = true
  inicio.hidden = false
  equipe.querySelector('[aria-pressed=true]').focus({ preventScroll: true })
}

buscar('#largada').onclick = largar
buscar('#repetir').onclick = largar
buscar('#trocar').onclick = escolher
buscar('#sair').onclick = escolher
buscar('#voltar').onclick = continuar
pausa.onclick = pausar
turbo.onclick = acelerar
dialogo.oncancel = evento => {
  evento.preventDefault()
  continuar()
}
document.onvisibilitychange = () => { if (document.hidden) pausar() }
document.onkeydown = evento => {
  if (corrida.hidden || !final.hidden || dialogo.open) return
  if (evento.key.toLowerCase() === 'p') pausar()
  if (evento.code === 'Space') {
    evento.preventDefault()
    if (!evento.repeat) acelerar()
  }
}
