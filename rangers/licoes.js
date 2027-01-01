const texts = {
  de: {
    code: "de",
    title: "Ranger-Mission",
    courses: {read: "Lesen", write: "Schreiben", math: "Rechnen"},
    levels: {read: ["Wort","Bild","Satz"], write: ["Hase","Biene","Brille","Satz"], math: ["8 + 7","Mauer","Rätsel"]},
    find: word => `Wo steht ${word}?`,
    readWord: "Lies das Wort!",
    fits: "Was passt?",
    build: word => `Schreibe ${word}!`,
    sum: "Rechne aus!",
    wall: "Welcher Stein fehlt?",
    order: "Baue den Satz!",
    right: "Richtig!",
    jump: "Tippe und spring!",
    done: "Mission geschafft!",
    record: "Neuer Rekord!",
    lost: "Fast geschafft!",
    result: (time, best) => `${time} Sekunden\nRekord: ${best}`,
    paused: "Pause",
    again: "Noch mal!",
    resume: "Weiter",
    home: "Menü",
    level: "Stufe",
    ranger: "Ranger",
    listen: "Anhören", pause: "Pause", sound: "Ton", full: "Vollbild",
  },
  pt: {
    code: "pt-BR",
    title: "Missão Ranger",
    courses: {read: "Ler", write: "Escrever", math: "Calcular"},
    levels: {read: ["Palavra","Figura","Frase"], write: ["gato","carro","queijo","Frase"], math: ["8 + 7","Muro","Desafio"]},
    find: word => `Onde está escrito ${word}?`,
    readWord: "Leia a palavra!",
    fits: "O que combina?",
    build: word => `Escreva ${word}!`,
    sum: "Faça a conta!",
    wall: "Qual pedra falta?",
    order: "Monte a frase!",
    right: "Isso mesmo!",
    jump: "Toque para pular!",
    done: "Missão cumprida!",
    record: "Novo recorde!",
    lost: "Foi quase!",
    result: (time, best) => `${time} segundos\nRecorde: ${best}`,
    paused: "Pausa",
    again: "De novo!",
    resume: "Continuar",
    home: "Menu",
    level: "Fase",
    ranger: "Ranger",
    listen: "Ouvir", pause: "Pausar", sound: "Som", full: "Tela cheia",
  },
};

// Cada grupo junta palavras parecidas. As que têm figura viram pergunta.
const lookalikes = {
  de: [
    {Hase: "🐰", Hose: "👖", Nase: "👃"}, {Haus: "🏠", Maus: "🐭", Laus: ""}, {Hund: "🐶", Mund: "👄", Hand: "✋"},
    {Tasse: "☕", Tasche: "👜", Tanne: "🌲"}, {Fisch: "🐟", Tisch: "", Frosch: "🐸"}, {Bus: "🚌", Kuss: "", Nuss: "🌰"},
    {Topf: "🍲", Kopf: "", Knopf: ""}, {Turm: "🗼", Wurm: "🪱", Sturm: ""}, {Baum: "🌳", Raum: "", Zaun: ""},
    {Katze: "🐱", Kerze: "🕯️", Tatze: "🐾"}, {Bett: "🛏️", Brett: "", Blatt: "🍃"}, {Buch: "📕", Tuch: "", Bach: ""},
    {Schaf: "🐑", Schiff: "🚢", Schal: "🧣"},
  ],
  pt: [
    {gato: "🐱", pato: "🦆", rato: "🐭"}, {bola: "⚽", mola: "", cola: ""}, {vaca: "🐮", faca: "", foca: "🦭"},
    {mala: "🧳", sala: "", bala: "🍬"}, {pão: "🍞", mão: "✋", cão: "🐶"}, {lua: "🌙", rua: "", uva: "🍇"},
    {boca: "👄", bota: "👢", boba: ""}, {casa: "🏠", cama: "🛏️", capa: ""}, {dado: "🎲", dedo: "", fada: "🧚"},
    {sapo: "🐸", sapato: "👞", saco: ""}, {galo: "🐓", gelo: "🧊", bolo: "🎂"}, {peixe: "🐟", feixe: "", queixo: ""},
    {livro: "📕", vidro: "", litro: ""}, {ovo: "🥚", olho: "👁️", osso: "🦴"},
  ],
};

