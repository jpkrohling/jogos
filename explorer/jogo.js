const $ = selector => document.querySelector(selector);
const map = $("#map");
const block = $("#block");
const chest = $("#chest");
const hero = $("#hero");
const stars = $("#stars");
const prompt = $("#prompt");
const globe = $("#globe");
const choices = $("#choices");
const go = $("#go");
const menu = $("#menu");
const passport = $("#passport");
const panel = $("#panel");
const back = $("#back");
const sound = $("#sound");
const full = $("#full");

const saveKey = "world-explorer";
const guardSeconds = .4; // ignora o segundo toque de um toque duplo
const walkSeconds = 1.5; // igual à transição de estilo.css
const speakSeconds = 2.2; // tempo para a criança repetir em voz alta
const readSeconds = 2;
const missesForHint = 2;

const save = {explorer: explorers[0].id, stamps: [], best: {}};
let game = null;
let question = null;
let repeat = null; // o que o globo repete
let distance = 0;
let audio;
let hasVoice = true;

try { Object.assign(save,JSON.parse(localStorage.getItem(saveKey))); } catch { /* O jogo começa sem carimbos. */ }

function store() {
  try { localStorage.setItem(saveKey,JSON.stringify(save)); } catch { /* O jogo segue sem guardar. */ }
}

/* Som e voz */

const soundOn = () => sound.ariaPressed === "true";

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
const melody = (notes, length, gap) => notes.forEach((note,i) => tone(note,note,length,i*gap));

// Um só elemento de áudio, porque o iOS libera o som por elemento no primeiro toque.
const player = new Audio();
let queue = [];
let spoken = null;
let timer = 0;

// hush() abandona a fala ou a espera em curso, e o que viria depois dela não acontece.
function hush() {
  clearTimeout(timer);
  queue = [];
  spoken = null;
  player.pause();
  globe.classList.remove("talking");
}

function wait(seconds) {
  return new Promise(done => { timer = setTimeout(done,seconds*1000); });
}

function say(...sentences) {
  hush();
  return new Promise(done => {
    queue = sentences;
    spoken = done;
    playNext();
  });
}

function playNext() {
  const sentence = queue.shift();
  if (!sentence) {
    const done = spoken;
    hush();
    done?.();
    return;
  }
  globe.classList.add("talking");
  player.src = phraseFile(sentence);
  if (!document.hidden) startVoice(); // senão, a fala começa quando a aba voltar
}

function startVoice() {
  player.play().catch(({name}) => { if (name === "NotAllowedError") skipVoice(); });
}

// Sem a gravação, a frase fica na tela por um tempo de leitura. A próxima tenta a voz de novo.
function skipVoice() {
  if (!spoken) return;
  clearTimeout(timer);
  timer = setTimeout(playNext,readSeconds*1000);
  hasVoice = false;
  showLabels();
}

const showLabels = () => document.body.classList.toggle("quiet",!hasVoice || !soundOn());

/* Menu e passaporte */

const myExplorer = () => explorers.find(({id}) => id === save.explorer) ?? explorers[0];
const challengeOpen = () => Object.keys(trips).every(id => id in save.best);

function clearStage() {
  hush();
  question = repeat = null;
  for (const part of [map,block,chest,prompt,choices,go]) part.hidden = true;
  choices.replaceChildren();
}

function showMenu() {
  game = null;
  clearStage();
  for (const part of [hero,stars,passport,panel,back]) part.hidden = true;
  delete document.body.dataset.trip;
  menu.hidden = false;
  drawMenu();
}

function drawMenu() {
  for (const button of $("#explorers").children) button.ariaPressed = String(button.dataset.id === save.explorer);
  const score = id => id in save.best ? `⭐ ${save.best[id]}` : "";
  const open = challengeOpen();
  $("#trips").innerHTML = Object.entries(trips).map(([id,{name,stops}]) =>
    `<button data-trip="${id}"><span>${stops.map(flagSVG).join("")}</span>${name}<small>${score(id)}</small></button>`).join("")
    +`<button data-trip="challenge" ${open ? "" : "disabled"}><span>🏆</span>Big Challenge<small>${open ? score("challenge") : "🔒"}</small></button>`
    +`<button id="open-passport"><span>📘</span>My passport<small>${save.stamps.length} / ${Object.keys(countries).length}</small></button>`;
}

function showPassport() {
  menu.hidden = true;
  passport.hidden = back.hidden = false;
  $("#stamps").innerHTML = Object.entries(countries).map(([id,{name,capital}]) => save.stamps.includes(id)
    ? `<button data-id="${id}">${flagSVG(id)}<b>${name.replace("the ","")}</b><small>${capital}</small></button>`
    : `<button disabled><i>?</i></button>`).join("");
}

/* Cena */

async function walk() {
  clearStage();
  hero.classList.add("walking");
  distance += innerWidth*.7;
  document.body.style.setProperty("--distance",`${-distance}px`);
  await wait(walkSeconds);
  hero.classList.remove("walking");
}

function setText(html, picture = "") {
  prompt.hidden = false;
  $("#text").innerHTML = html;
  $("#picture").innerHTML = picture;
}

