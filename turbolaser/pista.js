const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const speed = 1.54;
const ink = "#150f39";
const cyan = "#36ffff";
const pink = "#ff287a";
let w, h, horizon, base, span, bend, distance;

function resize() {
  w = innerWidth;
  h = innerHeight;
  const ratio = Math.min(2, devicePixelRatio);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function rect(color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function poly(color, ...points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i+1]);
  ctx.closePath();
  ctx.fill();
}

function oval(color, x, y, rx, ry) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function gradient(y, end, ...colors) {
  const g = ctx.createLinearGradient(0, y, 0, end);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

function sky() {
  rect(gradient(0, horizon, "#191053", "#702694", "#fc4f87", "#ffae50"), 0, 0, w, horizon);
  for (let i = 1; i < 80; i++) {
    rect("#fffc", (i * 331.7) % w, (i * 127.9) % (horizon * .56), i%3+1, 1.5);
  }
  const sunX = w * .5 - bend * .38;
  const r = Math.min(horizon * .39, w * .23);
  const sunY = horizon - r * .60;
  const glow = ctx.createRadialGradient(sunX, sunY, r, sunX, sunY, r * 2);
  glow.addColorStop(0, "#ffb14099");
  glow.addColorStop(1, "#ff553000");
  oval(glow, sunX, sunY, r*2, r*2);
  ctx.save();
  ctx.beginPath();
  ctx.arc(sunX, sunY, r, 0, 2 * Math.PI);
  ctx.clip();
  const gold = gradient(sunY-r, sunY+r, "#ffffae", "#ffd12c", "#ff534f");
  rect(gold, sunX-r, sunY-r, r*2, r*.84);
  for (let i = 0; i < 9; i++) {
    rect(gold, sunX-r, sunY + (i*.14-.14)*r, r*2, r*(.115-.009*i));
  }
  ctx.restore();

  for (let i = -10; i < 14; i++) {
    const x = w/2 + i*h*.15 - bend*.7;
    const y = horizon - h*(.06 + .045*Math.cos(i*8) + .09*Math.min(1,Math.abs(i)/4));
    poly("#85276e", x-h*.2,horizon, x,y, x+h*.22,horizon);
    poly("#c33c70", x,y, x+h*.09,y+(horizon-y)*.68, x+h*.22,horizon);
  }
  for (let i = -45; i <= 45; i++) {
    const size = h*.034;
    const x = w*.5 + i*size - bend;
    const y = horizon - size * (1.3 + Math.sin(i*7) + (i%5 === 0 ? 2 : 0));
    rect("#38175e", x,y,size+1,horizon-y);
    if (i%5 === 0) rect("#38175e",x+size*.35,y-size,2,size);
    for (let j=1; j<5; j++) {
      if (y+j*size*.43 < horizon) rect(i%2 ? "#fc5f99" : "#b75ede",x+size*.2,y+j*size*.43,size*.43,2);
    }
  }
}

function project(z, lane = 0) {
  const scale = 1 / (1 + z);
  const x = w/2 + bend * (1-scale)**3;
  return {x: x + span * lane * scale, y: horizon + (base-horizon)*scale, width: span*scale};
}

function stripe(a, b, left, right, color) {
  poly(color, a.x+a.width*left,a.y, b.x+b.width*left,b.y,
    b.x+b.width*right,b.y, a.x+a.width*right,a.y);
}

function palm(x, y, size, dir) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size * dir, size);
  poly(ink,-.05,0, .04,0, -.02,-.58, -.13,-1, -.16,-1, -.09,-.58);
  ctx.translate(-.14,-1);
  for (let i=-3; i<=3; i++) {
    ctx.save();
    ctx.rotate(i*.76);
    const len = .41 + .08 * Math.cos(i*4);
    poly(ink,0,0, -.08,-len*.44, -.06,-len*.7, 0,-len, .1,-len*1.1,
      .025,-len*.77, .05,-len*.59, .01,-len*.63, .055,-len*.38, .02,-len*.43);
    ctx.restore();
  }
  ctx.restore();
}

