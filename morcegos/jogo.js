const $ = selector => document.querySelector(selector);
const main = $("main");
const title = $("h1");
const message = $("#message");
const go = $("#go");
const salon = $("#salon");
const score = $("#score");
const progress = $("#progress");
const notice = $("#notice");
const buy = $("#buy");
const fly = $("#fly");
const pauseButton = $("#pause");
const sound = $("#sound");
const full = $("#full");

const saveKey = "rainha-dos-morcegos";
const batGoal = 15;
const batColors = ["#7b8cde","#ef7fa9","#58c4a7","#ffa14a","#c78bea"];
const flightSeconds = 40;
const queenScale = .42;
const stepSize = 6;
const batSpacing = 7;

const save = {coins: 0, owned: [], look: {...firstLook}, shopOpen: false};
let scene = "title";
let mode = "ready"; // "playing", "paused" ou "done" durante um voo
let slot = "pelo";
let trying = null;
let clock = 0;
let queen, target, trail, team, bats, coins, webs, sparks = [];
let elapsed, travel, nextWave, wave, earned, stuck, noticeEnd = 0;
let nextStep;
let audio;
const keys = new Set();

function load() {
  try {
    const stored = JSON.parse(localStorage.getItem(saveKey));
    if (!stored) return;
    save.coins = Math.max(0,Math.floor(stored.coins)) || 0;
    save.shopOpen = Boolean(stored.shopOpen);
    save.owned = stored.owned.filter(id => typeof id === "string");
    for (const name in wardrobe) {
      const id = stored.look[name];
      if (wardrobe[name].itens[id] && owns(name,id)) save.look[name] = id;
    }
  } catch { /* Sem armazenamento ou com dados inválidos, o jogo começa do zero. */ }
}

function store() {
  try { localStorage.setItem(saveKey,JSON.stringify(save)); } catch { /* O jogo segue sem guardar. */ }
}

function owns(name, id) {
  return !wardrobe[name].itens[id].preco || save.owned.includes(name+"/"+id);
}

function tone(start, end, seconds, delay = 0) {
  if (!audio || sound.ariaPressed === "false") return;
  const at = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(start,at);
  osc.frequency.exponentialRampToValueAtTime(end,at+seconds);
  gain.gain.setValueAtTime(.15,at);
  gain.gain.exponentialRampToValueAtTime(.001,at+seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at+seconds);
}

function fanfare() {
  [523,659,784,1047].forEach((note,i) => tone(note,note,.45,i*.13));
}

function say(text, seconds = 2.6) {
  notice.textContent = text;
  noticeEnd = clock+seconds;
}

function sparkle(x, y, amount, spread = 1) {
  for (let i=0; i<amount; i++) {
    const angle = Math.random()*7;
    const speed = (60+Math.random()*200)*spread;
    sparks.push({x, y, vx: speed*Math.cos(angle), vy: speed*Math.sin(angle), life: 1, color: ["#ffe27a","#ff9ec4","white"][i%3]});
  }
}

const coinLabel = amount => `<i class="coin"></i>${amount}`;

const coinText = amount => amount === 1 ? "1 moeda" : `${amount} moedas`;

function show(newScene, newMode) {
  scene = newScene;
  mode = newMode;
  keys.clear();
  salon.hidden = scene !== "salon";
  score.hidden = scene === "title";
  pauseButton.hidden = mode !== "playing";
  progress.hidden = scene !== "coins" || mode === "done";
  main.hidden = scene === "salon" || mode === "playing";
}

/* Salão e loja */

function showSalon() {
  show("salon","ready");
  trying = null;
  score.innerHTML = coinLabel(save.coins);
  drawTabs();
  drawItems();
}