function showMap(view) {
  map.hidden = false;
  map.firstChild.setAttribute("viewBox",views[view].join(" "));
  for (const path of map.querySelectorAll(".land")) path.setAttribute("class","land");
  $("#pins").innerHTML = "";
}

function addPin(id, size) {
  const [x,latitude] = countries[id].at;
  const y = mapY(latitude);
  // A haste deixa as bandeiras de países vizinhos separadas.
  const [dx,dy] = pinOffsets[id];
  $("#pins").insertAdjacentHTML("beforeend",`<g class="pin"><path d="M${x},${y}L${x+dx*size},${y+dy*size}"/><circle cx="${x}" cy="${y}" r="${size*.08}"/>
    <svg x="${x+(dx-.6)*size}" y="${y+(dy-.4)*size}" width="${size*1.2}" height="${size*.8}" viewBox="-1 -1 32 22"><path fill="#1c2b3a" d="M-1,-1H31V21H-1Z"/>${flags[id]}</svg></g>`);
}
const pinOffsets = {
  germany: [1.3,-.3], france: [-.9,1], uk: [-1,-.9],
  brazil: [.6,-1.1], argentina: [1.2,.4], chile: [-.9,-.9],
  morocco: [-.3,1.2], egypt: [1,-.7], kenya: [.8,1],
  canada: [.9,-.9], usa: [-1.2,-.2], jamaica: [1.1,.3],
  japan: [-.1,1.1], china: [-.9,-.7], india: [-.6,1],
};

async function pressGo(again) {
  repeat = again;
  go.hidden = false;
  await new Promise(done => { go.onclick = done; });
  go.hidden = true;
  repeat = null;
}

/* Passos da viagem. Cada um termina quando o próximo pode começar. */

const stages = {
  async intro({trip}) {
    const {name, stops} = trips[trip];
    const view = views[trip];
    clearStage();
    showMap(trip);
    map.querySelector(`[data-id=${trip}]`).classList.add("lit");
    setText(phrases.start(`<b>${name}</b>`));
    await say(phrases.start(name));
    for (const id of stops) {
      addPin(id,Math.min(view[2],view[3])*.2);
      setText(`<b>${phrases.name(countries[id].name)}</b>`,flagSVG(id));
      tone(600,900,.15);
      await say(phrases.name(countries[id].name));
      await wait(.5);
    }
    setText("Are you ready?");
    await pressGo(() => say(...stops.map(id => phrases.name(countries[id].name))));
    await say(phrases.letsGo);
  },
  async welcome({country}) {
    const {name} = countries[country];
    await walk();
    setText(phrases.welcome(`<b>${name}</b>`),flagSVG(country));
    await say(phrases.welcome(name));
  },
  async fact({country}) {
    const {name, capital} = countries[country];
    clearStage();
    setText(`<b class="capital">${capital}</b><br>is the capital of ${name}.`,flagSVG(country));
    const word = phrases.name(capital);
    await say(phrases.capital(countries[country]),phrases.sayIt,word);
    setText(`📣 <b class="capital">${word}</b>`,flagSVG(country));
    prompt.classList.add("speak");
    await wait(speakSeconds);
    prompt.classList.remove("speak");
    await say(phrases.great);
  },
  async chest() {
    await walk();
    chest.hidden = false;
    chest.className = "";
    chest.innerHTML = `${chestSVG}<div>${"<span>🔒</span>".repeat(3)}</div>`;
    setText("A treasure chest! Let's open it!");
    await say(phrases.chest);
  },
};

// Deixa as falas da pergunta no cache para a voz não atrasar.
function preload({say, praise, options}) {
  for (const phrase of [...say,...praise,...options.flatMap(({read, miss}) => read ? [read,miss] : [miss])]) fetch(phraseFile(phrase)).catch(() => {});
}

async function ask(task) {
  preload(task);
  if (task.chest || ["sight","map"].includes(task.kind)) clearStage();
  else await walk();
  if (!game.trip) document.body.dataset.trip = tripOf(task.country);
  chest.hidden = !task.chest;
  if (task.block) {
    block.hidden = false;
    block.className = "";
    block.textContent = task.block;
  }
  setText(task.text,task.picture);
  const buttons = task.kind === "map" ? showContinents() : showChoices(task);
  await new Promise(solved => {
    question = {task, buttons, solved, misses: 0, locked: false, readyAt: performance.now()+guardSeconds*1000};
    repeat = narrate;
    narrate();
  });
}

function showContinents() {
  showMap("world");
  return [...map.querySelectorAll(".land")];
}

function showChoices(task) {
  choices.hidden = false;
  choices.className = task.kind;
  choices.replaceChildren(...shuffle(task.options).map(({id,show,label}) => {
    const button = document.createElement("button");
    button.dataset.id = id;
    button.innerHTML = `<span>${show}</span><small>${label}</small>`;
    return button;
  }));
  return [...choices.children];
}

const stopReading = () => choices.querySelector(".reading")?.classList.remove("reading");

