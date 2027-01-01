const $ = selector => document.querySelector(selector);
const wall = $("#wall");
const doors = $("#doors");
const castle = $("#castle");
const hero = $("#hero");
const gemLayer = $("#gems");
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

const saveKey = "corrida-das-princesas";
const sectionSeconds = 3;
const sectionWidth = 2.2; // em larguras de tela
const swapAt = 1.1; // a muralha antiga já saiu e a próxima ainda não entrou
const jumpSeconds = .85;
const homeX = () => innerWidth > innerHeight ? .11 : .2;
const enterSeconds = .45;
const thinkSeconds = 5;

const save = {
  lang: /^de/i.test(navigator.language) ? "de" : "pt",
  princess: princesses[0].id,
  records: {}, // tempos de chegada a cada portão, por pista
  tricky: {},
};
const scenery = [
  {layer: $("#hills"), tile: () => innerHeight*.46*3, speed: .15},
  {layer: $("#garden"), tile: () => innerHeight*.14*20/3, speed: .6},
  {layer: $("#path"), tile: () => 180, speed: 1},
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
const myPrincess = () => princesses.find(({id}) => id === save.princess) ?? princesses[0];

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
  if (game?.phase === "ask") showPrompt();
}

/* Menu */

function showMenu() {
  game = null;
  document.body.classList.remove("paused","thinking");
  hush();
  delete document.body.dataset.course;
  for (const part of [$("#tap"),wall,castle,hero,track,clock,prompt,pauseButton,panel]) part.hidden = true;
  gemLayer.replaceChildren();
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
  for (const button of $("#princesses").children) {
    button.ariaPressed = String(button.dataset.id === save.princess);
    button.ariaLabel = `${t.princess} ${button.dataset.id}`;
  }
  $("#courses").innerHTML = Object.entries(courses).map(([course,{levels}]) => `
    <div class="course"><h2>${t.courses[course]}</h2><div>${levels.map((label,level) => {
      const record = save.records[trackKey(course,level)];
      return `<button data-course="${course}" data-level="${level}" aria-label="${t.courses[course]}, ${t.level} ${level+1}">${label}<small>${record ? `★ ${seconds(record.at(-1))}` : ""}</small></button>`;
    }).join("")}</div></div>`).join("");
}

/* Corrida */

function startGame(course, level) {
  const id = trackKey(course,level);
  game = {
    course, level, id,
    tasks: createTasks(save.lang,course,level,save.tricky[id] ?? []),
    record: save.records[id],
    gate: 0, time: 0, splits: [], heroX: homeX(),
  };
  $("#stars").innerHTML = game.tasks.map((_,i) => `<b style="left:${100*(i+1)/(game.tasks.length+1)}%">★</b>`).join("");
  document.body.dataset.course = course;
  menu.hidden = panel.hidden = true;
  wall.hidden = castle.hidden = true;
  for (const part of [hero,track,clock,pauseButton]) part.hidden = false;
  hero.innerHTML = $("#runner").innerHTML = $("#ghost").innerHTML = drawPrincess(myPrincess());
  $("#ghost").hidden = !game.record;
  hasVoice = true;
  startSection(1);
  $("#tap").hidden = false;
  say(text().jump);
}

