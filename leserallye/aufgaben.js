const nouns = [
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

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function alternatives(items, item) {
  return shuffle(items.filter(value => value !== item)).slice(0, 2);
}

function singleWords() {
  return nouns.flatMap(group => group.map(word => ({
    answer: word,
    others: similar[word] ?? alternatives(group, word),
    picture: [[word]],
    tip: `Es beginnt mit ${starts[word] ?? word[0]}…`,
  })));
}

function describe(noun, nouns, detail, details, text) {
  const [first, second] = alternatives(details, detail);
  const [extra] = alternatives(nouns, noun);
  return {
    answer: text(noun, detail),
    others: [text(noun, first), Math.random() < 0.7 ? text(extra, detail) : text(noun, second)],
  };
}

function quantities() {
  const plurals = { Ball: "Bälle", Apfel: "Äpfel", Ente: "Enten", Blume: "Blumen", Fisch: "Fische" };
  const layouts = {
    zwei: [[0, 25], [50, 25]],
    drei: [[25, 0], [0, 50], [50, 50]],
    vier: [[0, 0], [50, 0], [0, 50], [50, 50]],
  };
  const numbers = shuffle(["zwei", "drei", "vier", "zwei", "drei"]);
  return Object.entries(plurals).map(([id, noun], i) => {
    const number = numbers[i];
    return {
      ...describe(noun, Object.values(plurals), number, Object.keys(layouts),
        (thing, count) => `${count} ${thing}`),
      picture: layouts[number].map(([x, y]) => [id, x, y, 50]),
      tip: "Zähle die Bilder!",
    };
  });
}

function pairs() {
  const items = shuffle(nouns.flat());
  return items.slice(0, 5).map((left, i) => {
    const right = items[i + 5];
    return {
      ...describe(left, items.slice(0, 5), right, items.slice(5),
        (a, b) => `${a} und ${b}`),
      picture: [[left, 0, 3, 51], [right, 49, 43, 51]],
      tip: "Lies auch nach „und“!",
    };
  });
}

function colors() {
  const paints = { rot: "#f83734", gelb: "#ffda28", grün: "#63ce35", blau: "#2886ff", lila: "#a153dc" };
  const subjects = ["Der Bus", "Die Blume", "Der Hut", "Der Fisch", "Der Apfel"];
  const names = shuffle(Object.keys(paints));
  return subjects.map((subject, i) => {
    const color = names[i];
    return {
      ...describe(subject, subjects, color, names,
        (thing, name) => `${thing} ist ${name}.`),
      picture: [[subject.split(" ")[1]]],
      paint: paints[color],
      tip: "Welche Farbe siehst du?",
    };
  });
}

function positions() {
  const layouts = {
    auf: [[1, 21, 98], [30, 0, 40]],
    unter: [[1, 5, 98], [31, 56, 38]],
    neben: [[38, 29, 62], [0, 44, 38]],
  };
  const subjects = ["Der Ball", "Der Apfel", "Das Buch", "Der Hut", "Der Fisch"];
  const places = shuffle(["auf", "unter", "neben", "auf", "unter"]);
  return subjects.map((subject, i) => {
    const place = places[i];
    const [table, item] = layouts[place];
    return {
      ...describe(subject, subjects, place, Object.keys(layouts),
        (thing, position) => `${thing} liegt ${position} dem Tisch.`),
      picture: [["Tisch", ...table], [subject.split(" ")[1], ...item]],
      tip: "Auf, unter oder neben?",
    };
  });
}

const levels = [
  { title: "Wörter", create: singleWords },
  { title: "Zahlen", create: quantities },
  { title: "Wortpaare", create: pairs },
  { title: "Farben", create: colors },
  { title: "Wo liegt was?", create: positions },
];
