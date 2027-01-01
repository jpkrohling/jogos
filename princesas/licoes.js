const texts = {
  de: {
    code: "de",
    title: "Prinzessinnen-Rennen",
    courses: {numbers: "Zahlen", letters: "Buchstaben", words: "Wörter"},
    count: "Wie viele Edelsteine?",
    countAgain: "Zähl noch mal!",
    think: "Denk gut nach!",
    find: name => `Finde die ${name}!`,
    after: (a, b) => `${a}, ${b}, und dann?`,
    letter: (name, word) => `Finde das ${name}, wie ${word}!`,
    build: word => `Baue das Wort ${word}!`,
    not: {numbers: name => `Das ist die ${name}!`, letters: name => `Das ist das ${name}!`},
    jump: "Tippe und spring!",
    done: "Geschafft!",
    record: "Neuer Rekord!",
    result: (time, best) => `${time} Sekunden\nRekord: ${best}`,
    paused: "Pause",
    again: "Noch mal!",
    resume: "Weiter",
    home: "Menü",
    level: "Stufe",
    princess: "Prinzessin",
    listen: "Anhören", pause: "Pause", sound: "Ton", full: "Vollbild",
  },
  pt: {
    code: "pt-BR",
    title: "Corrida das Princesas",
    courses: {numbers: "Números", letters: "Letras", words: "Palavras"},
    count: "Quantas joias?",
    countAgain: "Conte de novo!",
    think: "Pense bem!",
    find: name => `Cadê o ${name}?`,
    after: (a, b) => `${a}, ${b}, e depois?`,
    letter: (name, word) => `Cadê a letra ${name}, de ${word}?`,
    build: word => `Monte a palavra ${word}!`,
    not: {numbers: name => `Esse é o ${name}!`, letters: name => `Essa é a letra ${name}!`},
    jump: "Toque para pular!",
    done: "Conseguiu!",
    record: "Novo recorde!",
    result: (time, best) => `${time} segundos\nRecorde: ${best}`,
    paused: "Pausa",
    again: "De novo!",
    resume: "Continuar",
    home: "Menu",
    level: "Fase",
    princess: "Princesa",
    listen: "Ouvir", pause: "Pausar", sound: "Som", full: "Tela cheia",
  },
};

const numberNames = {
  de: "eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig".split(" "),
  pt: "um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove vinte".split(" "),
};

// Por extenso, para a voz em português não ler as letras soltas como palavras.
const letterNames = {
  A: "á", B: "bê", C: "cê", D: "dê", E: "é", F: "éfe", G: "gê", H: "agá", I: "i", J: "jota", K: "cá", L: "éle", M: "ême",
  N: "êne", O: "ó", P: "pê", Q: "quê", R: "érre", S: "ésse", T: "tê", U: "u", V: "vê", W: "dáblio", X: "xis", Y: "ípsilon", Z: "zê",
};

const xylophone = `<svg viewBox="0 0 40 40"><g stroke="#3b1748" stroke-width="1.5"><path d="M3,12L37,17M3,30L37,25" stroke-width="3"/><path fill="#f0453f" d="M4,6h6v30H4z"/><path fill="#ffa52e" d="M12,8h6v26h-6z"/><path fill="#43bd61" d="M20,10h6v22h-6z"/><path fill="#3b9df0" d="M28,12h6v18h-6z"/></g></svg>`;

const initials = {
  de: {
    A: ["Affe","🐒"], B: ["Ball","⚽"], C: ["Computer","💻"], D: ["Dino","🦕"], E: ["Elefant","🐘"], F: ["Fisch","🐟"], G: ["Gitarre","🎸"],
    H: ["Hund","🐶"], I: ["Igel","🦔"], J: ["Jo-Jo","🪀"], K: ["Katze","🐱"], L: ["Löwe","🦁"], M: ["Maus","🐭"], N: ["Nase","👃"],
    O: ["Oktopus","🐙"], P: ["Pinguin","🐧"], Q: ["Quadrat","🟦"], R: ["Roboter","🤖"], S: ["Sonne","☀️"], T: ["Tiger","🐯"], U: ["Uhr","⌚"],
    V: ["Vogel","🐦"], W: ["Wal","🐳"], X: ["Xylofon",xylophone], Y: ["Yoga","🧘"], Z: ["Zebra","🦓"],
  },
  pt: {
    A: ["abelha","🐝"], B: ["bola","⚽"], C: ["casa","🏠"], D: ["dado","🎲"], E: ["elefante","🐘"], F: ["flor","🌸"], G: ["gato","🐱"],
    H: ["hipopótamo","🦛"], I: ["igreja","⛪"], J: ["jacaré","🐊"], K: ["kiwi","🥝"], L: ["leão","🦁"], M: ["macaco","🐒"], N: ["navio","🚢"],
    O: ["ovo","🥚"], P: ["pato","🦆"], Q: ["queijo","🧀"], R: ["rato","🐭"], S: ["sapo","🐸"], T: ["tartaruga","🐢"], U: ["uva","🍇"],
    V: ["vaca","🐮"], W: ["waffle","🧇"], X: ["xilofone",xylophone], Y: ["yoga","🧘"], Z: ["zebra","🦓"],
  },
};

