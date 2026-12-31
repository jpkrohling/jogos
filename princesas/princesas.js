const princesses = [
  {id: "rosa", skin: "#f6c9a8", hair: "#7a4326", dress: "#f0569a", trim: "#ffd0e4", style: "long"},
  {id: "luna", skin: "#8d5a3c", hair: "#2e1b24", dress: "#7a5be0", trim: "#ffd95e", style: "curls"},
  {id: "iris", skin: "#ffdcc2", hair: "#f5bd3f", dress: "#1fa7b8", trim: "#c9f7f3", style: "braid"},
  {id: "flora", skin: "#d99f70", hair: "#c4472b", dress: "#3fae5c", trim: "#fff0b0", style: "buns"},
];

const hairStyles = {
  long: `<path d="M-30,-118Q-52,-84 -46,-40Q-66,-34 -74,-46Q-68,-16 -36,-22Q-6,-30 24,-60L30,-118Z"/>`,
  curls: [[-34,-112,17],[-42,-90,18],[-40,-66,17],[-30,-48,14],[34,-112,17],[41,-90,17],[36,-68,14],[0,-132,20],[-20,-128,18],[20,-128,18]]
    .map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join(""),
  braid: `<path d="M-30,-116Q-46,-84 -30,-64L28,-64L31,-116Z"/><circle cx="-41" cy="-64" r="12"/><circle cx="-52" cy="-48" r="11"/><circle cx="-64" cy="-35" r="9"/><path d="M-70,-32L-88,-30L-76,-18Z"/>`,
  buns: `<circle cx="-29" cy="-131" r="16"/><circle cx="29" cy="-131" r="16"/><path d="M-33,-112Q-42,-80 -28,-64H28Q42,-80 33,-112Z"/>`,
};

// Origem no chão, entre os pés.
function drawPrincess({skin, hair, dress, trim, style}) {
  return `<svg class="princess" viewBox="-92 -170 164 178" aria-hidden="true">
    <g stroke="#3b1748" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <g fill="${hair}">${hairStyles[style]}</g>
      <g class="leg"><path d="M-9,-22V-6" stroke="#3b1748" stroke-width="11"/><path d="M-9,-22V-6" stroke="${skin}" stroke-width="5"/><path d="M-17,0Q-17,-11 -7,-10Q7,-8 6,0Z" fill="${trim}"/></g>
      <g class="leg other"><path d="M11,-22V-6" stroke="#3b1748" stroke-width="11"/><path d="M11,-22V-6" stroke="${skin}" stroke-width="5"/><path d="M3,0Q3,-11 13,-10Q27,-8 26,0Z" fill="${trim}"/></g>
      <path d="M-14,-66Q-20,-46 -48,-20Q-46,-10 -32,-13Q-20,-6 -8,-12Q4,-6 16,-12Q28,-7 40,-18Q22,-44 14,-66Z" fill="${dress}"/>
      <path d="M-45,-23Q-34,-20 -30,-22Q-18,-15 -8,-21Q4,-15 16,-21Q26,-17 36,-24" fill="none" stroke="${trim}" stroke-width="5"/>
      <path d="M-13,-46Q0,-40 15,-46" fill="none" stroke="${trim}" stroke-width="5"/>
      <g fill="none"><path d="M-13,-60Q-28,-54 -34,-42M14,-60Q28,-56 36,-66" stroke-width="13"/><path d="M-13,-60Q-28,-54 -34,-42M14,-60Q28,-56 36,-66" stroke="${skin}" stroke-width="6"/></g>
      <circle cx="-14" cy="-60" r="8" fill="${trim}"/><circle cx="14" cy="-60" r="8" fill="${trim}"/>
      <path d="M-33,-98Q-32,-66 0,-66Q32,-66 33,-98Q32,-128 0,-128Q-32,-128 -33,-98Z" fill="${skin}"/>
      <path d="M-34,-94Q-40,-130 0,-133Q40,-130 34,-94Q28,-112 6,-117Q-20,-114 -34,-94Z" fill="${hair}"/>
      <path d="M-22,-129L-26,-154L-11,-142L0,-162L11,-142L26,-154L22,-129Q0,-138 -22,-129Z" fill="#ffc93c"/>
      <circle cx="0" cy="-143" r="4" fill="#ff4f7f" stroke-width="2"/>
      <path d="M-4,-79Q4,-71 13,-79" fill="none" stroke-width="3"/>
    </g>
    <g fill="#3b1748"><ellipse cx="-9" cy="-94" rx="5.5" ry="8"/><ellipse cx="17" cy="-94" rx="5.5" ry="8"/></g>
    <g fill="white"><circle cx="-7" cy="-97" r="2.3"/><circle cx="19" cy="-97" r="2.3"/></g>
    <g fill="#ff5a7d" opacity=".4"><ellipse cx="-19" cy="-83" rx="6" ry="4"/><ellipse cx="25" cy="-83" rx="5" ry="4"/></g>
  </svg>`;
}

const gemSVG = `<svg class="gem" viewBox="-14 -14 28 28" aria-hidden="true"><path d="M-7,-10H7L12,-3L0,11L-12,-3Z" fill="#ff5fa2" stroke="#3b1748" stroke-width="2.4" stroke-linejoin="round"/><path d="M-12,-3H12M-4,-3L0,10L4,-3L0,-10Z" fill="#ffc4de" stroke="#3b1748" stroke-width="1"/></svg>`;

const castleSVG = `<svg viewBox="0 0 320 300" aria-hidden="true"><g stroke="#3b1748" stroke-width="5" stroke-linejoin="round">
  <path d="M50,300V150H270V300Z" fill="#ffe3f0"/><path d="M50,150V132H76V150H102V132H128V150H192V132H218V150H244V132H270V150Z" fill="#ffc1dc"/>
  <path d="M10,300V110H76V300ZM244,300V110H310V300Z" fill="#fff4fa"/><path d="M2,112L43,34L84,112ZM236,112L277,34L318,112Z" fill="#9a6be8"/>
  <path d="M122,150V84H198V150Z" fill="#fff4fa"/><path d="M112,86L160,6L208,86Z" fill="#f0569a"/>
  <path d="M116,300V232Q116,188 160,188Q204,188 204,232V300Z" fill="#fff3a8"/>
  <path d="M34,150q9,-18 18,0v24h-18ZM268,150q9,-18 18,0v24h-18ZM151,112q9,-18 18,0v20h-18Z" fill="#6fd0f2"/></g></svg>`;
