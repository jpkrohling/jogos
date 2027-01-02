// O artigo de `a` entra em frases como "We need an umbrella!".
const things = {
  umbrella: {icon: "☂️", a: "an umbrella"},
  cheese: {icon: "🧀", a: "cheese"},
  key: {icon: "🔑", a: "a key"},
  banana: {icon: "🍌", a: "a banana"},
  coat: {icon: "🧥", a: "a coat"},
  boots: {icon: "🥾", a: "boots", plural: true},
  water: {icon: "💧", a: "water"},
  flashlight: {icon: "🔦", a: "a flashlight"},
  meat: {icon: "🍖", a: "meat"},
  sled: {icon: "🛷", a: "a sled"},
  hammer: {icon: "🔨", a: "a hammer"},
  boat: {icon: "⛵", a: "a boat"},
  ladder: {icon: "🪜", a: "a ladder"},
  helicopter: {icon: "🚁", a: "a helicopter"},
  train: {icon: "🚂", a: "a train"},
  castle: {icon: "🏰", a: "a castle"},
  snail: {icon: "🐌", a: "a snail"},
  crown: {icon: "👑", a: "a crown"},
  parrot: {icon: "🦜", a: "a parrot"},
  penguin: {icon: "🐧", a: "a penguin"},
  llama: {icon: "🦙", a: "a llama"},
  camel: {icon: "🐪", a: "a camel"},
  crocodile: {icon: "🐊", a: "a crocodile"},
  giraffe: {icon: "🦒", a: "a giraffe"},
  beaver: {icon: "🦫", a: "a beaver"},
  eagle: {icon: "🦅", a: "an eagle"},
  turtle: {icon: "🐢", a: "a turtle"},
  fish: {icon: "🐟", a: "a fish"},
  panda: {icon: "🐼", a: "a panda"},
  elephant: {icon: "🐘", a: "an elephant"},
};

// `at` é longitude e latitude da capital. `block` é o obstáculo do caminho e `need` o objeto que o resolve.
const countries = {
  germany: {name: "Germany", capital: "Berlin", at: [13.4,52.5], block: "🌧️", problem: "Oh no! It is raining!", need: "umbrella", sight: "castle"},
  france: {name: "France", capital: "Paris", at: [2.3,48.9], block: "🐭", problem: "Look! The mouse is hungry!", need: "cheese", sight: "snail"},
  uk: {name: "the United Kingdom", capital: "London", at: [-.1,51.5], block: "🔒", problem: "Oh no! The door is locked!", need: "key", sight: "crown"},
  brazil: {name: "Brazil", capital: "Brasília", at: [-47.9,-15.8], block: "🐒", problem: "Look! The monkey is hungry!", need: "banana", sight: "parrot"},
  argentina: {name: "Argentina", capital: "Buenos Aires", at: [-58.4,-34.6], block: "🥶", problem: "Brrr! It is very cold!", need: "coat", sight: "penguin"},
  chile: {name: "Chile", capital: "Santiago", at: [-70.7,-33.4], block: "⛰️", problem: "Wow! A big mountain! Let's climb!", need: "boots", sight: "llama"},
  morocco: {name: "Morocco", capital: "Rabat", at: [-6.8,34], block: "🥵", problem: "Phew! It is so hot! I am thirsty!", need: "water", sight: "camel"},
  egypt: {name: "Egypt", capital: "Cairo", at: [31.2,30], block: "🌑", problem: "Oh no! It is very dark!", need: "flashlight", sight: "crocodile"},
  kenya: {name: "Kenya", capital: "Nairobi", at: [36.8,-1.3], block: "🦁", problem: "Careful! The lion is hungry!", need: "meat", sight: "giraffe"},
  canada: {name: "Canada", capital: "Ottawa", at: [-75.7,45.4], block: "❄️", problem: "Wow! So much snow!", need: "sled", sight: "beaver"},
  usa: {name: "the United States", capital: "Washington", at: [-77,38.9], block: "🚧", problem: "Oh no! The bridge is broken!", need: "hammer", sight: "eagle"},
  jamaica: {name: "Jamaica", capital: "Kingston", at: [-76.8,18], block: "🌊", problem: "Look! The big blue sea!", need: "boat", sight: "fish"},
  japan: {name: "Japan", capital: "Tokyo", at: [139.7,35.7], block: "🧱", problem: "Oh no! The wall is too high!", need: "ladder", sight: "turtle"},
  china: {name: "China", capital: "Beijing", at: [116.4,39.9], block: "☁️", problem: "Let's fly over the clouds!", need: "helicopter", sight: "panda"},
  india: {name: "India", capital: "New Delhi", at: [77.2,28.6], block: "🛤️", problem: "The road is very long!", need: "train", sight: "elephant"},
};

