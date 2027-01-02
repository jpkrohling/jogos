/* Bandeiras, todas na proporção 3:2 */

function star(x, y, size, fill, turn = 0) {
  const points = Array.from({length: 10},(_,i) => {
    const angle = (turn-90+i*36)*Math.PI/180;
    const radius = i%2 ? size*.382 : size;
    return `${(x+radius*Math.cos(angle)).toFixed(2)},${(y+radius*Math.sin(angle)).toFixed(2)}`;
  });
  return `<path d="M${points.join("L")}Z" fill="${fill}"/>`;
}

const bars = (...colors) => colors.map((color,i) => `<path fill="${color}" d="M0,${20*i/colors.length}H30V20H0Z"/>`).join("");
const spokes = (amount, draw) => Array.from({length: amount},(_,i) => `<g transform="rotate(${360*i/amount})">${draw}</g>`).join("");

const flags = {
  germany: bars("#1d1d1b","#dd1f26","#ffce00"),
  france: `<path fill="#1f3f9a" d="M0,0H10V20H0Z"/><path fill="#fff" d="M10,0H20V20H10Z"/><path fill="#e1303a" d="M20,0H30V20H20Z"/>`,
  uk: `<svg viewBox="0 0 60 30" width="30" height="20" preserveAspectRatio="none"><path fill="#1b2f6e" d="M0,0H60V30H0Z"/>
    <path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/>
    <path fill="#cf1b32" d="M0,0L30,15V17.24L0,2.24ZM60,30L30,15V12.76L60,27.76ZM60,0L30,15V12.76L55.5,0ZM0,30L30,15V17.24L4.5,30Z"/>
    <path d="M30,0V30M0,15H60" stroke="#fff" stroke-width="10"/><path d="M30,0V30M0,15H60" stroke="#cf1b32" stroke-width="6"/></svg>`,
  brazil: `<path fill="#119b46" d="M0,0H30V20H0Z"/><path fill="#ffdf2b" d="M15,1.7L27.5,10L15,18.3L2.5,10Z"/><circle cx="15" cy="10" r="5" fill="#233a8f"/>
    <path d="M10.3,9Q15.6,8.3 19.6,12" fill="none" stroke="#fff" stroke-width="1"/>${[[12,11.5],[13.6,13],[15.2,12],[16.6,13.3],[15,14],[17.4,8]].map(([x,y]) => star(x,y,.5,"#fff")).join("")}`,
  argentina: `${bars("#75b5e5","#fff","#75b5e5")}<g transform="translate(15 10)">${spokes(16,`<path d="M-.3,0L0,-3L.3,0Z" fill="#f4b32e"/>`)}<circle r="1.5" fill="#f4b32e" stroke="#94591b" stroke-width=".2"/></g>`,
  chile: `${bars("#fff","#d62b2a")}<path fill="#1d4296" d="M0,0H10V10H0Z"/>${star(5,5,2.6,"#fff")}`,
  morocco: `<path fill="#c1272d" d="M0,0H30V20H0Z"/><path d="M15,5.4L17.7,13.72L10.62,8.58H19.38L12.3,13.72Z" fill="none" stroke="#006233" stroke-width=".9" stroke-linejoin="round"/>`,
  egypt: `${bars("#ce2029","#fff","#1d1d1b")}<path fill="#c8982b" d="M15,7.2Q16,7 16.2,7.8L15.8,8.3L18,7.8V11.4L16.4,12L17,13H13L13.6,12L12,11.4V7.8L14.3,8.3Q14,7.3 15,7.2Z"/><path fill="#fff" d="M14.4,9.2H15.6V11Q15,11.6 14.4,11Z"/>`,
  kenya: `<path fill="#1d1d1b" d="M0,0H30V6H0Z"/><path fill="#fff" d="M0,6H30V14H0Z"/><path fill="#b8232f" d="M0,7H30V13H0Z"/><path fill="#15652f" d="M0,14H30V20H0Z"/>
    <path d="M10.5,17L19.5,3M19.5,17L10.5,3" stroke="#fff" stroke-width=".7"/><path d="M15,3.6Q18.6,10 15,16.4Q11.4,10 15,3.6Z" fill="#b8232f"/><path d="M13.5,7Q14.4,10 13.5,13Q12.6,10 13.5,7ZM16.5,7Q15.6,10 16.5,13Q17.4,10 16.5,7Z" fill="#1d1d1b"/><path d="M15,8L15.7,10L15,12L14.3,10Z" fill="#fff"/>`,
  canada: `<path fill="#fff" d="M0,0H30V20H0Z"/><path fill="#d8202f" d="M0,0H7.5V20H0ZM22.5,0H30V20H22.5Z"/>
    <path transform="translate(15 10) scale(.0036)" fill="#d8202f" d="M-90,2030L-45,1167A95,95 0 0 0 -156,1069L-1015,1220L-899,900A65,65 0 0 0 -919,827L-1860,65L-1648,-34A65,65 0 0 0 -1614,-113L-1800,-685L-1258,-570A65,65 0 0 0 -1185,-608L-1080,-855L-657,-401A65,65 0 0 0 -546,-458L-750,-1510L-423,-1321A65,65 0 0 0 -332,-1348L0,-2000L332,-1348A65,65 0 0 0 423,-1321L750,-1510L546,-458A65,65 0 0 0 657,-401L1080,-855L1185,-608A65,65 0 0 0 1258,-570L1800,-685L1614,-113A65,65 0 0 0 1648,-34L1860,65L919,827A65,65 0 0 0 899,900L1015,1220L156,1069A95,95 0 0 0 45,1167L90,2030Z"/>`,
  usa: `${bars(...Array.from({length: 13},(_,i) => i%2 ? "#fff" : "#b9263a"))}<path fill="#2f3568" d="M0,0H12.5V10.77H0Z"/>
    ${Array.from({length: 9},(_,row) => Array.from({length: row%2 ? 5 : 6},(_,i) => star(1.05+(row%2)*1.04+i*2.08,1.1+row*1.07,.55,"#fff")).join("")).join("")}`,
  jamaica: `<path fill="#129a48" d="M0,0H30V20H0Z"/><path fill="#1d1d1b" d="M0,0L15,10L0,20ZM30,0L15,10L30,20Z"/><path d="M0,0L30,20M30,0L0,20" stroke="#ffd21f" stroke-width="3.4"/>`,
  japan: `<path fill="#fff" d="M0,0H30V20H0Z"/><circle cx="15" cy="10" r="6" fill="#c5102f"/>`,
  china: `<path fill="#e32720" d="M0,0H30V20H0Z"/>${star(5,5,3,"#ffe11f")}${star(10,2,1,"#ffe11f",23)}${star(12,4,1,"#ffe11f",46)}${star(12,7,1,"#ffe11f",70)}${star(10,9,1,"#ffe11f",20)}`,
  india: `${bars("#ff9a35","#fff","#138a32")}<g transform="translate(15 10)" stroke="#1a2a80">${spokes(24,`<path d="M0,0V-2.5" stroke-width=".2"/>`)}<circle r="2.6" fill="none" stroke-width=".45"/></g>`,
};

