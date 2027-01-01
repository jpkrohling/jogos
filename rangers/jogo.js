const $ = selector => document.querySelector(selector);
const squad = $("#squad");
const mega = $("#mega");
const laser = $("#laser");
const shields = $("#shields");
const hero = $("#hero");
const boltLayer = $("#bolts");
const track = $("#track");
const clock = $("#clock");
const prompt = $("#prompt");
const picture = $("#picture");
const slots = $("#slots");
const listen = $("#listen");
const menu = $("#menu");
const panel = $("#panel");
const pauseButton = $("#pause");
const sound = $("#sound");
const full = $("#full");

const saveKey = "missao-ranger";
const sectionSeconds = 3;
const sectionWidth = 2.2; // em larguras de tela
const swapAt = 1.1; // o esquadrão antigo já saiu e a próxima ainda não entrou
const jumpSeconds = .85;
const homeX = () => innerWidth > innerHeight ? .11 : .2;
const enterSeconds = .7;
const maxShields = 3;
const guardSeconds = .4; // ignora o toque do pulo e o segundo toque de um toque duplo

const save = {
  lang: /^de/i.test(navigator.language) ? "de" : "pt",
  ranger: rangers[0].id,
  records: {}, // tempos de chegada a cada portão, por pista
  tricky: {},
};
const scenery = [
  {layer: $("#city"), tile: () => innerHeight*.54*3, speed: .15},
  {layer: $("#street"), tile: () => innerHeight*.14*20/3, speed: .6},
  {layer: $("#road"), tile: () => 180, speed: 1},
];
let game = null;
let lastFrame = 0;
let audio;
let hasVoice = true;

try { Object.assign(save,JSON.parse(localStorage.getItem(saveKey))); } catch { /* O jogo começa sem recordes. */ }

function store() {
  try { localStorage.setItem(saveKey,JSON.stringify(save)); } catch { /* O jogo segue sem guardar. */ }
}

const text = () => texts[save.lang];
const seconds = time => time.toFixed(1).replace(".",",");
const trackKey = (course, level) => `${save.lang}/${course}/${level}`;
const currentTask = () => game.tasks[game.gate];
const myRanger = () => rangers.find(({id}) => id === save.ranger) ?? rangers[0];

/* Som e voz */

const soundOn = () => sound.getAttribute("aria-pressed") === "true";
const canSpeak = () => hasVoice && soundOn();

function tone(start, end, length, delay = 0) {
  if (!audio || !soundOn()) return;
  const at = audio.currentTime+delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(start,at);
  osc.frequency.exponentialRampToValueAtTime(end,at+length);
  gain.gain.setValueAtTime(.1,at);
  gain.gain.exponentialRampToValueAtTime(.001,at+length);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at+length);
}

// Um só elemento de áudio, porque o iOS libera o som por elemento no primeiro toque.
const player = new Audio();
let queue = [];

function playNext() {
  const sentence = queue.shift();
  if (!sentence) return;
  player.src = phraseFile(save.lang,sentence);
  player.play().catch(({name}) => { if (name !== "AbortError") loseVoice(); });
}

function say(...sentences) {
  if (!canSpeak()) return;
  queue = sentences;
  playNext();
}

function hush() {
  queue = [];
  player.pause();
}

function loseVoice() {
  if (!hasVoice) return;
  hasVoice = false;
  hush();
  showPrompt();
}

/* Menu */

function showMenu() {
  game = null;
  document.body.classList.remove("paused");
  hush();
  delete document.body.dataset.course;
  for (const part of [$("#tap"),squad,mega,laser,hero,track,clock,shields,prompt,pauseButton,panel]) part.hidden = true;
  boltLayer.replaceChildren();
  menu.hidden = false;
  drawMenu();
}

function drawMenu() {
  const t = text();
  document.documentElement.lang = t.code;
  document.title = $("h1").textContent = t.title;
  listen.ariaLabel = t.listen;
  pauseButton.ariaLabel = t.pause;
  sound.ariaLabel = t.sound;
  full.ariaLabel = t.full;
  for (const button of $("#languages").children) button.ariaPressed = String(button.dataset.lang === save.lang);
  for (const button of $("#rangers").children) {
    button.ariaPressed = String(button.dataset.id === save.ranger);
    button.ariaLabel = `${t.ranger} ${button.dataset.id}`;
  }
  $("#courses").innerHTML = Object.entries(t.levels).map(([course,levels]) => `
    <div class="course"><h2>${t.courses[course]}</h2><div>${levels.map((label,level) => {
      const record = save.records[trackKey(course,level)];
      const locked = courses[course].levels[level].afterAll && range(0,level-1).some(previous => !save.records[trackKey(course,previous)]);
      return `<button ${locked ? "disabled" : ""} data-course="${course}" data-level="${level}" aria-label="${t.courses[course]}, ${t.level} ${level+1}">${label}<small>${locked ? "🔒" : record ? `★ ${seconds(record.at(-1))}` : ""}</small></button>`;
    }).join("")}</div></div>`).join("");
}