const trips = {
  europe: {name: "Europe", stops: ["germany","france","uk"]},
  south: {name: "South America", stops: ["brazil","argentina","chile"]},
  africa: {name: "Africa", stops: ["morocco","egypt","kenya"]},
  north: {name: "North America", stops: ["canada","usa","jamaica"]},
  asia: {name: "Asia", stops: ["japan","china","india"]},
};
const continentNames = {...Object.fromEntries(Object.entries(trips).map(([id,{name}]) => [id,name])), australia: "Australia"};
const tripOf = country => Object.keys(trips).find(id => trips[id].stops.includes(country));

const capitalize = text => text[0].toUpperCase()+text.slice(1);

const phrases = {
  challenge: "The big challenge!",
  letsGo: "Let's go!",
  sayIt: "Say it with me!",
  great: "Great!",
  yes: "Yes! That's right!",
  chest: "Look! A treasure chest! Let's open it!",
  tripDone: "Hooray! You found the treasure!",
  challengeDone: "Hooray! You are a great explorer!",
  start: name => `Let's go to ${name}!`,
  name: name => `${capitalize(name)}!`,
  whereIs: name => `Where is ${name}?`,
  continent: name => `This is ${name}.`,
  isIn: (country, continent) => `${capitalize(country)} is in ${continent}!`,
  need: a => `We need ${a}!`,
  thing: ({a, plural}) => `${plural ? "These are" : "This is"} ${a}.`,
  canYouSee: a => `Can you see ${a}?`,
  findFlag: name => `Find the flag of ${name}!`,
  flag: name => `This is the flag of ${name}.`,
  which: "Which country is this?",
  welcome: name => `Welcome to ${name}!`,
  capitalOf: name => `What is the capital of ${name}?`,
  capital: ({capital, name}) => `${capital} is the capital of ${name}!`,
};