const words = {
  de: [
    {Oma: "👵", Opa: "👴", Eis: "🍦", Kuh: "🐮", Hut: "🎩", Uhr: "⌚", Zug: "🚆", Bus: "🚌"},
    {Ball: "⚽", Hase: "🐰", Rose: "🌹", Mond: "🌙", Baum: "🌳", Hund: "🐶", Haus: "🏠", Auto: "🚗"},
    {Sonne: "☀️", Katze: "🐱", Apfel: "🍎", Fisch: "🐟", Tiger: "🐯", Biene: "🐝", Krone: "👑", Blume: "🌸"},
  ],
  pt: [
    {uva: "🍇", sol: "☀️", lua: "🌙", ovo: "🥚", mel: "🍯", boi: "🐂"},
    {pato: "🦆", gato: "🐱", bola: "⚽", casa: "🏠", flor: "🌸", sapo: "🐸", dado: "🎲", vaca: "🐮"},
    {coroa: "👑", livro: "📕", zebra: "🦓", peixe: "🐟", navio: "🚢", tigre: "🐯", carro: "🚗", porco: "🐷"},
  ],
};

const alphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const range = (from, to) => Array.from({length: to-from+1},(_,i) => from+i);

const courses = {
  numbers: {gates: 8, levels: ["1–5","1–10","1–20"], pools: [range(1,5),range(1,10),range(1,20)]},
  letters: {gates: 8, levels: ["A E I","B D F","A–Z"], pools: [[..."AEIOUMLS"],[..."BDFGHNPRT"],alphabet]},
  words: {gates: 5, levels: [3,4,5].map(length => "<i></i>".repeat(length))},
};

function shuffle(list) {
  const result = [...list];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

// Até três respostas erradas de corridas anteriores entram primeiro no sorteio.
function drawItems(pool, amount, tricky) {
  if (pool.length >= amount) {
    const known = tricky.filter(item => pool.includes(item)).slice(0,3);
    const rest = shuffle(pool.filter(item => !known.includes(item)));
    return shuffle([...known,...rest].slice(0,amount));
  }
  const items = [];
  while (items.length < amount) {
    const round = shuffle(pool);
    if (round[0] === items.at(-1)) round.reverse();
    items.push(...round);
  }
  return items.slice(0,amount);
}

const builders = {
  numbers(lang, level, key, i) {
    const names = numberNames[lang];
    const pool = courses.numbers.pools[level];
    const near = shuffle(pool.filter(n => n !== key && Math.abs(n-key) < 4)).slice(0,2);
    const kinds = level ? ["hear","count","after"] : ["hear","count"];
    let kind = kinds[i%kinds.length];
    if (kind === "after" && key < 3) kind = "count";
    const say = {
      hear: () => texts[lang].find(names[key-1]),
      count: () => texts[lang].count,
      after: () => texts[lang].after(names[key-3],names[key-2]),
    }[kind]();
    const retry = kind === "count" ? texts[lang].countAgain : say;
    return {kind, say, retry, answer: String(key), options: shuffle([key,...near]).map(String)};
  },
  letters(lang, level, key) {
    const [word,picture] = initials[lang][key];
    const others = shuffle(courses.letters.pools[level].filter(letter => letter !== key)).slice(0,2);
    return {kind: "letter", say: texts[lang].letter(letterName(lang,key),word), picture, answer: key, options: shuffle([key,...others])};
  },
  words(lang, level, key) {
    const answer = key.toUpperCase();
    const extra = level ? shuffle(alphabet.filter(letter => !answer.includes(letter))).slice(0,1) : [];
    return {kind: "word", say: texts[lang].build(key), picture: words[lang][level][key], answer, options: shuffle([...answer,...extra])};
  },
};

function letterName(lang, letter) {
  return lang === "pt" ? letterNames[letter] : letter;
}

function createTasks(lang, course, level, tricky) {
  const pool = course === "words" ? Object.keys(words[lang][level]) : courses[course].pools[level];
  return drawItems(pool,courses[course].gates,tricky).map((key,i) => ({key, ...builders[course](lang,level,key,i)}));
}

/* Falas gravadas */

function phraseFile(lang, phrase) {
  const name = phrase.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().replaceAll(" ","-");
  return `vozes/${lang}/${name}.mp3`;
}

function allPhrases(lang) {
  const t = texts[lang];
  const names = numberNames[lang];
  const letters = alphabet.map(letter => letterName(lang,letter));
  const spelled = words[lang].flatMap(Object.keys);
  return [
    t.title, t.jump, t.done, t.record, t.count, t.countAgain, t.think,
    ...names, ...names.map(t.find), ...names.map(t.not.numbers),
    ...names.slice(2).map((_,i) => t.after(names[i],names[i+1])),
    ...letters, ...letters.map(t.not.letters),
    ...alphabet.map((letter,i) => t.letter(letters[i],initials[lang][letter][0])),
    ...spelled, ...spelled.map(t.build),
  ];
}
