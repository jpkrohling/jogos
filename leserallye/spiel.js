const message = document.querySelector("#message");
const picture = document.querySelector("#picture");
const hint = document.querySelector("#hint");
const listen = document.querySelector("#listen");
const words = document.querySelector("#words");
const next = document.querySelector("#next");
const dialog = document.querySelector("#instructions");
const picker = document.querySelector("#levels");
const round = document.querySelector("#round");
const full = document.querySelector("#full");
const speech = window.speechSynthesis;
let voice;
let stage;
let deck;
let index;
const review = new Set();
let moving = false;

function startGame(number) {
  review.clear();
  bolts.textContent = 0;
  startRound(number);
}

function startRound(number) {
  stage = number;
  const level = levels[stage];
  const tasks = level ? level.create() : [...review];
  deck = level?.ordered ? tasks : shuffle(tasks);
  if (level) deck = deck.slice(0, 5);
  index = 0;
  score();
  round.textContent = level ? `Stufe ${stage + 1}/${levels.length}` : "Übung";
  showTask();
}

function score() {
  const stars = document.querySelector("#stars");
  stars.setAttribute("aria-label", `${index} von ${deck.length} Sternen`);
  if (deck.length > 5) {
    stars.textContent = `★ ${index}/${deck.length}`;
    return;
  }
  stars.innerHTML = deck.map((_, i) => `
    <svg viewBox="0 0 32 32" class="${i < index ? "won" : ""}">
      <path d="M16 2L20.5 11L30 12.5L23 19.5L25 29L16 24.5L7 29L9 19.5L2 12.5L11.5 11Z" stroke-linejoin="round"/>
    </svg>`).join("");
}

function showPicture({ picture: parts, answer, paint }) {
  picture.replaceChildren();
  picture.setAttribute("aria-label", answer);
  picture.style.setProperty("--paint", paint ?? "");
  for (const [id, x = 0, y = 0, size = 100] of parts) {
    const item = document.createElementNS(picture.namespaceURI, "use");
    item.setAttribute("href", "bilder.svg#" + id);
    item.setAttribute("transform", `translate(${x} ${y}) scale(${size / 100})`);
    picture.append(item);
  }
}

function showTask() {
  const task = deck[index];
  const choices = shuffle([task.answer, ...task.others]);
  showPicture(task);
  message.textContent = task.prompt ?? "Was passt zum Bild?";
  words.className = task.answer.includes(".") ? "sentence" : task.answer.includes(" ") ? "phrase" : "";
  round.disabled = false;
  hint.hidden = false;
  words.hidden = false;
  next.hidden = true;
  listen.hidden = !voice;
  Array.from(words.children).forEach((button, i) => {
    button.textContent = choices[i];
    button.className = "";
    button.disabled = false;
  });
}

function choose(button) {
  if (moving || words.hidden || button.disabled) return;
  const task = deck[index];
  if (button.textContent !== task.answer) {
    review.add(task);
    message.textContent = "Versuch’s noch mal!";
    button.className = "wrong";
    button.disabled = true;
    return;
  }
  moving = true;
  round.disabled = true;
  message.textContent = `Richtig! ${task.answer}`;
  hint.hidden = true;
  listen.hidden = true;
  button.className = "right";
  index++;
  score();
  setTimeout(() => {
    words.hidden = true;
    race(() => {
      moving = false;
      if (index < deck.length) showTask();
      else finishRound();
    });
  }, 500);
}

function finishRound() {
  const more = stage + 1 < levels.length;
  const practice = stage + 1 === levels.length && review.size > 0;
  round.disabled = false;
  showPicture({ picture: [["Pokal"]], answer: "Pokal" });
  words.hidden = true;
  message.textContent = more || practice ? "Stufe geschafft!" : "Ziel erreicht!";
  next.hidden = false;
  next.textContent = more ? `Weiter · ${levels[stage + 1].title}` : practice ? "Noch mal üben" : "Noch mal spielen";
  next.onclick = () => more || practice ? startRound(stage + 1) : startGame(0);
}

for (const button of words.children) button.onclick = () => choose(button);
document.addEventListener("keydown", event => {
  if (dialog.open || picker.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (["1", "2", "3"].includes(event.key)) choose(words.children[event.key - 1]);
});
hint.onclick = () => {
  message.textContent = deck[index].tip;
};
document.querySelector("#help").onclick = () => dialog.showModal();
if (document.fullscreenEnabled) {
  full.hidden = false;
  full.onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };
  document.addEventListener("fullscreenchange", () => {
    full.setAttribute("aria-label", document.fullscreenElement ? "Vollbild beenden" : "Vollbild");
  });
}

function findVoice() {
  voice = speech.getVoices().find(v => v.localService && /^de(-|_|$)/i.test(v.lang));
  listen.hidden = !voice || moving || words.hidden;
}

if (speech) {
  findVoice();
  speech.addEventListener("voiceschanged", findVoice);
  listen.onclick = () => {
    speech.cancel();
    const sound = new SpeechSynthesisUtterance(deck[index].answer);
    sound.voice = voice;
    sound.lang = voice.lang;
    sound.rate = 0.8;
    speech.speak(sound);
  };
}
round.onclick = () => picker.showModal();
levels.forEach((level, i) => {
  const button = document.createElement("button");
  button.textContent = `${i + 1}. ${level.title}`;
  button.onclick = () => {
    picker.close();
    startGame(i);
  };
  document.querySelector("#options").append(button);
});
startGame(0);
