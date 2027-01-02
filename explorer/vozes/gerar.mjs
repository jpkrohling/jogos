// Grava no ElevenLabs as falas de licoes.js que ainda não têm arquivo.
// Uso: node gerar.mjs      lista as falas que faltam e conta os caracteres
//      node gerar.mjs VOZ  grava com o id de voz VOZ; lê ELEVENLABS_API_KEY
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const game = new URL("../",import.meta.url);
const source = readFileSync(new URL("licoes.js",game),"utf8");
const {allPhrases, phraseFile} = runInNewContext(`${source};({allPhrases, phraseFile})`);

const files = new Map();
for (const phrase of allPhrases()) {
  const file = phraseFile(phrase);
  if (files.has(file)) throw new Error(`"${phrase}" e "${files.get(file)}" usam ${file}`);
  files.set(file,phrase);
}
const missing = [...files].filter(([file]) => !existsSync(new URL(file,game)));
console.log(`${missing.length} falas, ${missing.reduce((sum,[,phrase]) => sum+phrase.length,0)} caracteres`);

const voice = process.argv[2];
if (!voice) {
  for (const [file,phrase] of missing) console.log(`${file}\t${phrase}`);
  process.exit();
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error("Exporte ELEVENLABS_API_KEY antes de gravar.");

async function record([file, phrase]) {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_64`,{
    method: "POST",
    headers: {"xi-api-key": key, "Content-Type": "application/json"},
    body: JSON.stringify({text: phrase, model_id: "eleven_v4", language_code: "en"}),
  });
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status} ${(await response.text()).slice(0,300)}`);
  writeFileSync(new URL(file,game),Buffer.from(await response.arrayBuffer()));
}

// Três pedidos por vez respeitam o limite de simultaneidade dos planos menores.
const queue = missing.values();
await Promise.all(Array.from({length: 3},async () => {
  for (const item of queue) await record(item);
}));
console.log("Pronto.");