function road(finish) {
  rect(gradient(horizon,h,"#df4995","#58258c","#201247"),0,horizon,w,h-horizon);
  const near = (base-horizon)/(h-horizon)-1;
  let a = project(near);
  const firstTile = Math.floor((distance + near)*5);
  for (let tile=firstTile; tile<firstTile+80; tile++) {
    const z = (tile+1)/5 - distance;
    const b = project(tile === firstTile + 79 ? Infinity : z);
    rect(tile%2 ? "#47126640" : "#ff70e019",0,b.y,w,a.y-b.y+1);
    a.y += 1;
    stripe(a,b,-1,1, tile%2 ? "#342854" : "#352957");
    for (const dir of [-1,1]) {
      stripe(a,b,dir,1.10*dir,tile%2 ? pink : "#fff3c9");
      stripe(a,b,.965*dir,dir,ink);
      stripe(a,b,.94*dir,.965*dir,cyan);
      if ((tile+4)%4 < 2) stripe(a,b,.31*dir,.33*dir,"#c6a9df");
    }
    a = b;
  }
  if (finish < 12) {
    for (let row=0; row<3; row++) {
      const start = project(finish+row*.07);
      const end = project(finish+row*.07+.07);
      for (let i=-9; i<9; i++) stripe(start,end,i/9,(i+1)/9,(i+row)%2 ? "white" : ink);
    }
  }
  for (let i=20; i>=0; i--) {
    const z = i*.58 - distance%.58;
    if (z < near) continue;
    for (const side of [-1,1]) {
      const p = project(z,side*1.19);
      const size = p.width*.54;
      if (p.x < -size || p.x > w+size) continue;
      if ((i + Math.floor(distance/.58))%3 === 0) {
        palm(p.x,p.y,size*1.48,side);
      } else {
        rect(ink,p.x-size*.04,p.y-size*.5,size*.08,size*.5);
        rect(cyan,p.x-size*.023,p.y-size*.46,size*.046,size*.29);
      }
    }
  }
}

const paint = [
  ["#0644bc","#009eff","#31faff"],
  ["#a60954","#fa1649","#ff808a"],
  ["#cf460c","#ffac0f","#fff470"],
  ["#3c119b","#9a44ff","#ec9aff"],
  ["#047564","#08d081","#a2ff4e"]
];

function car(x, y, width, color, turn, time) {
  const [dark, mid, light] = paint[color];
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(width/200,width/200);
  oval("#100b2dbc",0,-2,111,12);
  oval(mid+"85",0,1,88,7);
  ctx.rotate(turn*.035);
  ctx.transform(1,0,turn*-.13,1,0,0);
  for (const dir of [-1,1]) {
    ctx.save();
    ctx.scale(dir,1);
    rect(ink,61,-37,32,37);
    rect("#342c55",65,-26,4,23);
    rect("#342c55",85,-26,3,23);
    poly(ink,-1,-97,47,-97,57,-92,77,-68,96,-59,100,-18,86,-10,-1,-10);
    poly(mid,-1,-94,46,-94,54,-90,76,-65,-1,-65);
    poly(light,-1,-94,46,-94,54,-90,-1,-90);
    poly(ink,-1,-89,46,-89,64,-68,-1,-68);
    poly("#363075",-1,-86,43,-86,53,-73,-1,-73);
    poly("#7763b2",28,-86,42,-86,32,-73,18,-73);
    poly(light,-1,-66,72,-66,94,-57,94,-46,-1,-46);
    poly(dark,-1,-52,94,-52,96,-22,78,-16,-1,-16);
    poly(ink,-1,-45,95,-49,92,-30,73,-25,-1,-25);
    poly("#fa1047",27,-41,91,-45,88,-34,36,-32);
    poly("#fff8b6",31,-41,88,-44,87,-41,36,-38);
    for (let k=44;k<=77;k+=14) poly(ink,k,-43,k+4,-43,k+1,-31,k-3,-31);
    rect(ink,51,-72,7,17);
    poly(ink,-1,-71,86,-75,87,-65,-1,-61);
    poly(light,-1,-71,84,-75,84,-72,-1,-68);
    rect(ink,80,-80,9,16);
    rect(mid,81,-79,6,11);
    if (!color) {
      poly(ink,62,-55,67,-85,79,-85,80,-55);
      rect("#bcfaff",69,-83,8,21);
      rect("#1b5498",66,-71,13,16);
      rect(cyan,68,-68,9,5);
    }
    rect(ink,39,-24,31,14);
    const jet = 18 + 5*Math.sin(time*34);
    poly(color ? "#ff752e" : "#16daff",43,-21,66,-21,62,jet*.4,54,jet,47,jet*.4);
    poly("white",47,-20,62,-20,54,jet*.55);
    ctx.restore();
  }
  rect("#fff", -18,-41,36,13);
  rect(ink,-15,-38,30,7);
  rect(light,-11,-37,22,4);
  ctx.restore();
}

function beam(from, to, color) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  for (const width of [9,3]) {
    ctx.strokeStyle = width === 3 ? "white" : color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTrack(time, menu, finish) {
  distance = time * speed;
  bend = Math.min(w*.38, h*.44) * (menu ? .87 : Math.sin(time*1.12));
  horizon = h * (menu ? .4 : .32);
  base = menu ? Math.min(h*.74,h-116) : h*.79;
  span = Math.min(w*.88,h*.94);
  sky();
  road(finish);
}