/* Corrida */

function startGame(course, level) {
  const id = trackKey(course,level);
  game = {
    course, level, id,
    tasks: createTasks(save.lang,course,level,save.tricky[id] ?? []),
    record: save.records[id],
    gate: 0, time: 0, splits: [], shields: maxShields, heroX: homeX(),
  };
  $("#stars").innerHTML = game.tasks.map((_,i) => `<b style="left:${100*(i+1)/(game.tasks.length+1)}%">★</b>`).join("");
  document.body.dataset.course = course;
  menu.hidden = panel.hidden = true;
  squad.hidden = mega.hidden = laser.hidden = true;
  for (const part of [hero,track,clock,shields,pauseButton]) part.hidden = false;
  hero.innerHTML = $("#runner").innerHTML = $("#ghost").innerHTML = drawRanger(myRanger());
  $("#ghost").hidden = !game.record;
  hasVoice = true;
  drawShields();
  startSection(1);
  $("#tap").hidden = false;
  say(text().jump);
}

function startSection(speed) {
  Object.assign(game,{phase: "run", progress: 0, speed, jump: null, swapped: false, fromX: game.heroX});
  prompt.hidden = true;
  hero.className = speed > 1 ? "running turbo" : "running";
  boltLayer.innerHTML = boltSVG.repeat(3);
  const next = currentTask();
  if (next && canSpeak()) fetch(phraseFile(save.lang,next.say)).catch(loseVoice); // deixa a próxima pergunta no cache
}

function drawShields() {
  shields.innerHTML = "🛡️".repeat(game.shields)+"<s>🛡️</s>".repeat(maxShields-game.shields);
  shields.ariaLabel = `${game.shields}/${maxShields}`;
}

function placeHero(height = 0) {
  hero.style.transform = `translate(${game.heroX*innerWidth}px,${-height*.27*innerHeight}px)`;
}

// Cada faixa tem um ladrilho a mais de largura e volta ao começo quando ele passa.
function moveScenery(distance) {
  for (const {layer, tile, speed} of scenery) layer.style.transform = `translateX(${-(distance*speed%tile())}px)`;
}

function jump() {
  if (game?.phase !== "run" || game.paused || game.jump !== null) return;
  game.jump = 0;
  $("#tap").hidden = true;
  tone(420,840,.2);
}

function showNextSquad() {
  game.swapped = true;
  const task = currentTask();
  squad.hidden = !task;
  mega.hidden = Boolean(task);
  if (task) showSquad(task);
}

const isSpelled = task => task.parts.length > 1;
const inWords = task => isSpelled(task) && task.parts.some(part => part.length > 1);

function showSquad(task) {
  const robots = !isSpelled(task);
  squad.className = robots ? "robots" : inWords(task) ? "tiles text" : "tiles";
  squad.style.setProperty("--count",task.options.length);
  squad.style.setProperty("--length",Math.max(3,...task.options.map(({length}) => length)));
  squad.replaceChildren(...task.options.map(label => {
    const button = document.createElement("button");
    button.innerHTML = `${robots ? robotSVG : ""}<span></span>`;
    button.lastChild.textContent = button.value = label;
    button.onclick = () => choose(button);
    return button;
  }));
}

function updateSection(dt) {
  game.progress = Math.min(1,game.progress+dt*game.speed/sectionSeconds);
  const scroll = game.progress*sectionWidth;
  if (!game.swapped && scroll >= swapAt) showNextSquad();
  if (!mega.hidden) game.heroX = homeX()+(.5-homeX())*Math.max(0,game.progress*4-3);
  else game.heroX = game.fromX+(homeX()-game.fromX)*Math.min(1,game.progress*4);
  if (game.jump !== null) {
    game.jump += dt/jumpSeconds;
    if (game.jump >= 1) game.jump = null;
  }
  const height = game.jump === null ? 0 : 4*game.jump*(1-game.jump);
  [...boltLayer.children].forEach((bolt,i) => {
    const x = 1.15+i*.09-scroll;
    bolt.style.transform = `translate(${x*innerWidth}px,${-innerHeight*(i === 1 ? .55 : .5)}px)`;
    if (bolt.classList.contains("taken") || height < .35 || Math.abs(x-game.heroX) > .07) return;
    bolt.classList.add("taken");
    game.speed += .25;
    hero.classList.add("turbo");
    tone(900+i*200,1500+i*200,.15);
    if (game.shields === maxShields || boltLayer.querySelectorAll(".taken").length < 3) return;
    game.shields++;
    drawShields();
  });
  const shift = game.swapped ? sectionWidth-scroll : -scroll;
  squad.style.transform = mega.style.transform = `translateX(${shift*innerWidth}px)`;
  placeHero(height);
  moveScenery((game.gate+game.progress)*sectionWidth*innerWidth);
  if (game.progress === 1) arrive();
}