function drawTabs() {
  $("#tabs").replaceChildren(...Object.entries(wardrobe).map(([name,{nome}]) => {
    const button = document.createElement("button");
    button.textContent = nome;
    button.ariaPressed = String(name === slot);
    button.onclick = () => {
      slot = name;
      trying = null;
      tone(520,620,.1);
      for (const tab of $("#tabs").children) tab.ariaPressed = String(tab === button);
      drawItems();
    };
    return button;
  }));
}

function currentLook() {
  return trying ? {...save.look, [slot]: trying} : save.look;
}

function drawItems() {
  const {itens, foco: [x,y,span]} = wardrobe[slot];
  const focused = document.activeElement.dataset?.id;
  $("#items").replaceChildren(...Object.entries(itens).map(([id,item]) => {
    const button = document.createElement("button");
    const picture = document.createElement("canvas");
    picture.width = picture.height = 192;
    const scale = 192/span;
    drawQueen(picture.getContext("2d"),{...save.look, [slot]: id},96-x*scale,96-y*scale,scale,0);
    const label = document.createElement("span");
    label.textContent = item.nome;
    button.append(picture,label);
    if (!owns(slot,id)) {
      const price = document.createElement("b");
      price.innerHTML = coinLabel(item.preco);
      button.append(price);
      button.ariaLabel = `${item.nome}, ${coinText(item.preco)}`;
    }
    button.dataset.id = id;
    button.ariaPressed = String(currentLook()[slot] === id);
    button.onclick = () => choose(id);
    return button;
  }));
  if (focused) $(`#items [data-id="${focused}"]`)?.focus();

  const missing = trying ? itens[trying].preco-save.coins : 0;
  buy.hidden = !trying;
  buy.disabled = missing > 0;
  buy.textContent = missing > 0 ? `Falta${missing > 1 ? "m" : ""} ${coinText(missing)}` : "Comprar!";
  const complete = Object.entries(wardrobe).every(([name,{itens}]) => Object.keys(itens).every(id => owns(name,id)));
  $("#salon h2").textContent = complete ? "A rainha mais bonita do reino!" :
    save.shopOpen ? "Loja da rainha" : "Fase 1: deixe a rainha bonita";
  fly.textContent = save.shopOpen ? "Voar de novo!" : "Pronta!";
}

function choose(id) {
  if (!owns(slot,id)) trying = id;
  else {
    const remove = !trying && save.look[slot] === id && wardrobe[slot].opcional;
    if (remove) delete save.look[slot];
    else save.look[slot] = id;
    trying = null;
    store();
  }
  tone(660,990,.15);
  sparkleQueen(14,1.6);
  drawItems();
}

function buyItem() {
  save.coins -= wardrobe[slot].itens[trying].preco;
  save.owned.push(slot+"/"+trying);
  save.look[slot] = trying;
  trying = null;
  store();
  score.innerHTML = coinLabel(save.coins);
  fanfare();
  sparkleQueen(70,2.4);
  drawItems();
  $('#items [aria-pressed="true"]').focus();
}

function salonPlace() {
  const panel = salon.getBoundingClientRect();
  const beside = panel.top === 0;
  const width = (beside ? panel.left : innerWidth)/unit;
  const height = (beside ? innerHeight : panel.top)/unit;
  const top = 60/unit;
  const scale = Math.min(width/470,(height-top)/430,1.7);
  return {x: width/2, y: top+(height-top)/2+15*scale, scale};
}

function sparkleQueen(amount, spread) {
  const {x,y} = salonPlace();
  sparkle(x,y,amount,spread);
}

/* Voo */

function startFlight(name) {
  show(name,"playing");
  queen = {x: W*.35, y: H*.5, angle: 0};
  target = {x: queen.x, y: queen.y};
  trail = [];
  stuck = 0;
  sparks = [];
}

function startBats() {
  startFlight("bats");
  team = [];
  bats = [];
  for (let i=0; i<5; i++) addBat();
  countBats();
  say("Fase 2: pegue os morcegos!");
}

