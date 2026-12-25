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

function flags() {
  const capitals = {
    Brasilien: "Brasília", Deutschland: "Berlin", Japan: "Tokio", Italien: "Rom", Frankreich: "Paris",
  };
  const countries = Object.keys(capitals);
  const fly = country => `Wir fliegen nach ${country}.`;
  return countries.map(country => ({
    answer: fly(country),
    others: alternatives(countries, country).map(fly),
    picture: [[country]],
    prompt: "Wohin fliegen wir?",
    tip: `Die Hauptstadt ist ${capitals[country]}.`,
  }));
}

function colors() {
  const paints = { rote: "#f83734", gelbe: "#ffda28", grüne: "#63ce35", blaue: "#2886ff", lila: "#a153dc" };
  const actions = [
    ["Der", "Bus", "rast los", "steht still"],
    ["Der", "Fisch", "springt", "schläft"],
    ["Die", "Rakete", "startet", "landet"],
    ["Der", "Hut", "fliegt weg", "liegt da"],
    ["Der", "Apfel", "fällt", "hängt am Baum"],
  ];
  const names = shuffle(Object.keys(paints));
  return actions.map(([article, noun, verb, wrong], i) => {
    const color = names[i];
    const [other] = alternatives(names, color);
    const text = (shade, action) => `${article} ${shade} ${noun} ${action}.`;
    return {
      answer: text(color, verb),
      others: [text(other, verb), text(color, wrong)],
      picture: [[noun + "Aktion"]],
      paint: paints[color],
      tip: "Farbe und Bewegung!",
    };
  });
}

function positions() {
  return [
    {
      picture: [["FeuerSprung"]],
      answer: "Der Truck springt über das Feuer.",
      others: ["Der Truck rast ins Feuer.", "Der Truck springt über den See."],
      tip: "Wo sind die Räder?",
    },
    {
      picture: [["Bruecke"]],
      answer: "Das Boot fährt unter die Brücke.",
      others: ["Das Boot fährt am Turm vorbei.", "Das Boot fliegt über die Brücke."],
      tip: "Was ist über dem Boot?",
    },
    {
      picture: [["Baumflug"]],
      answer: "Die Drohne fliegt über den Baum.",
      others: ["Die Drohne fliegt ins Haus.", "Die Drohne fliegt unter den Baum."],
      tip: "Schau über die Blätter!",
    },
    {
      picture: [["WasserSprung"]],
      answer: "Der Ninja springt ins Wasser.",
      others: ["Der Ninja springt ins Feuer.", "Der Ninja klettert aus dem Wasser."],
      tip: "Wohin zeigt der Pfeil?",
    },
    {
      picture: [["Rennen"]],
      answer: "Der Truck rast neben dem Zug.",
      others: ["Der Truck rast neben dem Bus.", "Der Truck springt über den Zug."],
      tip: "Wer fährt neben dem Truck?",
    },
  ];
}

function rescue() {
  return [
    {
      prompt: "Von Rio nach Berlin!",
      picture: [["Rio"]],
      answer: "Die Drohne startet mit dem Pokal.",
      others: ["Die Drohne startet mit dem Ball.", "Die Drohne lässt den Pokal fallen."],
      tip: "Was trägt die Drohne?",
    },
    {
      prompt: "Sturm über dem Atlantik!",
      picture: [["Sturm"]],
      answer: "Ein Blitz trifft die Drohne.",
      others: ["Ein Blitz trifft das Boot.", "Ein Vogel packt die Drohne."],
      tip: "Was kommt aus der Wolke?",
    },
    {
      prompt: "Oh nein! Der Pokal!",
      picture: [["Sturz"]],
      answer: "Der Pokal fällt ins Meer.",
      others: ["Der Pokal fällt ins Boot.", "Der Pokal fliegt zum Mond."],
      tip: "Wo sind die Wellen?",
    },
    {
      prompt: "Hilfe naht!",
      picture: [["Rettung"]],
      answer: "Der Ninja rettet den Pokal.",
      others: ["Der Ninja rettet die Drohne.", "Ein Fisch holt den Pokal."],
      tip: "Wer hat den Pokal?",
    },
    {
      prompt: "Am Ziel in Berlin!",
      picture: [["Berlin"]],
      answer: "Der Ninja hebt den Pokal hoch.",
      others: ["Der Ninja hebt den Ball hoch.", "Der Ninja wirft den Pokal weg."],
      tip: "Was glänzt über seinem Kopf?",
    },
  ];
}

const levels = [
  { title: "Wörter", create: singleWords },
  { title: "Zahlen", create: quantities },
  { title: "Wortpaare", create: pairs },
  { title: "Flaggen", create: flags, ordered: true },
  { title: "Farben in Aktion", create: colors },
  { title: "Hindernisse", create: positions },
  { title: "Rettet den Pokal!", create: rescue, ordered: true },
];