const longWords = {
  de: {
    Schlange: "🐍", Schnecke: "🐌", Schmetterling: "🦋", Spinne: "🕷️", Krokodil: "🐊", Känguru: "🦘", Elefant: "🐘", Erdbeere: "🍓", Banane: "🍌",
    Birne: "🍐", Feuerwehr: "🚒", Fahrrad: "🚲", Flugzeug: "✈️", Rakete: "🚀", Roboter: "🤖", Regenschirm: "☂️", Schlüssel: "🔑", Gitarre: "🎸", Giraffe: "🦒",
  },
  pt: {
    cobra: "🐍", caracol: "🐌", borboleta: "🦋", aranha: "🕷️", jacaré: "🐊", canguru: "🦘", elefante: "🐘", morango: "🍓", banana: "🍌",
    abacaxi: "🍍", ambulância: "🚑", bicicleta: "🚲", avião: "✈️", foguete: "🚀", robô: "🤖", "guarda-chuva": "☂️", chave: "🔑", violão: "🎸", girafa: "🦒",
  },
};

// Frase com lacuna → resposta certa, seguida de duas que não combinam.
const sentences = {
  de: {
    "Der Fisch schwimmt im _.": ["Wasser","Bett","Baum"], "Nachts scheint der _.": ["Mond","Mund","Hund"], "Die Kuh gibt _.": ["Milch","Saft","Tee"],
    "Im Winter fällt _.": ["Schnee","Suppe","Seife"], "Der Vogel baut ein _.": ["Nest","Netz","Heft"], "Mit der Nase kann ich _.": ["riechen","hören","sehen"],
    "Der Hase frisst eine _.": ["Möhre","Mütze","Möwe"], "Ich putze mir die _.": ["Zähne","Zahlen","Zäune"], "Das Feuer ist _.": ["heiß","kalt","nass"],
    "Die Schnecke ist sehr _.": ["langsam","schnell","laut"], "Der Pilot fliegt ein _.": ["Flugzeug","Fahrrad","Fenster"],
    "Nachts will ich im Bett _.": ["schlafen","schwimmen","schreiben"], "Der Bär mag süßen _.": ["Honig","Sand","Schuh"],
  },
  pt: {
    "O peixe nada na _.": ["água","cama","árvore"], "De noite brilha a _.": ["lua","rua","luva"], "A vaca dá _.": ["leite","suco","chá"],
    "O pássaro faz um _.": ["ninho","vinho","sino"], "Com o nariz eu sinto o _.": ["cheiro","som","chão"], "O coelho come _.": ["cenoura","cadeira","camisa"],
    "Eu escovo os _.": ["dentes","dedos","dados"], "O fogo é _.": ["quente","frio","molhado"], "O caracol anda bem _.": ["devagar","rápido","alto"],
    "O piloto voa de _.": ["avião","fogão","sabão"], "De noite eu vou _.": ["dormir","dormindo","cama"], "A abelha faz _.": ["mel","mal","pão"],
    "No frio eu visto o _.": ["casaco","sorvete","barco"],
  },
};

const spelling = {
  de: [
    {Hase: "🐰", Hose: "👖", Rose: "🌹", Nase: "👃", Mond: "🌙", Baum: "🌳", Hund: "🐶", Haus: "🏠", Auto: "🚗", Ball: "⚽", Ente: "🦆", Igel: "🦔"},
    {Schaf: "🐑", Schiff: "🚢", Biene: "🐝", Spinne: "🕷️", Kuchen: "🎂", Löwe: "🦁", Käse: "🧀", Stern: "⭐", Brille: "👓", Pferd: "🐴", Banane: "🍌", Rakete: "🚀", Zwiebel: "🧅", Drache: "🐉"},
  ],
  pt: [
    {gato: "🐱", bola: "⚽", casa: "🏠", sapo: "🐸", pato: "🦆", vaca: "🐮", dado: "🎲", fada: "🧚", galo: "🐓", bota: "👢", bolo: "🎂", lobo: "🐺"},
    {chave: "🔑", peixe: "🐟", queijo: "🧀", coelho: "🐰", abelha: "🐝", chuva: "🌧️", avião: "✈️", carro: "🚗", zebra: "🦓", estrela: "⭐", foguete: "🚀", girafa: "🦒", dragão: "🐉", tomate: "🍅"},
  ],
};