function addBat() {
  const number = team.length+bats.length;
  bats.push({
    x: Math.random() < .5 ? -50 : W+50,
    y: H*(.2+.6*Math.random()),
    vx: 0,
    vy: 0,
    rest: 1,
    phase: number*1.7,
    color: batColors[number%batColors.length],
  });
}

function countBats() {
  score.textContent = `${team.length}/${batGoal} morcegos`;
}

function startCoins() {
  startFlight("coins");
  team.forEach(bat => { bat.x = -60; bat.y = H/2; });
  coins = [];
  webs = [];
  elapsed = travel = wave = earned = 0;
  nextWave = .8;
  score.innerHTML = coinLabel(save.coins);
  say("Fase 3: pegue as moedas!");
}

const near = (a, b, distance) => Math.hypot(a.x-b.x,a.y-b.y) < distance;

function moveQueen(dt) {
  const x = keys.has("right")-keys.has("left");
  const y = keys.has("down")-keys.has("up");
  if (x || y) target = {x: queen.x+x*130, y: queen.y+y*130};
  target.x = Math.min(W-70,Math.max(70,target.x));
  target.y = Math.min(H-80,Math.max(100,target.y));
  const ease = 1-Math.exp(-7*dt);
  const limit = 950*dt;
  let dx = (target.x-queen.x)*ease;
  let dy = (target.y-queen.y)*ease;
  const pull = Math.min(1,limit/(Math.hypot(dx,dy) || 1));
  dx *= pull;
  dy *= pull;
  queen.x += dx;
  queen.y += dy;
  queen.angle += (Math.max(-.35,Math.min(.35,dx/dt/1300))-queen.angle)*ease;
}

// Os morcegos resgatados seguem o caminho da rainha. Na fase das moedas, voam
// juntos e espalhados para pegar as que ela deixou passar.
function moveTeam(dt) {
  if (!trail.length || !near(trail[0],queen,stepSize)) trail.unshift({x: queen.x, y: queen.y});
  trail.length = Math.min(trail.length,(batGoal+2)*batSpacing);
  const [spacing,spread,pace] = scene === "coins" ? [3,150,1.5] : [batSpacing,8,4];
  team.forEach((bat,i) => {
    const place = trail[Math.min(trail.length-1,(i+2)*spacing)];
    const ease = 1-Math.exp(-9*dt);
    bat.x += (place.x-bat.x)*ease;
    bat.y += (place.y+spread*Math.sin(clock*pace+i*2.4)-bat.y)*ease;
  });
}

function updateBats(dt) {
  for (const bat of bats) {
    bat.rest -= dt;
    const inView = bat.x > 60 && bat.x < W-60 && bat.y > 110 && bat.y < H-60;
    if (inView && bat.rest <= 0 && near(bat,queen,190)) {
      const angle = Math.atan2(bat.y-queen.y,bat.x-queen.x)+Math.random()-.5;
      bat.vx = 780*Math.cos(angle);
      bat.vy = 780*Math.sin(angle);
      bat.rest = 1.1+Math.random();
      tone(1500,2100,.08);
    }
    const heading = clock*.9+bat.phase*3;
    const ease = 1-Math.exp(-2.6*dt);
    let goalX = 130*Math.cos(heading);
    let goalY = 100*Math.sin(heading*1.3);
    if (!inView) {
      goalX = Math.sign(W/2-bat.x)*190;
      goalY = Math.sign(H/2-bat.y)*120;
    }
    bat.vx += (goalX-bat.vx)*ease;
    bat.vy += (goalY-bat.vy)*ease;
    bat.x = Math.min(W+50,Math.max(-50,bat.x+bat.vx*dt));
    bat.y = Math.min(H-30,Math.max(80,bat.y+bat.vy*dt));
  }
  const caught = bats.filter(bat => near(bat,queen,68));
  if (!caught.length) return;
  bats = bats.filter(bat => !caught.includes(bat));
  for (const bat of caught) {
    team.push(bat);
    sparkle(bat.x,bat.y,16);
    tone(500+team.length*45,900+team.length*60,.2);
  }
  while (bats.length < 5 && team.length+bats.length < batGoal) addBat();
  countBats();
  if (team.length === batGoal) {
    finish("Todos juntos!",`Os ${batGoal} morcegos vão ajudar a rainha a pegar moedas.`,"Fase 3",startCoins);
  }
}