const flagSVG = id => `<svg class="banner" viewBox="0 0 30 20" aria-hidden="true">${flags[id]}</svg>`;

/* Mapa. Cada lista é um contorno simplificado em longitude e latitude. */

const land = {
  north: [
    [-168,66,-156,71,-130,70,-115,68,-95,68,-92,72,-82,68,-86,66,-94,60,-92,57,-85,55,-80,51,-78,56,-77,62,-70,61,-64,59,-56,52,-60,47,-65,44,-70,43,-74,40,-76,35,-81,31,-80,25,-82,28,-84,30,-90,29,-97,27,-97,22,-94,18,-90,21,-87,21,-88,16,-83,15,-83,10,-79,9,-82,8,-86,11,-92,14,-97,16,-105,20,-106,23,-112,30,-110,23,-115,29,-117,33,-121,35,-124,40,-124,48,-130,54,-140,60,-150,60,-158,57,-163,55,-158,59,-165,62],
    [-68,76,-60,79,-30,80,-20,75,-24,70,-40,65,-44,60,-51,64,-54,70,-58,75],
    [-120,76,-90,78,-65,70,-72,66,-85,72,-118,71], [-84,22,-78,22.5,-74,20,-78,20], [-78.4,18.5,-76,18.3,-76.5,17.6,-78,17.8], [-73,20,-69,19.5,-69,18,-74,18.3],
  ],
  south: [[-78,8,-72,12,-62,10.5,-52,5,-50,0,-44,-2.5,-35,-6,-35,-9,-39,-14,-40,-21,-48,-26,-53,-33,-57,-36,-62,-39,-65,-43,-67,-47,-69,-51,-66,-55,-72,-54,-75,-48,-73,-38,-71,-30,-70,-18,-76,-14,-81,-6,-80,-2,-77,3]],
  africa: [
    [-6,35.5,3,37,10,37,11,33.5,20,31,25,32,32,31,34,27.5,37,21,43,12,51,12,48,5,41,-2,39,-7,41,-15,35,-20,35,-25,30,-31,25,-34,18,-34,15,-27,12,-17,13,-9,9,-1,9,4,4,6,-4,5,-8,4.5,-13,8,-17,14,-16,21,-13,27.5,-9,32],
    [49,-12,50,-16,47,-25,44,-25,44,-17],
  ],
  europe: [
    [-9,43,-9,37,-5,36,0,38.5,3,42,8,44,11,42.5,16,38,18,40,13,44,14,45.5,19,42,22,37,24,38,23,40.5,28,41,28,44,31,46,37,46,41,43,48,42,48,46,52,51,59,52,60,60,66,68,55,68,44,66,40,66,41,67,30,70,25,71,15,68,5,62,6,58,11,59,13,55.5,17,57,18,61,22,65.5,25,65,21,61,28,60,24,58,21,56,19,54.5,11,54,10,57,8,57,8,54,3,51.5,-2,49.5,-5,48.5,-1,46,-2,43.5],
    [-5,50,1,51,1.5,52.5,0,53.5,-2,56,-3,58.5,-6,57,-3,54,-5,52], [-10,52,-6,52,-6,55,-10,54], [-24,65.5,-15,66.5,-14,64.5,-22,63.5],
  ],
  asia: [
    [28,41,27,37,36,36,35,31,34.5,28,39,21,43,13,52,16,59,22,56,26,51,25,48,30,51,28,57,26,66,25,72,20,77,8,80,14,87,21,92,22,94,16,98,16,98,9,103,1.5,104,2,100,13,105,9,109,12,106,19,110,21,117,23,122,30,119,35,122,37,118,39,121,40.5,125,39.5,126,34.5,129,36,128,40,135,43,140,48,140,53,136,54.5,143,59,155,59,156,51,163,58,170,60,179,63,179,69,160,70,140,73,113,74,104,77.5,80,73,72,72,66,68,60,60,59,52,52,51,48,46,48,42,41,42,35,42],
    [130,31,135,33.5,140,35,142,39,141,41,145,43,142,45.5,140,42,139,38,133,35.5], [95,5.5,106,-6,103,-5,97,2], [109,2,117,7,118,1,115,-4,110,-3], [105,-6.5,114,-8,106,-7.5], [120,18,122,18,126,7,122,8], [80,9,82,7,80,6],
  ],
  australia: [
    [114,-22,122,-18,130,-12,137,-12,136,-16,141,-17,142.5,-11,146,-19,153,-26,150,-37,144,-38.5,138,-35,131,-31.5,123,-34,115,-34.5], [145,-41,148,-41,147,-43.5],
    [131,-1,141,-3,150,-10,138,-8], [173,-35,178,-38,175,-41.5], [173,-41,171,-46,167,-46],
  ],
};
const mapStretch = 1.25; // deixa os países do norte menos achatados
const mapY = latitude => -latitude*mapStretch;
// x, y, largura e altura de cada recorte do mapa
const views = {
  world: [-172,-100,354,172],
  europe: [-26,-82,70,42],
  south: [-100,-16,82,88],
  africa: [-32,-50,98,96],
  north: [-136,-82,98,72],
  asia: [58,-76,98,76],
};