function startSection(speed) {
  Object.assign(game,{phase: "run", progress: 0, speed, jump: null, swapped: false, fromX: game.heroX});
  prompt.hidden = true;
  hero.className = speed > 1 ? "running turbo" : "running";
  gemLayer.innerHTML = gemSVG.repeat(3);
  const next = currentTask();
  if (next && canSpeak()) fetch(phraseFile(save.lang,next.say)).catch(loseVoice); // deixa a próxima pergunta no cache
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

function showNextWall() {
  game.swapped = true;
  const task = currentTask();
  wall.hidden = !task;
  castle.hidden = Boolean(task);
  if (task) showDoors(task);
}

function showDoors(task) {
  doors.className = task.kind === "word" ? "letters" : "";
  doors.replaceChildren(...task.options.map(label => {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => choose(button);
    return button;
  }));
}

function updateSection(dt) {
  game.progress = Math.min(1,game.progress+dt*game.speed/sectionSeconds);
  const scroll = game.progress*sectionWidth;
  if (!game.swapped && scroll >= swapAt) showNextWall();
  if (!castle.hidden) game.heroX = homeX()+(.5-homeX())*Math.max(0,game.progress*4-3);
  else game.heroX = game.fromX+(homeX()-game.fromX)*Math.min(1,game.progress*4);
  if (game.jump !== null) {
    game.jump += dt/jumpSeconds;
    if (game.jump >= 1) game.jump = null;
  }
  const height = game.jump === null ? 0 : 4*game.jump*(1-game.jump);
  [...gemLayer.children].forEach((gem,i) => {
    const x = 1.15+i*.09-scroll;
    gem.style.transform = `translate(${x*innerWidth}px,${-innerHeight*(i === 1 ? .55 : .5)}px)`;
    if (gem.classList.contains("taken") || height < .35 || Math.abs(x-game.heroX) > .07) return;
    gem.classList.add("taken");
    game.speed += .25;
    hero.classList.add("turbo");
    tone(900+i*200,1500+i*200,.15);
  });
  const shift = game.swapped ? sectionWidth-scroll : -scroll;
  wall.style.transform = castle.style.transform = `translateX(${shift*innerWidth}px)`;
  placeHero(height);
  moveScenery((game.gate+game.progress)*sectionWidth*innerWidth);
  if (game.progress === 1) arrive();
}

function arrive() {
  game.splits.push(game.time);
  gemLayer.replaceChildren();
  $("#tap").hidden = true;
  hero.className = "";
  placeHero();
  if (game.gate === game.tasks.length) {
    finish();
    return;
  }
  Object.assign(game,{phase: "ask", missed: false, filled: 0, waitUntil: 0});
  showPrompt();
  say(currentTask().say);
}

function gemCount(amount, recount) {
  return `<div class="count ${recount ? "recount" : ""}" style="grid-template-columns:repeat(${amount > 10 ? 10 : 5},auto)">${
    Array.from({length: amount},(_,i) => gemSVG.replace("<svg",`<svg style="--i:${i}"`)).join("")}</div>`;
}

// Sem voz ou depois de um erro, a pergunta mostra uma pista a mais.
function showPrompt() {
  const task = currentTask();
  const help = game.missed || !canSpeak();
  const label = `<b>${task.answer}</b>`;
  prompt.hidden = false;
  listen.hidden = !canSpeak();
  picture.ariaLabel = task.say;
  picture.innerHTML = {
    hear: () => help ? gemCount(task.key) : "",
    count: () => gemCount(task.key,game.missed),
    after: () => `${task.key-2} ${task.key-1} <b>?</b>${help ? gemCount(task.key) : ""}`,
    letter: () => `<span>${task.picture}</span>${help ? label : ""}`,
    word: () => task.picture,
  }[task.kind]();
  if (task.kind !== "word") {
    slots.replaceChildren();
    return;
  }
  slots.innerHTML = [...task.answer].map((letter,i) => {
    const filled = i < game.filled;
    const visible = filled || help || !game.level;
    return `<span class="${filled ? "filled" : i === game.filled ? `next ${game.missed ? "hint" : ""}` : ""}">${visible ? letter : "&nbsp;"}</span>`;
  }).join("");
}

const freeDoor = label => [...doors.children].find(door => !door.disabled && door.textContent === label);

function spokenName(label) {
  return game.course === "numbers" ? numberNames[save.lang][label-1] : letterName(save.lang,label);
}

function choose(button) {
  if (game?.phase !== "ask" || game.paused || button.disabled || game.time < game.waitUntil) return;
  const task = currentTask();
  const spelling = task.kind === "word";
  if (button.textContent !== (spelling ? task.answer[game.filled] : task.answer)) {
    miss(button,task,spelling);
    return;
  }
  button.disabled = true;
  if (spelling) {
    game.filled++;
    showPrompt();
    if (game.filled < task.answer.length) {
      tone(500+game.filled*90,700+game.filled*90,.15);
      say(spokenName(button.textContent));
      return;
    }
  } else button.className = "open";
  say(spelling ? task.key : spokenName(task.answer));
  [523,659,784].forEach((note,i) => tone(note,note,.25,i*.08));
  remember(task.key);
  const box = button.getBoundingClientRect();
  const goal = spelling ? .5 : (box.left+box.width/2)/innerWidth;
  Object.assign(game,{phase: "enter", progress: 0, fromX: game.heroX, goal});
  hero.className = "running";
}

function miss(button, task, spelling) {
  game.missed = true;
  game.waitUntil = game.time+thinkSeconds;
  button.classList.add("wrong");
  document.body.classList.add("thinking");
  tone(260,170,.25);
  showPrompt();
  const correction = spelling ? [] : [text().not[game.course](spokenName(button.textContent))];
  say(...correction,text().think,task.retry ?? task.say);
}

// As portas voltam com outro sorteio, para que não dê para acertar por eliminação.
function reopenDoors() {
  const task = currentTask();
  game.waitUntil = 0;
  document.body.classList.remove("thinking");
  task.options = builders[game.course](save.lang,game.level,task.key,game.gate).options;
  showDoors(task);
  for (const letter of task.answer.slice(0,game.filled)) freeDoor(letter).disabled = true;
}

function remember(key) {
  const others = (save.tricky[game.id] ?? []).filter(item => item !== key);
  save.tricky[game.id] = game.missed ? [key,...others] : others;
  store();
}

function updateEntry(dt) {
  game.progress = Math.min(1,game.progress+dt/enterSeconds);
  game.heroX = game.fromX+(game.goal-game.fromX)*game.progress;
  placeHero();
  if (game.progress < 1) return;
  $("#stars").children[game.gate].className = game.missed ? "lost" : "won";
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
  const stars = [...$("#stars").children].map(star => star.className === "won" ? "⭐" : "☆").join("");
  showPanel(heading,`${stars}\n${t.result(seconds(game.time),seconds(Math.min(game.time,best)))}`,t.again);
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
    else if (game.waitUntil && game.time >= game.waitUntil) reopenDoors();
    drawTrack();
  }
  requestAnimationFrame(frame);
}

/* Controles */

document.body.style.setProperty("--think",`${thinkSeconds}s`);
castle.innerHTML = castleSVG;
$("#princesses").innerHTML = princesses.map(princess => `<button data-id="${princess.id}">${drawPrincess(princess)}</button>`).join("");
$("#languages").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  save.lang = button.dataset.lang;
  store();
  drawMenu();
  say(text().title);
};
$("#princesses").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  save.princess = button.dataset.id;
  store();
  tone(520,780,.15);
  drawMenu();
};
$("#courses").onclick = ({target}) => {
  const button = target.closest("button");
  if (button) startGame(button.dataset.course,Number(button.dataset.level));
};
$("#again").onclick = () => game.paused ? resume() : startGame(game.course,game.level);
$("#home").onclick = showMenu;
listen.onclick = () => say(currentTask().say);
pauseButton.onclick = () => game.paused ? resume() : pause();
sound.onclick = () => {
  sound.setAttribute("aria-pressed",!soundOn());
  if (!soundOn()) hush();
  if (game?.phase === "ask") showPrompt();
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
    const button = freeDoor(key);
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