const coinShapes = [
  () => Array.from({length: 8},(_,i) => [i*46,0]),
  () => Array.from({length: 9},(_,i) => [i*42,70*Math.sin(i*.8)]),
  () => Array.from({length: 10},(_,i) => [95+90*Math.cos(i*.628),90*Math.sin(i*.628)]),
  () => Array.from({length: 12},(_,i) => {
    const a = i*Math.PI/6;
    return [100+6.2*16*Math.sin(a)**3,-6.2*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))];
  }),
  () => Array.from({length: 9},(_,i) => [i*42,50*Math.abs(i%4-2)-50]),
];

function addWave() {
  const shape = coinShapes[Math.floor(Math.random()*coinShapes.length)]();
  const y = 200+Math.random()*(H-380);
  for (const [dx,dy] of shape) coins.push({x: W+40+dx, y: y+dy});
  if (wave++ % 2) {
    const side = y < H/2 ? 1 : -1;
    webs.push({x: W+150+Math.random()*150, y: y+side*(170+Math.random()*60)});
  }
}

function updateCoins(dt) {
  elapsed += dt;
  nextWave -= dt;
  stuck = Math.max(0,stuck-dt);
  const shift = (260+elapsed*2)*dt;
  travel += shift;
  for (const thing of [...coins,...webs,...trail]) thing.x -= shift;
  if (nextWave <= 0 && elapsed < flightSeconds) {
    addWave();
    nextWave = 2.2;
  }
  const before = coins.length;
  coins = coins.filter(coin => {
    const taken = near(coin,queen,72) || team.some(bat => near(coin,bat,42));
    if (taken) sparkle(coin.x,coin.y,5);
    return !taken;
  });
  const taken = before-coins.length;
  if (taken) {
    earned += taken;
    save.coins += taken;
    score.innerHTML = coinLabel(save.coins);
    tone(880+earned%8*70,1500+earned%8*70,.12);
  }
  coins = coins.filter(coin => coin.x > -40);
  const web = webs.find(web => near(web,queen,85));
  if (web) {
    stuck = 1;
    tone(300,120,.3);
    say("Grudou na teia!",1);
  }
  webs = webs.filter(other => other !== web && other.x > -80);
  progress.firstElementChild.style.width = Math.min(100,100*elapsed/flightSeconds)+"%";
  if (elapsed >= flightSeconds && !coins.length) {
    save.shopOpen = true;
    store();
    finish(`${coinText(earned)}!`,"Use as moedas para deixar a rainha ainda mais bonita.","Ir à loja",showSalon);
  }
}

function finish(heading, text, label, next) {
  show(scene,"done");
  noticeEnd = 0;
  fanfare();
  sparkle(queen.x,queen.y,60,2.2);
  overlay(heading,text,label,next);
}

function overlay(heading, text, label, next) {
  title.hidden = true;
  message.hidden = false;
  main.className = "overlay";
  message.querySelector("h2").textContent = heading;
  message.querySelector("p").textContent = text;
  go.textContent = label;
  nextStep = next;
  go.focus({preventScroll: true});
}

function pause() {
  if (mode !== "playing") return;
  show(scene,"paused");
  store();
  overlay("Pausa","","Continuar",resume);
}

function resume() {
  show(scene,"playing");
}

/* Quadro a quadro */

