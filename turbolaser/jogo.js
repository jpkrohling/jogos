const main = document.querySelector("main");
const title = document.querySelector("h1");
const result = document.querySelector("h2");
const go = document.querySelector("#go");
const race = document.querySelector("#race");
const position = document.querySelector("#position");
const progress = document.querySelector("#progress div");
const targets = document.querySelector("#targets");
const warning = document.querySelector("#alert");
const shield = document.querySelector("#shield");
const pauseButton = document.querySelector("#pause");
const full = document.querySelector("#full");
const sound = document.querySelector("#sound");
const duration = 36;
const attackDuration = 2.5;
let state = "menu";
let clock, sprint, finishTime, nextAttack, attack, protectedCar, blockTime, shots;
let audio;

function tone(start, end, seconds, delay = 0) {
  if (!audio || sound.ariaPressed === "false") return;
  const at = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(start, at);
  osc.frequency.exponentialRampToValueAtTime(end, at + seconds);
  gain.gain.setValueAtTime(.17, at);
  gain.gain.exponentialRampToValueAtTime(.001, at + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + seconds);
}

const lanes = [-1,0,1].map((side,i) => {
  const button = document.createElement("button");
  button.ariaLabel = ["Carro da esquerda","Carro do meio","Carro da direita"][i];
  targets.append(button);
  const lane = {button, side, color: i+1};
  button.onclick = () => fire(lane);
  return lane;
});

function remaining() {
  return lanes.reduce((sum, lane) => sum + lane.count, 0);
}

function start() {
  if (window.AudioContext) audio ??= new AudioContext();
  clock = 0;
  sprint = Infinity;
  finishTime = duration;
  nextAttack = 1.5;
  attack = null;
  protectedCar = false;
  blockTime = -1;
  shots = [];
  lanes.forEach((lane,i) => {
    lane.count = 4;
    lane.arrival = -3;
    lane.color = i+1;
  });
  play();
  tone(330,880,.4);
}

function play() {
  state = "race";
  main.hidden = true;
  race.hidden = pauseButton.hidden = false;
  render();
}

function overlay(message, label, mode) {
  state = mode;
  race.hidden = pauseButton.hidden = title.hidden = true;
  main.hidden = result.hidden = false;
  main.className = "overlay";
  result.textContent = message;
  go.textContent = label;
  go.focus({preventScroll:true});
}

function pause() {
  if (state === "race") overlay("Pausa", "Continuar", "paused");
}

function fire(lane) {
  if (state !== "race" || lane.button.hidden) return;
  shots.push({x: lane.x/w, y: lane.y/h, time: clock, color: lane.color});
  tone(1300,85,.28);
  lane.count--;
  lane.arrival = Math.min(clock + 1.4, duration - 3);
  lane.color = lane.color%4 + 1;
  if (!remaining()) {
    sprint = clock;
    finishTime = Math.min(duration, clock + 3);
  }
  render();
}

function defend() {
  if (state !== "race" || protectedCar) return;
  protectedCar = true;
  tone(430,1100,.22);
  render();
}

function update(dt) {
  clock = Math.min(clock + dt, finishTime);
  const visible = lanes.filter(lane => !lane.button.hidden);
  if (clock >= nextAttack && visible.length && clock + attackDuration < finishTime) {
    const source = visible[Math.floor(Math.random()*visible.length)];
    attack = {x:source.x/w, y:source.y/h, hit:clock+attackDuration};
    nextAttack = clock + 5;
    tone(580,330,.3);
    tone(580,330,.3,.34);
  }
  if (attack && clock >= attack.hit) {
    attack = null;
    if (!protectedCar) {
      tone(280,44,.8);
      overlay("Atingido!", "De novo!", "end");
      return;
    }
    protectedCar = false;
    blockTime = clock;
    tone(550,1500,.45);
  }
  render();
  const rivalFinished = lanes.some(lane => !lane.button.hidden && lane.z >= distanceToFinish());
  if (rivalFinished || clock >= finishTime) {
    const won = !remaining();
    overlay(won ? "Você venceu!" : "Um rival venceu!", "De novo!", "end");
    if (won) [523,659,784,1047].forEach((note,i) => tone(note,note,.48,i*.14));
    else tone(330,82,.6);
  }
}

function distanceToFinish() {
  return (finishTime-clock)*speed;
}