const riddles = {
  de: {
    "Im Bus sitzen 8 Kinder. 5 steigen ein und 3 steigen aus. Wie viele sind jetzt im Bus?": 10,
    "9 Roboter greifen an. 4 laufen weg. Dann kommen 6 neue. Wie viele sind jetzt da?": 11,
    "Du hast 10 Blitze. Du brauchst 17. Wie viele fehlen noch?": 7,
    "Ein Auto hat 4 Räder. Wie viele Räder haben 3 Autos?": 12,
    "Du hast 7 Karten. Dein Freund hat doppelt so viele. Wie viele hat er?": 14,
    "3 Ranger teilen 12 Bonbons gerecht. Wie viele bekommt jeder?": 4,
    "Du stehst auf Stufe 14. Du gehst 6 Stufen zurück. Wo bist du jetzt?": 8,
    "Ein Ranger ist 6 Jahre alt. Sein Bruder ist 4 Jahre älter. Wie alt ist der Bruder?": 10,
    "Der Turm hat 20 Steine. Erst fallen 5 herunter, dann noch 3. Wie viele bleiben?": 12,
    "Ein Ranger hat 2 Arme und 2 Beine. Wie viele Arme und Beine haben 4 Ranger?": 16,
    "Auf dem Teller liegen 15 Kekse. Nach dem Essen sind es noch 8. Wie viele wurden gegessen?": 7,
    "Die Mission beginnt um 3 Uhr und dauert 4 Stunden. Um wie viel Uhr ist sie zu Ende?": 7,
  },
  pt: {
    "No ônibus há 8 crianças. Entram 5 e saem 3. Quantas estão agora no ônibus?": 10,
    "9 robôs atacam. 4 fogem. Depois chegam mais 6. Quantos são agora?": 11,
    "Você tem 10 raios. Precisa de 17. Quantos ainda faltam?": 7,
    "Um carro tem 4 rodas. Quantas rodas têm 3 carros?": 12,
    "Você tem 7 cartas. Seu amigo tem o dobro. Quantas ele tem?": 14,
    "3 Rangers dividem 12 balas em partes iguais. Quantas cada um ganha?": 4,
    "Você está no degrau 14. Desce 6 degraus. Em que degrau está agora?": 8,
    "Um Ranger tem 6 anos. O irmão dele tem 4 anos a mais. Quantos anos tem o irmão?": 10,
    "A torre tem 20 pedras. Primeiro caem 5, depois mais 3. Quantas ficam?": 12,
    "Um Ranger tem 2 braços e 2 pernas. Quantos braços e pernas têm 4 Rangers?": 16,
    "No prato há 15 biscoitos. Depois do lanche, sobram 8. Quantos foram comidos?": 7,
    "A missão começa às 3 horas e dura 4 horas. A que horas ela termina?": 7,
  },
};

const alphabet = [..."abcdefghijklmnopqrstuvwxyz"];
const range = (from, to) => Array.from({length: to-from+1},(_,i) => from+i);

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
  const known = tricky.filter(item => pool.includes(item)).slice(0,3);
  const rest = shuffle(pool.filter(item => !known.includes(item)));
  return shuffle([...known,...rest].slice(0,amount));
}

/* Perguntas. `show` é o que aparece, `parts` é a resposta em ordem e `praise` é a fala do acerto. */

function numberTask(answer, show, say, praise) {
  const near = shuffle(range(Math.max(0,answer-3),answer+3).filter(n => n !== answer)).slice(0,3);
  return {say, praise, show, parts: [String(answer)], options: shuffle([answer,...near]).map(String)};
}

function spell(list, extras) {
  return {
    keys: lang => Object.keys(spelling[lang][list]),
    build(lang, key) {
      const extra = shuffle(alphabet.filter(letter => !key.toLowerCase().includes(letter))).slice(0,extras);
      return {say: texts[lang].build(key), praise: key, show: spelling[lang][list][key], parts: [...key], options: shuffle([...key,...extra])};
    },
  };
}