const outline = points => points.reduce((path,value,i) => path+(i%2 ? `,${mapY(value)}` : `${i ? "L" : "M"}${value}`),"")+"Z";
const mapSVG = `<svg viewBox="${views.world.join(" ")}">${Object.entries(land).map(([id,shapes]) => `<path class="land" data-id="${id}" d="${shapes.map(outline).join("")}"/>`).join("")}<g id="pins"></g></svg>`;

/* Personagens. A origem do explorador fica no chão, entre os pés. */

const explorers = [
  {id: "green", shirt: "#3fae5a", pack: "#e8582f", skin: "#f6c79b", hair: "#7a4522", hat: "#e0b364"},
  {id: "blue", shirt: "#2b78e4", pack: "#ffb629", skin: "#c98a5b", hair: "#2a1b16", hat: "#f0dfb4"},
  {id: "red", shirt: "#e23e3e", pack: "#2b9fb8", skin: "#ffdcb8", hair: "#e9a93a", hat: "#a8764a"},
  {id: "yellow", shirt: "#f6c02c", pack: "#8a55d0", skin: "#8b5a3c", hair: "#1e1512", hat: "#6fa352"},
];

const explorerSVG = ({shirt, pack, skin, hair, hat}) => `<svg class="explorer" viewBox="-62 -180 124 186" aria-hidden="true">
  <g stroke="#1c2b3a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <rect x="-46" y="-84" width="34" height="48" rx="12" fill="${pack}"/><path d="M-44,-62H-16"/>
    <g class="leg"><path d="M-10,-34V-10" stroke-width="18"/><path d="M-10,-30V-10" stroke="${skin}" stroke-width="10"/><path d="M-20,0V-13H0Q9,-10 8,0Z" fill="#8a5a33"/></g>
    <g class="leg other"><path d="M10,-34V-10" stroke-width="18"/><path d="M10,-30V-10" stroke="${skin}" stroke-width="10"/><path d="M0,0V-13H20Q29,-10 28,0Z" fill="#8a5a33"/></g>
    <path d="M-20,-46H20L22,-24H2L0,-32L-2,-24H-22Z" fill="#c9a46a"/><path d="M-20,-84H20L21,-42H-21Z" fill="${shirt}"/>
    <path d="M-12,-84Q-14,-62 -18,-44" fill="none" stroke="${pack}" stroke-width="7"/>
    <path d="M12,-74Q28,-66 38,-82" fill="none" stroke-width="17"/><path d="M12,-74Q28,-66 38,-82" fill="none" stroke="${skin}" stroke-width="9"/>
    <path d="M-34,-118Q-34,-152 0,-152Q36,-152 36,-118Q36,-84 2,-84Q-34,-84 -34,-118Z" fill="${skin}"/>
    <path d="M-34,-106Q-42,-140 -18,-148L24,-142Q-4,-138 -12,-124Q-18,-114 -24,-104Z" fill="${hair}"/>
    <path d="M-30,-140Q-26,-176 4,-175Q32,-174 34,-140Z" fill="${hat}"/><path d="M-50,-134Q0,-154 56,-136Q50,-128 0,-136Q-40,-138 -50,-134Z" fill="${hat}"/>
    <path d="M6,-96Q16,-88 26,-98" fill="none"/>
  </g><circle cx="6" cy="-114" r="5" fill="#1c2b3a"/><circle cx="26" cy="-114" r="5" fill="#1c2b3a"/>
</svg>`;