function shuffle(list) {
  const result = [...list];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

const pick = (list, amount) => shuffle(list).slice(0,amount);

/* Perguntas. `say` é a pergunta, `praise` é a fala do acerto e `miss` diz o que a criança tocou.
   `label` só aparece depois de um erro ou sem som. `read` é a opção lida em voz alta. */

function thingQuestion(id, key, rest) {
  const others = pick(Object.keys(countries).filter(other => other !== id).map(other => countries[other][key]),3);
  return {
    ...rest, answer: countries[id][key],
    options: [countries[id][key],...others].map(thing => ({id: thing, show: things[thing].icon, label: things[thing].a, miss: phrases.thing(things[thing])})),
  };
}

function itemQuestion(id) {
  const {problem, need, block} = countries[id];
  const {a} = things[need];
  return thingQuestion(id,"need",{kind: "item", country: id, block, text: `${problem}<br>${phrases.need(`<b>${a}</b>`)}`, say: [problem,phrases.need(a)], praise: [phrases.yes]});
}

function sightQuestion(id) {
  const {a} = things[countries[id].sight];
  return thingQuestion(id,"sight",{kind: "sight", country: id, text: phrases.canYouSee(`<b>${a}</b>`), say: [phrases.canYouSee(a)], praise: [phrases.thing(things[countries[id].sight])]});
}

function flagQuestion(id) {
  const stops = trips[tripOf(id)].stops;
  const {name} = countries[id];
  const other = pick(Object.keys(countries).filter(country => !stops.includes(country)),1);
  return {
    kind: "flag", country: id, answer: id, text: phrases.findFlag(`<b>${name}</b>`), say: [phrases.findFlag(name)], praise: [phrases.flag(name)],
    options: [...stops,...other].map(country => ({id: country, show: flagSVG(country), label: countries[country].name, miss: phrases.flag(countries[country].name)})),
  };
}

function capitalQuestion(id) {
  const {name} = countries[id];
  return {
    kind: "capital", country: id, answer: id, text: phrases.capitalOf(`<b>${name}</b>`), picture: flagSVG(id), say: [phrases.capitalOf(name)], praise: [phrases.capital(countries[id])],
    options: trips[tripOf(id)].stops.map(country => ({id: country, show: countries[country].capital, label: countries[country].name, read: phrases.name(countries[country].capital), miss: phrases.capital(countries[country])})),
  };
}

function whichQuestion(id) {
  const others = pick(Object.keys(countries).filter(country => country !== id),2);
  return {
    kind: "which", country: id, answer: id, text: phrases.which, picture: flagSVG(id), say: [phrases.which], praise: [phrases.flag(countries[id].name)],
    options: [id,...others].map(country => ({id: country, show: countries[country].name, label: flagSVG(country), read: phrases.name(countries[country].name), miss: phrases.flag(countries[country].name)})),
  };
}

function mapQuestion(answer, name, praise, country) {
  return {
    kind: "map", country, answer, text: phrases.whereIs(`<b>${name}</b>`), picture: country ? flagSVG(country) : "", say: [phrases.whereIs(name)], praise: [praise],
    options: Object.entries(continentNames).map(([id,continent]) => ({id, miss: phrases.continent(continent)})),
  };
}

const continentQuestion = id => mapQuestion(id,trips[id].name,phrases.continent(trips[id].name));
function whereQuestion(id) {
  const trip = tripOf(id);
  return mapQuestion(trip,countries[id].name,phrases.isIn(countries[id].name,trips[trip].name),id);
}

function tripSteps(trip) {
  const {stops} = trips[trip];
  return [
    continentQuestion(trip),
    {kind: "intro", trip},
    ...stops.flatMap(id => [itemQuestion(id),flagQuestion(id),{kind: "welcome", country: id},sightQuestion(id),{kind: "fact", country: id}]),
    {kind: "chest"},
    ...shuffle(stops).map(id => ({...capitalQuestion(id), chest: true})),
  ];
}

function challengeSteps() {
  const kinds = [flagQuestion,whichQuestion,capitalQuestion,whereQuestion];
  return pick(Object.keys(countries),12).map((id,i) => kinds[i%kinds.length](id));
}

/* Voz */

const phraseFile = phrase => `vozes/${phrase.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().replaceAll(" ","-")}.mp3`;

function allPhrases() {
  return [...new Set([
    ...Object.values(phrases).filter(phrase => typeof phrase === "string"),
    ...Object.values(continentNames).flatMap(name => [phrases.whereIs(name),phrases.continent(name)]),
    ...Object.values(trips).map(({name}) => phrases.start(name)),
    ...Object.values(things).map(phrases.thing),
    ...Object.entries(countries).flatMap(([id,country]) => [
      country.problem, phrases.need(things[country.need].a), phrases.canYouSee(things[country.sight].a),
      phrases.name(country.name), phrases.name(country.capital), phrases.whereIs(country.name), phrases.isIn(country.name,trips[tripOf(id)].name),
      phrases.findFlag(country.name), phrases.flag(country.name), phrases.welcome(country.name), phrases.capitalOf(country.name), phrases.capital(country),
    ]),
  ])];
}