function drawRival(lane, menu) {
  const {side, button} = lane;
  const age = clock - lane.arrival;
  if (!menu) {
    button.hidden = !lane.count || age < 0;
    if (button.hidden) return;
  }
  lane.z = menu ? (side ? .78 : 1.72) :
    (side ? .83 : 1.65) + Math.max(0, 1-age)**2 * .64 + .14*Math.sin(clock*1.6+side*2);
  const p = project(lane.z,side*.61);
  const width = p.width * .46;
  car(p.x,p.y,width,lane.color,bend/w,menu ? 0 : clock);
  lane.x = p.x;
  lane.y = p.y-width*.25;
  if (!menu) {
    button.style.left = lane.x+"px";
    button.style.top = lane.y+"px";
    button.style.width = Math.max(48,width*1.04)+"px";
    button.style.height = Math.max(48,width*.7)+"px";
  }
}

function render() {
  const menu = state === "menu";
  const time = menu ? .07 : clock;
  drawTrack(time, menu, menu ? Infinity : distanceToFinish());
  for (const lane of lanes) drawRival(lane, menu);
  const width = Math.min(w*.55, h*.41);
  const turn = bend/w;
  const player = {x:w/2, y:base-width*.25};
  if (menu) {
    for (const i of [0,2]) {
      const lane = lanes[i];
      beam({x:w/2+width*.36*lane.side,y:base-width*.4},lane,cyan);
    }
  } else {
    position.textContent = (remaining()+1)+"º";
    const fraction = clock < sprint ? clock/duration :
      1 - (1-sprint/duration)*(finishTime-clock)/(finishTime-sprint);
    progress.style.width = 100*fraction+"%";
    shield.ariaPressed = String(protectedCar);
    warning.hidden = !attack || protectedCar;
    shots = shots.filter(shot => clock-shot.time < .46);
    for (const shot of shots) {
      const t = (clock-shot.time)/.46;
      const end = {x:shot.x*w,y:shot.y*h};
      if (t < .45) beam({x:w/2+Math.sign(shot.x-.5)*width*.36,y:base-width*.4},end,cyan);
      for (let i=0; i<20; i++) {
        const d = width*(.12+t*.48)*(i%3+2)/4;
        const size = width*.07*(1-t);
        rect([cyan,"#fff578",paint[shot.color][1]][i%3],
          end.x+Math.sin(i*2.4)*d,end.y+Math.cos(i*2.4)*d,size,size);
      }
    }
  }
  car(player.x,base,width,0,turn,time);
  if (menu) return;
  if (attack) {
    const t = (attack.hit-clock)/attackDuration;
    const dx = attack.x*w-player.x;
    const dy = attack.y*h-player.y;
    const tip = {x:player.x+dx*t, y:player.y+dy*t};
    beam({x:tip.x+dx*.22,y:tip.y+dy*.22},tip,"#ff2342");
    oval("#ff243b",tip.x,tip.y,10,10);
    oval("white",tip.x,tip.y,6,6);
  }
  if (protectedCar || clock-blockTime < .4) {
    ctx.save();
    ctx.strokeStyle = cyan;
    ctx.lineWidth = 4;
    ctx.shadowColor = cyan;
    ctx.shadowBlur = 12;
    oval(clock-blockTime < .4 ? "#adffff99" : "#1ff8fe33",player.x,player.y,width*.64,width*.4);
    ctx.stroke();
    ctx.restore();
  }
}

go.onclick = () => state === "paused" ? play() : start();
pauseButton.onclick = pause;
shield.onclick = defend;
sound.onclick = () => {
  sound.ariaPressed = String(sound.ariaPressed !== "true");
  tone(600,800,.15);
};
full.hidden = !document.fullscreenEnabled;
full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
document.addEventListener("keydown", event => {
  if (event.repeat) return;
  if (event.code === "KeyP") {
    if (state === "paused") play();
    else pause();
  }
  if (event.code === "Space" && state === "race") {
    event.preventDefault();
    defend();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
window.addEventListener("resize", () => {
  resize();
  render();
});
let last = performance.now();
function frame(now) {
  if (state === "race") update(Math.min(.05,(now-last)/1000));
  last = now;
  requestAnimationFrame(frame);
}
resize();
render();
requestAnimationFrame(frame);
