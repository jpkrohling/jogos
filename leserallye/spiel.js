const rounds = [
  ["Haus", "Ball", "Hut", "Bus", "Eis"],
  ["Katze", "Ente", "Blume", "Sonne", "Apfel"],
  ["Maus", "Baum", "Buch", "Fisch", "Tisch"],
];

const similar = {
  Maus: ["Haus", "Mund"],
  Baum: ["Raum", "Bauch"],
  Buch: ["Tuch", "Busch"],
  Fisch: ["Tisch", "Fuchs"],
  Tisch: ["Fisch", "Tasche"],
};

const starts = {
  Katze: "Kat", Ente: "En", Blume: "Blu", Sonne: "Son", Apfel: "Ap",
  Maus: "Ma", Baum: "Ba", Buch: "Bu", Fisch: "Fi", Tisch: "Ti",
};
const message = document.querySelector("#message");
const picture = document.querySelector("#picture");
const truck = document.querySelector(".truck");
const hint = document.querySelector("#hint");
const listen = document.querySelector("#listen");
const words = document.querySelector("#words");
const next = document.querySelector("#next");
const dialog = document.querySelector("dialog");
const full = document.querySelector("#full");
const speech = window.speechSynthesis;
let voice;
let stage;
let deck;
let index;
const review = new Set();
let moving = false;

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startRound(number) {
  stage = number;
  if (stage === 0) review.clear();
  deck = shuffle(rounds[stage] ?? [...review]);
  index = 0;
  score();
  document.querySelector("#round").textContent = rounds[stage] ? `Runde ${stage + 1}/${rounds.length}` : "Übung";
  showWord();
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

function showPicture(name) {
  picture.querySelector("use").setAttribute("href", "bilder.svg#" + name);
  picture.setAttribute("aria-label", name);
}

function showWord() {
  const word = deck[index];
  const group = rounds.find(list => list.includes(word));
  const others = similar[word] ?? shuffle(group.filter(item => item !== word)).slice(0, 2);
  const choices = shuffle([word, ...others]);
  showPicture(word);
  message.textContent = "Welches Wort passt?";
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
  const word = deck[index];
  if (button.textContent !== word) {
    review.add(word);
    message.textContent = "Versuch’s noch mal!";
    button.className = "wrong";
    button.disabled = true;
    return;
  }
  moving = true;
  message.textContent = `Richtig! ${word}`;
  hint.hidden = true;
  listen.hidden = true;
  button.className = "right";
  truck.classList.add("jump");
  index++;
  score();
  setTimeout(() => {
    truck.classList.remove("jump");
    moving = false;
    if (index < deck.length) showWord();
    else finishRound();
  }, 1550);
}

function finishRound() {
  const more = stage + 1 < rounds.length;
  const practice = stage + 1 === rounds.length && review.size > 0;
  showPicture("Pokal");
  words.hidden = true;
  message.textContent = more || practice ? "Runde geschafft!" : "Ziel erreicht!";
  next.hidden = false;
  next.textContent = more ? "Nächste Runde" : practice ? "Noch mal üben" : "Noch mal spielen";
  next.onclick = () => startRound(more || practice ? stage + 1 : 0);
}

for (const button of words.children) button.onclick = () => choose(button);
document.addEventListener("keydown", event => {
  if (dialog.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (["1", "2", "3"].includes(event.key)) choose(words.children[event.key - 1]);
});
hint.onclick = () => {
  const word = deck[index];
  message.textContent = `Es beginnt mit ${starts[word] ?? word[0]}…`;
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
    const sound = new SpeechSynthesisUtterance(deck[index]);
    sound.voice = voice;
    sound.lang = voice.lang;
    sound.rate = 0.8;
    speech.speak(sound);
  };
}
startRound(0);