async function narrate() {
  const {task} = question;
  stopReading();
  await say(...task.say);
  for (const button of [...choices.children]) {
    const {read} = task.options.find(({id}) => id === button.dataset.id);
    if (!read) return;
    button.classList.add("reading");
    await say(read);
    stopReading();
  }
}

async function choose(button) {
  if (!question || question.locked || performance.now() < question.readyAt) return;
  const {task, buttons, solved} = question;
  question.locked = true;
  stopReading();
  const option = task.options.find(({id}) => id === button.dataset.id);
  button.classList.add(option.id === task.answer ? "right" : "wrong","named");
  if (option.id !== task.answer) {
    question.misses++;
    tone(260,150,.3);
    setText(option.miss,task.picture);
    await say(option.miss);
    setText(task.text,task.picture);
    button.classList.remove("wrong");
    if (question.misses >= missesForHint) buttons.find(({dataset}) => dataset.id === task.answer).classList.add("hint");
    // No mapa os continentes não mudam de lugar.
    if (task.kind !== "map") choices.append(...shuffle(buttons));
    Object.assign(question,{locked: false, readyAt: performance.now()+guardSeconds*1000});
    narrate();
    return;
  }
  const first = question.misses === 0;
  stars.children[game.answered++].className = first ? "won" : "lost";
  if (first) game.stars++;
  melody([523,659,784],.25,.08);
  choices.classList.add("solved");
  if (task.block) {
    block.className = "solved";
    block.innerHTML = `<span>${task.block}</span><em>${things[task.answer].icon}</em>`;
  }
  if (!chest.hidden) chest.querySelector("span:not(.open)").className = "open";
  hero.classList.add("happy");
  await say(...task.praise);
  hero.classList.remove("happy");
  solved();
}

async function startGame(trip) {
  const steps = trip ? tripSteps(trip) : challengeSteps();
  const questions = steps.filter(({say}) => say).length;
  game = {trip, answered: 0, stars: 0};
  clearStage();
  menu.hidden = panel.hidden = true;
  for (const part of [hero,stars,back]) part.hidden = false;
  document.body.dataset.trip = trip ?? "europe";
  hero.className = "";
  hero.innerHTML = explorerSVG(myExplorer());
  stars.innerHTML = "<b>★</b>".repeat(questions);
  prompt.classList.remove("speak");
  if (!trip) {
    setText("The <b>big challenge</b>!");
    await say(phrases.challenge);
  }
  for (const step of steps) await (stages[step.kind] ?? ask)(step);
  finish(questions);
}

function finish(questions) {
  const {trip} = game;
  const id = trip ?? "challenge";
  save.best[id] = Math.max(save.best[id] ?? 0,game.stars);
  if (trip) save.stamps = [...new Set([...save.stamps,...trips[trip].stops])];
  store();
  clearStage();
  stars.hidden = true;
  if (trip) {
    chest.hidden = false;
    chest.className = "opened";
  }
  hero.classList.add("happy");
  melody([523,659,784,1047],.45,.13);
  const heading = trip ? phrases.tripDone : phrases.challengeDone;
  $("#panel h2").textContent = heading;
  $("#prize").innerHTML = trip ? trips[trip].stops.map(flagSVG).join("") : "🏆";
  $("#panel p").textContent = `⭐ ${game.stars} / ${questions}`;
  panel.hidden = false;
  say(heading);
}

/* Controles */

globe.innerHTML = globeSVG;
map.innerHTML = mapSVG;
$("#explorers").innerHTML = explorers.map(explorer => `<button data-id="${explorer.id}" aria-label="${explorer.id} explorer">${explorerSVG(explorer)}</button>`).join("");
$("#explorers").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  save.explorer = button.dataset.id;
  store();
  tone(520,780,.15);
  drawMenu();
};
$("#trips").onclick = ({target}) => {
  const button = target.closest("button");
  if (!button) return;
  if (button.id === "open-passport") showPassport();
  else startGame(button.dataset.trip === "challenge" ? null : button.dataset.trip);
};
$("#stamps").onclick = ({target}) => {
  const id = target.closest("button")?.dataset.id;
  if (id) say(phrases.name(countries[id].name),phrases.capital(countries[id]));
};
choices.onclick = map.onclick = ({target}) => {
  const button = target.closest("[data-id]");
  if (button && question?.buttons.includes(button)) choose(button);
};
globe.onclick = () => { if (!question?.locked) repeat?.(); };
$("#again").onclick = () => startGame(game.trip);
$("#home").onclick = back.onclick = showMenu;
sound.onclick = () => {
  sound.ariaPressed = String(!soundOn());
  player.muted = !soundOn();
  showLabels();
};
document.addEventListener("pointerdown",() => {
  audio ??= new AudioContext();
  audio.resume();
},true);
document.addEventListener("visibilitychange",() => {
  if (document.hidden) player.pause();
  else if (spoken) startVoice();
});
document.addEventListener("keydown",event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  const button = choices.children[event.key-1];
  if (button) choose(button);
});
if (document.fullscreenEnabled) {
  full.hidden = false;
  full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
}
player.onended = playNext;
player.onerror = skipVoice;
player.onplaying = () => {
  hasVoice = true;
  showLabels();
};
showMenu();