const courses = {
  read: {gates: 8, levels: [
    {
      keys: lang => lookalikes[lang].flatMap(group => Object.keys(group).filter(word => group[word])),
      build(lang, key) {
        const group = lookalikes[lang].find(words => key in words);
        return {say: texts[lang].find(key), praise: key, show: group[key], parts: [key], options: shuffle(Object.keys(group))};
      },
    },
    {
      keys: lang => Object.keys(longWords[lang]),
      build(lang, key) {
        const pictures = longWords[lang];
        const others = shuffle(Object.keys(pictures).filter(word => word !== key)).slice(0,3);
        return {say: texts[lang].readWord, praise: key, show: `<em>${key}</em>`, parts: [pictures[key]], options: shuffle([key,...others]).map(word => pictures[word])};
      },
    },
    {
      keys: lang => Object.keys(sentences[lang]),
      build(lang, key) {
        const options = sentences[lang][key];
        return {say: texts[lang].fits, praise: key.replace("_",options[0]), show: `<em>${key.replace("_","<b>____</b>")}</em>`, parts: [options[0]], options: shuffle(options)};
      },
    },
  ]},
  write: {gates: 6, levels: [
    spell(0,0),
    spell(1,0),
    spell(1,2),
    {
      afterAll: true, // só abre depois das fases anteriores
      // A maiúscula e o ponto final deixam uma só ordem possível.
      keys: lang => Object.keys(sentences[lang]),
      build(lang, key) {
        const sentence = key.replace("_",sentences[lang][key][0]);
        const parts = sentence.split(" ");
        return {say: texts[lang].order, praise: sentence, show: "", parts, options: shuffle(parts)};
      },
    },
  ]},
  math: {gates: 8, levels: [
    {
      keys: () => range(3,12).flatMap(a => range(Math.max(3,11-a),Math.min(9,20-a)).flatMap(b => [`${a} + ${b} = ?`,`${a+b} − ${b} = ?`,`${a} + ? = ${a+b}`])),
      build(lang, key) {
        const [a,b] = key.match(/\d+/g).map(Number);
        const answer = key.includes("−") ? a-b : key.endsWith("?") ? a+b : b-a;
        return numberTask(answer,`<em>${key.replace("?","<b>?</b>")}</em>`,texts[lang].sum,texts[lang].right);
      },
    },
    {
      // "2,3,1,4" é a base 2, 3 e 1 com a pedra 4 escondida, contando do topo. Cada pedra é a soma das duas de baixo.
      keys: () => range(1,7).flatMap(a => range(1,7).flatMap(b => range(1,7).filter(c => a+2*b+c <= 20).flatMap(c => range(0,5).map(hidden => [a,b,c,hidden].join())))),
      build(lang, key) {
        const [a,b,c,hidden] = key.split(",").map(Number);
        const stones = [a+2*b+c,a+b,b+c,a,b,c];
        const wall = stones.map((n,i) => i === hidden ? "<b>?</b>" : `<i>${n}</i>`).join("");
        return numberTask(stones[hidden],`<span class="stones">${wall}</span>`,texts[lang].wall,texts[lang].right);
      },
    },
    {
      keys: lang => Object.keys(riddles[lang]),
      build: (lang, key) => numberTask(riddles[lang][key],`<q>${key}</q>`,key,texts[lang].right),
    },
  ]},
};

function createTasks(lang, course, level, tricky) {
  const {keys, build} = courses[course].levels[level];
  return drawItems(keys(lang),courses[course].gates,tricky).map(key => ({key, ...build(lang,key)}));
}

/* Falas gravadas */

function phraseFile(lang, phrase) {
  const name = phrase.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().replaceAll(" ","-");
  return `vozes/${lang}/${name}.mp3`;
}

function allPhrases(lang) {
  const t = texts[lang];
  const spoken = Object.values(courses).flatMap(({levels}) => levels.flatMap(({keys, build}) => keys(lang).flatMap(key => {
    const {say, praise} = build(lang,key);
    return [say, praise];
  })));
  return new Set([t.title, t.jump, t.done, t.record, t.lost, ...spoken]);
}