// O globo fala com a criança e repete a pergunta quando ela toca nele.
const globeSVG = `<svg viewBox="-54 -54 108 108" aria-hidden="true"><g stroke="#1c2b3a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <circle r="46" fill="#55c2f2"/><path d="M-38,-26Q-22,-46 0,-45Q6,-34 -8,-30Q-12,-18 -26,-16Q-36,-14 -38,-26ZM20,-40Q36,-32 43,-14Q30,-10 26,-20Q14,-26 20,-40ZM-44,10Q-30,8 -26,20Q-24,32 -30,34Q-42,26 -44,10ZM24,38Q24,26 34,22Q40,20 41,20Q36,32 24,38Z" fill="#5fc15b" stroke-width="3"/>
  <path class="mouth" d="M-14,12Q0,18 14,12Q12,30 0,30Q-12,30 -14,12Z" fill="#c8323c"/></g>
  <g fill="#fff" stroke="#1c2b3a" stroke-width="3"><circle cx="-14" cy="-6" r="10"/><circle cx="14" cy="-6" r="10"/></g><circle cx="-12" cy="-5" r="5" fill="#1c2b3a"/><circle cx="16" cy="-5" r="5" fill="#1c2b3a"/></svg>`;

const chestSVG = `<svg viewBox="0 0 200 170" aria-hidden="true"><g stroke="#1c2b3a" stroke-width="5" stroke-linejoin="round">
  <g class="gold"><circle cx="60" cy="72" r="17" fill="#ffd631"/><circle cx="92" cy="60" r="17" fill="#ffd631"/><circle cx="128" cy="68" r="17" fill="#ffd631"/><path d="M104,82L90,62L100,46H122L132,62Z" fill="#ff5d8f"/></g>
  <path d="M14,80H186V160H14Z" fill="#b9733a"/><path d="M14,104H186M50,80V160M150,80V160" />
  <path class="lid" d="M14,80Q14,24 60,24H140Q186,24 186,80Z" fill="#d68b47"/></g></svg>`;
