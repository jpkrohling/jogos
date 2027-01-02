// Grava no ElevenLabs as falas de licoes.js que ainda não têm arquivo.
// Uso: node gerar.mjs                         lista as falas que faltam e conta os caracteres
//      node gerar.mjs gravar [de|pt] [máximo]  grava; lê ELEVENLABS_API_KEY
import {existsSync, readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {runInNewContext} from "node:vm";

// A API não distingue pt-BR, e uma voz estrangeira puxa falas curtas para o espanhol.
const voices = {
  de: "cgSgspJ2msm6clMCkdW9", // Jessica
  pt: "GDzHdQOi6jjf8zaXhCYD", // Raquel
};

const here = new URL("./",import.meta.url);
const source = readFileSync(new URL("../licoes.js",here),"utf8");
const {allPhrases, phraseFile} = runInNewContext(`${source};({allPhrases, phraseFile})`);

const [action, only, limit = Infinity] = process.argv.slice(2);
const missing = [];
for (const lang of ["de","pt"]) {
  if (only && lang !== only) continue;
  const files = new Map();
  for (const phrase of allPhrases(lang)) {
    const file = phraseFile(lang,phrase);
    if (files.has(file) && files.get(file) !== phrase) throw new Error(`"${phrase}" e "${files.get(file)}" usam ${file}`);
    files.set(file,phrase);
  }
  for (const [file,phrase] of files) if (!existsSync(new URL(`../${file}`,here))) missing.push({lang,file,phrase});
}
const batch = missing.slice(0,Number(limit));
console.log(`${batch.length} falas, ${batch.reduce((sum,{phrase}) => sum+phrase.length,0)} caracteres`);
if (action !== "gravar") {
  for (const {file,phrase} of batch) console.log(`${file}\t${phrase}`);
  process.exit();
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error("Exporte ELEVENLABS_API_KEY antes de gravar.");
for (const lang of ["de","pt"]) mkdirSync(new URL(lang,here),{recursive: true});

async function record({lang, file, phrase}) {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voices[lang]}?output_format=mp3_44100_64`,{
    method: "POST",
    headers: {"xi-api-key": key, "Content-Type": "application/json"},
    body: JSON.stringify({text: phrase, model_id: "eleven_v4", language_code: lang}),
  });
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status} ${(await response.text()).slice(0,300)}`);
  writeFileSync(new URL(`../${file}`,here),Buffer.from(await response.arrayBuffer()));
}

// Três pedidos por vez respeitam o limite de simultaneidade dos planos menores.
const queue = batch.values();
await Promise.all(Array.from({length: 3},async () => {
  for (const item of queue) await record(item);
}));
console.log("Pronto.");