function arrive() {
  game.splits.push(game.time);
  boltLayer.replaceChildren();
  $("#tap").hidden = true;
  hero.className = "";
  placeHero();
  if (game.gate === game.tasks.length) {
    finish();
    return;
  }
  Object.assign(game,{phase: "ask", missed: false, filled: 0, readyAt: game.time+guardSeconds});
  showPrompt();
  say(currentTask().say);
}

function showPrompt() {
  if (game?.phase !== "ask") return;
  const task = currentTask();
  prompt.hidden = false;
  listen.hidden = !canSpeak();
  picture.innerHTML = task.show;
  slots.className = inWords(task) ? "text" : "";
  slots.replaceChildren(...(isSpelled(task) ? task.parts : []).map((part,i) => {
    const slot = document.createElement("span");
    if (i < game.filled) slot.textContent = part;
    slot.className = i < game.filled ? "filled" : i === game.filled ? "next" : "";
    return slot;
  }));
}

function choose(button) {
  if (game?.phase !== "ask" || game.paused || button.disabled || game.time < game.readyAt) return;
  const task = currentTask();
  if (button.value !== task.parts[game.filled]) {
    miss(button);
    return;
  }
  button.disabled = true;
  game.filled++;
  showPrompt();
  if (game.filled < task.parts.length) {
    tone(500+game.filled*60,700+game.filled*60,.15);
    return;
  }
  say(task.praise);
  if (!isSpelled(task)) shoot(button);
  [523,659,784].forEach((note,i) => tone(note,note,.25,i*.08));
  remember(task.key);
  Object.assign(game,{phase: "enter", progress: 0, fromX: game.heroX});
}

// O raio sai da luva e vai até a placa do robô.
function shoot(button) {
  const glove = hero.getBoundingClientRect();
  const sign = button.lastChild.getBoundingClientRect();
  const x = glove.left+glove.width*.94;
  const y = glove.top+glove.height*.64;
  const dx = sign.left+sign.width/2-x;
  const dy = sign.top+sign.height/2-y;
  laser.style.width = `${Math.hypot(dx,dy)}px`;
  laser.style.transform = `translate(${x}px,${y}px) rotate(${Math.atan2(dy,dx)}rad)`;
  laser.hidden = false;
  button.classList.add("hit");
  tone(1400,180,.3);
}

function miss(button) {
  game.missed = true;
  game.readyAt = game.time+guardSeconds;
  game.shields--;
  drawShields();
  replay(shields,"hurt");
  tone(260,120,.35);
  if (!game.shields) {
    lose();
    return;
  }
  // As placas só trocam de lugar. Com opções novas, a resposta seria a única a se repetir.
  const task = currentTask();
  if (!isSpelled(task)) {
    task.options = shuffle(task.options);
    showSquad(task);
  }
  replay(isSpelled(task) ? button : squad,"wrong");
}

function replay(element, name) {
  element.classList.remove(name);
  void element.offsetWidth; // reinicia a animação
  element.classList.add(name);
}

function lose() {
  const t = text();
  remember(currentTask().key);
  game.phase = "done";
  hero.className = "";
  prompt.hidden = pauseButton.hidden = true;
  say(t.lost);
  showPanel(t.lost,starRow(),t.again);
}

const starRow = () => [...$("#stars").children].map(star => star.className === "won" ? "⭐" : "☆").join("");

function remember(key) {
  const others = (save.tricky[game.id] ?? []).filter(item => item !== key);
  save.tricky[game.id] = game.missed ? [key,...others] : others;
  store();
}

function updateEntry(dt) {
  game.progress = Math.min(1,game.progress+dt/enterSeconds);
  if (game.progress > .5) hero.className = "running";
  game.heroX = game.fromX+(.5-game.fromX)*Math.max(0,game.progress*2-1);
  placeHero();
  if (game.progress < 1) return;
  $("#stars").children[game.gate].className = game.missed ? "lost" : "won";
  laser.hidden = squad.hidden = true;
  game.gate++;
  startSection(game.missed ? 1 : 1.5);
}

