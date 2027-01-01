const rangers = [
  {id: "fogo", suit: "#e8322f", dark: "#a81c24", trim: "#ffd95e", crest: `<path d="M-6,-150Q-14,-166 2,-172Q0,-162 12,-164Q20,-156 12,-146Z"/>`},
  {id: "onda", suit: "#2b6ff0", dark: "#1a489f", trim: "#bff0ff", crest: `<path d="M-34,-132Q-30,-168 14,-166Q-4,-158 4,-146Z"/>`},
  {id: "sol", suit: "#f9b916", dark: "#c27f00", trim: "#fff6cf", crest: `<path d="M-24,-142L-26,-164L-10,-152L0,-172L10,-152L26,-164L24,-142Z"/>`},
  {id: "folha", suit: "#25a650", dark: "#14713a", trim: "#d9ff8a", crest: `<path d="M-20,-142Q-38,-156 -34,-170Q-10,-168 -4,-148ZM20,-142Q38,-156 34,-170Q10,-168 4,-148Z"/>`},
  {id: "flor", suit: "#ec4fa0", dark: "#ac2870", trim: "#ffe0ee", crest: `<circle cx="-16" cy="-150" r="10"/><circle cx="16" cy="-150" r="10"/><circle cx="0" cy="-157" r="12"/>`},
  {id: "noite", suit: "#454b68", dark: "#262a40", trim: "#9fe8ff", crest: `<path d="M-32,-126L-36,-164L-12,-144ZM32,-126L36,-164L12,-144Z"/>`},
];

// Origem no chão, entre os pés.
function drawRanger({suit, dark, trim, crest}) {
  return `<svg class="ranger" viewBox="-92 -176 172 184" aria-hidden="true">
    <g stroke="#14193a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path class="scarf" d="M-8,-74Q-34,-88 -52,-70Q-66,-58 -86,-68Q-76,-48 -60,-46Q-36,-46 -8,-62Z" fill="${trim}"/>
      <g class="leg"><path d="M-10,-34V-8" stroke-width="22"/><path d="M-10,-34V-8" stroke="${suit}" stroke-width="14"/><path d="M-21,0V-13H0Q9,-10 8,0Z" fill="${trim}"/></g>
      <g class="leg other"><path d="M11,-34V-8" stroke-width="22"/><path d="M11,-34V-8" stroke="${suit}" stroke-width="14"/><path d="M0,0V-13H21Q30,-10 29,0Z" fill="${trim}"/></g>
      <path d="M-18,-58Q-36,-50 -32,-34" fill="none" stroke-width="19"/><path d="M-18,-58Q-36,-50 -32,-34" fill="none" stroke="${suit}" stroke-width="11"/><circle cx="-32" cy="-32" r="9" fill="${trim}"/>
      <path d="M-23,-72H23L20,-28H-20Z" fill="${suit}"/>
      <path d="M-23,-72L0,-48L23,-72Z" fill="${trim}"/>
      <path d="M-21,-38H21L20,-28H-20Z" fill="${dark}"/><circle cx="0" cy="-33" r="7" fill="#ffc93c"/>
      <path d="M18,-58H44" stroke-width="19"/><path d="M18,-58H44" stroke="${suit}" stroke-width="11"/>
      <path d="M44,-69H60V-64H70V-53H60V-47H44Z" fill="${trim}"/>
      <g fill="${trim}">${crest}</g>
      <path d="M-38,-106Q-38,-148 0,-148Q38,-148 38,-106Q38,-70 0,-70Q-38,-70 -38,-106Z" fill="${suit}"/>
      <path d="M-20,-119Q8,-128 38,-117Q42,-98 30,-93Q6,-88 -16,-94Q-26,-104 -20,-119Z" fill="#14193a"/>
      <path d="M0,-82H22" stroke="${trim}" stroke-width="6"/>
    </g>
    <path d="M-12,-113Q4,-118 14,-117L8,-105Q-4,-104 -13,-102Z" fill="#8fe6ff" opacity=".85"/><path d="M21,-116L27,-116L21,-106L15,-106Z" fill="#8fe6ff" opacity=".85"/>
  </svg>`;
}

const boltSVG = `<svg class="bolt" viewBox="-14 -16 28 32" aria-hidden="true"><path d="M3,-14L-10,3H-2L-4,14L10,-4H2Z" fill="#ffd631" stroke="#14193a" stroke-width="2.6" stroke-linejoin="round"/></svg>`;

const robotSVG = `<svg viewBox="0 0 200 220" aria-hidden="true"><g stroke="#14193a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M100,30V10" /><circle cx="100" cy="10" r="7" fill="#ff5a4f"/>
  <path d="M62,180V212H92V180M108,180V212H138V180" fill="#5d6685"/>
  <path d="M52,96Q22,98 20,128M148,96Q178,98 180,128" fill="none" stroke-width="20"/><path d="M52,96Q22,98 20,128M148,96Q178,98 180,128" fill="none" stroke="#8d97b8" stroke-width="11"/>
  <rect x="48" y="84" width="104" height="100" rx="14" fill="var(--robot)"/>
  <path d="M56,42Q56,28 70,28H130Q144,28 144,42V82H56Z" fill="var(--robot)"/>
  <path d="M66,46L94,54V64H70ZM134,46L106,54V64H130Z" fill="#fff36b"/>
  <path d="M76,74H124" stroke-width="6" stroke-dasharray="1 10"/></g></svg>`;

// O robô gigante dos heróis espera no fim da corrida.
const megaSVG = `<svg viewBox="0 0 320 320" aria-hidden="true"><g stroke="#14193a" stroke-width="5" stroke-linejoin="round">
  <path d="M96,210H152V318H84V282ZM168,210H224L236,282V318H168Z" fill="#2b6ff0"/><path d="M78,290H152V318H78ZM168,290H242V318H168Z" fill="#f9b916"/>
  <path d="M30,112H84V210H42ZM236,112H290L278,210H236Z" fill="#25a650"/><path d="M36,204H84V240H36ZM236,204H284V240H236Z" fill="#eef3ff"/>
  <path d="M84,96H236L220,216H100Z" fill="#e8322f"/><path d="M112,108H208L160,172Z" fill="#f9b916"/><path d="M104,194H216V216H104Z" fill="#eef3ff"/>
  <path d="M18,80H92V122H18ZM228,80H302V122H228Z" fill="#eef3ff"/>
  <path d="M116,44Q116,22 160,22Q204,22 204,44V96H116Z" fill="#2b6ff0"/><path d="M116,40L92,4L138,24ZM204,40L228,4L182,24ZM148,24L160,0L172,24Z" fill="#f9b916"/>
  <path d="M126,50H194V68L160,76L126,68Z" fill="#14193a"/><path d="M134,55L154,60V66L136,63ZM186,55L166,60V66L184,63Z" fill="#9ff6ff" stroke="none"/><path d="M138,82H182V96H138Z" fill="#eef3ff"/></g></svg>`;