function update(dt) {
  clock += dt;
  if (mode === "paused") noticeEnd += dt;
  if (clock > noticeEnd) notice.textContent = "";
  for (const spark of sparks) {
    spark.life -= dt*1.5;
    spark.x += spark.vx*dt;
    spark.y += spark.vy*dt;
    spark.vy += 260*dt;
  }
  sparks = sparks.filter(spark => spark.life > 0);
  if (mode !== "playing") return;
  if (!stuck) moveQueen(dt);
  moveTeam(dt);
  if (scene === "bats") updateBats(dt);
  else updateCoins(dt);
}

function render() {
  if (scene === "title") {
    drawNight(clock);
    batColors.forEach((color,i) => {
      const angle = clock*.35+i*1.257;
      drawBat(ctx,W/2+W*.4*Math.cos(angle),H*.52+H*.2*Math.sin(angle*2),.8,color,clock+i);
    });
    drawQueen(ctx,save.look,W/2,H*.55+10*Math.sin(clock*2),Math.min(W/500,H/650,1.15),clock*.6);
  } else if (scene === "salon") {
    const {x,y,scale} = salonPlace();
    drawSalon(x,y,scale);
    drawQueen(ctx,currentLook(),x,y,scale,clock*.3);
  } else {
    if (scene === "bats") drawNight(clock);
    else {
      drawCave(travel);
      for (const web of webs) drawWeb(web.x,web.y,62,clock);
      for (const coin of coins) drawCoin(ctx,coin.x,coin.y,1.05,clock+coin.y*.01);
    }
    for (const bat of [...team].reverse()) drawBat(ctx,bat.x,bat.y,.6,bat.color,clock+bat.phase);
    for (const bat of bats) drawBat(ctx,bat.x,bat.y,.85,bat.color,clock+bat.phase,bat.vx/1600);
    drawQueen(ctx,save.look,queen.x,queen.y,queenScale,clock*1.4,queen.angle);
    if (stuck) drawWeb(queen.x,queen.y,95,clock*8);
  }
  const pen = brush(ctx);
  for (const spark of sparks) {
    ctx.globalAlpha = spark.life;
    pen.at(spark.x,spark.y,1.1,() => pen.fill(spark.color,shapes.star),spark.life*4);
  }
  ctx.globalAlpha = 1;
}

/* Controles */

nextStep = showSalon;
go.onclick = () => {
  if (window.AudioContext) audio ??= new AudioContext();
  tone(440,880,.25);
  nextStep();
};
fly.onclick = () => {
  tone(440,880,.25);
  startBats();
};
buy.onclick = buyItem;
pauseButton.onclick = pause;
sound.onclick = () => {
  sound.ariaPressed = String(sound.ariaPressed !== "true");
  tone(600,800,.15);
};
full.hidden = !document.fullscreenEnabled;
full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

function aim(event) {
  if (mode !== "playing" || !event.isPrimary) return;
  // No toque, a rainha fica acima do dedo para não sumir embaixo dele.
  const lift = event.pointerType === "mouse" ? 0 : 75;
  target = {x: event.clientX/unit, y: event.clientY/unit-lift};
}
canvas.addEventListener("pointerdown",aim);
canvas.addEventListener("pointermove",aim);

const directions = {
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
};
document.addEventListener("keydown",event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.code === "KeyP" && !event.repeat) {
    if (mode === "paused") resume();
    else pause();
  }
  const direction = directions[event.code];
  if (direction && mode === "playing") {
    event.preventDefault();
    keys.add(direction);
  }
});
document.addEventListener("keyup",event => keys.delete(directions[event.code]));
window.addEventListener("blur",() => keys.clear());
document.addEventListener("visibilitychange",() => {
  if (document.hidden) pause();
});
window.addEventListener("pagehide",store);
window.addEventListener("resize",resize);

let last = performance.now();
function frame(now) {
  update(Math.min(.05,(now-last)/1000));
  last = now;
  render();
  requestAnimationFrame(frame);
}
load();
resize();
requestAnimationFrame(frame);