function finish() {
  const t = text();
  const best = game.record?.at(-1) ?? Infinity;
  const isRecord = game.time < best;
  if (isRecord) {
    save.records[game.id] = game.splits;
    store();
  }
  game.phase = "done";
  hero.className = "happy";
  pauseButton.hidden = true;
  const heading = isRecord && game.record ? t.record : t.done;
  [523,659,784,1047].forEach((note,i) => tone(note,note,.45,i*.13));
  say(heading);
  showPanel(heading,`${starRow()}\n${t.result(seconds(game.time),seconds(Math.min(game.time,best)))}`,t.again);
}

function showPanel(heading, line, action) {
  $("#panel h2").textContent = heading;
  $("#panel p").textContent = line;
  $("#again span").textContent = action;
  $("#home span").textContent = text().home;
  panel.hidden = false;
}

function pause() {
  if (!game || game.paused || game.phase === "done") return;
  game.paused = true;
  document.body.classList.add("paused");
  hush();
  hero.classList.remove("running");
  showPanel(text().paused,"",text().resume);
}

function resume() {
  game.paused = false;
  document.body.classList.remove("paused");
  panel.hidden = true;
  if (game.phase === "ask") say(currentTask().say);
  else hero.classList.add("running");
}

function ghostGate(time) {
  const next = game.record.findIndex(split => split > time);
  if (next < 0) return game.record.length;
  const from = game.record[next-1] ?? 0;
  return next+(time-from)/(game.record[next]-from);
}

function drawTrack() {
  const sections = game.tasks.length+1;
  const passed = game.gate+(game.phase === "run" ? game.progress : 1);
  $("#runner").style.left = 100*passed/sections+"%";
  if (game.record) $("#ghost").style.left = 100*ghostGate(game.time)/sections+"%";
  const time = seconds(game.time);
  if (clock.textContent !== time) clock.textContent = time;
}

function frame(now) {
  const dt = Math.min(.1,(now-lastFrame)/1000);
  lastFrame = now;
  if (game && !game.paused && game.phase !== "done") {
    game.time += dt;
    if (game.phase === "run") updateSection(dt);
    else if (game.phase === "enter") updateEntry(dt);
    drawTrack();
  }
  requestAnimationFrame(frame);
}

/* Controles */

mega.innerHTML = megaSVG;
$("#rangers").innerHTML = rangers.map(ranger => `<button data-id="${ranger.id}">${drawRanger(ranger)}</button>`).join("");
$("#languages").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  save.lang = button.dataset.lang;
  store();
  drawMenu();
  say(text().title);
};
$("#rangers").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  save.ranger = button.dataset.id;
  store();
  tone(520,780,.15);
  drawMenu();
};
$("#courses").onclick = ({target}) => {
  const button = target.closest("button");
  if (button && !button.disabled) startGame(button.dataset.course,Number(button.dataset.level));
};
$("#again").onclick = () => game.paused ? resume() : startGame(game.course,game.level);
$("#home").onclick = showMenu;
listen.onclick = () => say(currentTask().say);
pauseButton.onclick = () => game.paused ? resume() : pause();
sound.onclick = () => {
  sound.setAttribute("aria-pressed",!soundOn());
  if (!soundOn()) hush();
  showPrompt();
};
$("#world").addEventListener("pointerdown",jump);
document.addEventListener("pointerdown",() => {
  audio ??= new AudioContext();
  audio.resume();
},true);
document.addEventListener("visibilitychange",() => { if (document.hidden) pause(); });
document.addEventListener("keydown",event => {
  if (event.altKey || event.ctrlKey || event.metaKey || !game || game.paused) return;
  const key = event.key.toUpperCase();
  if (key === " " && game.phase === "run") {
    event.preventDefault();
    if (!event.repeat) jump();
    return;
  }
  if (event.repeat) return;
  // As letras respondem às perguntas, então a pausa fica no Esc e não no P.
  if (key === "ESCAPE") pause();
  else if (game.phase === "ask") {
    // Em Ler, os algarismos escolhem pela posição. No resto, a tecla é o que está na placa.
    const free = [...squad.children].filter(({disabled}) => !disabled);
    const same = free.filter(({value}) => value.toUpperCase() === key);
    const button = game.course === "read" ? squad.children[key-1] : same.find(({value}) => value === currentTask().parts[game.filled]) ?? same[0];
    if (button) choose(button);
  }
});
if (document.fullscreenEnabled) {
  full.hidden = false;
  full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  // O Esc que sai da tela cheia não chega ao jogo.
  document.addEventListener("fullscreenchange",() => { if (!document.fullscreenElement) pause(); });
}
player.onended = playNext;
showMenu();
requestAnimationFrame(frame);
