const ink = "#2a1238";
const gold = "#ffc93c";

// Preço 0: disponível desde o começo. `opcional`: pode ser tirado com outro toque.
const wardrobe = {
  pelo: {nome: "Pelo", foco: [0,-85,250], itens: {
    lilas: {nome: "Lilás", preco: 0, cores: ["#a987d6","#e6d5f7","#f29ac4"]},
    chocolate: {nome: "Chocolate", preco: 0, cores: ["#9a5f49","#efcfae","#f0a08c"]},
    noite: {nome: "Noite", preco: 0, cores: ["#56518f","#b9b8ea","#e986b6"]},
    neve: {nome: "Neve", preco: 20, cores: ["#eef1fb","#ffffff","#ffb3cd"]},
    rosa: {nome: "Algodão-doce", preco: 30, cores: ["#ff8fbf","#ffe0ec","#7fdcf0"]},
    ouro: {nome: "Dourado", preco: 50, cores: ["#f6b73c","#fff0bd","#ff8a5c"]},
  }},
  rosto: {nome: "Rosto", foco: [0,-45,165], opcional: true, itens: {
    batom: {nome: "Batom", preco: 0},
    blush: {nome: "Bochechas", preco: 0},
    sombra: {nome: "Sombra azul", preco: 0},
    coracoes: {nome: "Corações", preco: 15},
    estrelas: {nome: "Estrelas", preco: 25},
    gala: {nome: "Festa", preco: 40},
  }},
  asas: {nome: "Asas", foco: [0,-10,450], itens: {
    ameixa: {nome: "Ameixa", preco: 0, cores: ["#7b3f8c","#a45bb3"]},
    morango: {nome: "Morango", preco: 0, cores: ["#d43d6b","#f26d8f"]},
    mar: {nome: "Mar", preco: 0, cores: ["#1f86a8","#48b9cf"]},
    coracoes: {nome: "Corações", preco: 30, cores: ["#c22d74","#ff9ec4"], enfeite: "heart"},
    estrelas: {nome: "Estrelas", preco: 45, cores: ["#27348b","#ffe27a"], enfeite: "star"},
    arcoiris: {nome: "Arco-íris", preco: 70, cores: ["#ff5d73","#ffa94d","#ffe066","#69db9b","#4dc4ff","#9d7bff"], enfeite: "rainbow"},
  }},
  vestido: {nome: "Vestido", foco: [0,80,215], itens: {
    simples: {nome: "Simples", preco: 0, cores: ["#8fa3b8","#c9d5e0"]},
    rosa: {nome: "Rosa", preco: 0, cores: ["#ee5a94","#ffc2d9"]},
    verde: {nome: "Verde", preco: 0, cores: ["#2fa877","#b6f0d2"]},
    bolinhas: {nome: "Bolinhas", preco: 25, cores: ["#e23b4e","#fff4e6"], enfeite: "dots"},
    baile: {nome: "Baile", preco: 50, cores: ["#ff8fc4","#fff0f7","#ffc1df"], enfeite: "ruffles", corte: "gown"},
    ceu: {nome: "Céu estrelado", preco: 80, cores: ["#2b3a9b","#ffd95e","#5668d8"], enfeite: "stars", corte: "gown"},
  }},
  coroa: {nome: "Coroa", foco: [0,-125,190], opcional: true, itens: {
    tiara: {nome: "Tiara", preco: 0},
    laco: {nome: "Laço", preco: 0},
    flores: {nome: "Flores", preco: 0},
    rubi: {nome: "Rubis", preco: 35},
    lua: {nome: "Lua", preco: 50},
    imperial: {nome: "Rainha-mor", preco: 90},
  }},
  joias: {nome: "Joias", foco: [0,-12,190], opcional: true, itens: {
    perolas: {nome: "Pérolas", preco: 0},
    argolas: {nome: "Argolas", preco: 0},
    fita: {nome: "Fita", preco: 0},
    coracao: {nome: "Coração", preco: 20},
    esmeralda: {nome: "Esmeraldas", preco: 40},
    diamante: {nome: "Diamantes", preco: 60},
  }},
};

const firstLook = {pelo: "lilas", asas: "ameixa", vestido: "simples"};

const shapes = {
  wing: "M0,0Q40,-95 120,-135Q190,-120 215,20Q180,-10 158,55Q120,15 88,70Q55,30 8,58Z",
  bones: "M120,-135Q165,-50 158,55M120,-135Q115,-30 88,70M120,-135Q60,-50 0,0",
  ear: "M22,-108Q38,-172 84,-196Q104,-132 68,-76Z",
  innerEar: "M38,-108Q50,-150 78,-172Q88,-128 62,-88Z",
  head: "M0,-122C48,-122 80,-92 80,-52C80,-12 44,8 0,8C-44,8 -80,-12 -80,-52C-80,-92 -48,-122 0,-122Z",
  face: "M0,-78C14,-104 68,-96 66,-50C64,-14 34,0 0,0C-34,0 -64,-14 -66,-50C-68,-96 -14,-104 0,-78Z",
  tuft: "M-26,-112Q-24,-134 -8,-126Q-2,-146 10,-128Q26,-136 24,-112Q10,-98 0,-104Q-12,-98 -26,-112Z",
  dress: "M-26,16Q0,28 26,16L25,58Q58,92 78,146Q58,158 39,147Q20,160 0,148Q-20,160 -39,147Q-58,158 -78,146Q-58,92 -25,58Z",
  gown: "M-26,16Q0,28 26,16L25,56Q88,84 102,150Q84,164 68,151Q50,166 34,152Q17,167 0,152Q-17,167 -34,152Q-50,166 -68,151Q-84,164 -102,150Q-88,84 -25,56Z",
  collar: "M-34,14Q-38,0 -24,2Q-14,-6 0,2Q14,-6 24,2Q38,0 34,14Q30,28 18,22Q8,34 0,25Q-8,34 -18,22Q-30,28 -34,14Z",
  heart: "M0,9C-16,-2 -9,-13 0,-5C9,-13 16,-2 0,9Z",
  star: "M0,-10L2.9,-3.6 9.5,-3 4.6,1.6 6,8.3 0,4.8 -6,8.3 -4.6,1.6 -9.5,-3 -2.9,-3.6Z",
  gem: "M-7,-6H7L11,0 0,11 -11,0Z",
};
for (const name in shapes) shapes[name] = new Path2D(shapes[name]);

// Os desenhos repetem os mesmos traçados a cada quadro.
const paths = new Map();
function toPath(path) {
  if (typeof path !== "string") return path;
  if (!paths.has(path)) paths.set(path,new Path2D(path));
  return paths.get(path);
}

function brush(ctx) {
  const pen = {
    fill(color, path) {
      ctx.fillStyle = color;
      ctx.fill(toPath(path));
    },
    line(color, width, path) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke(toPath(path));
    },
    shape(color, path, width = 5) {
      pen.line(ink, width*2, path);
      pen.fill(color, path);
    },
    cord(color, width, outer, path) {
      pen.line(ink,outer,path);
      pen.line(color,width,path);
    },
    oval(color, x, y, rx, ry = rx, outline = 0) {
      const path = new Path2D();
      path.ellipse(x,y,rx,ry,0,0,7);
      if (outline) pen.shape(color,path,outline);
      else pen.fill(color,path);
    },
    at(x, y, scale, draw, angle = 0) {
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(scale,scale);
      draw();
      ctx.restore();
    },
    both(draw) {
      draw();
      ctx.save();
      ctx.scale(-1,1);
      draw();
      ctx.restore();
    },
    inside(path, draw) {
      ctx.save();
      ctx.clip(path);
      draw();
      ctx.restore();
    },
  };
  ctx.lineJoin = ctx.lineCap = "round";
  return pen;
}

function drawWing(pen, {cores, enfeite}) {
  pen.shape(cores[0],shapes.wing);
  pen.inside(shapes.wing, () => {
    if (enfeite === "rainbow") {
      cores.forEach((color,i) => pen.oval(color,120,-135,235-i*38));
    } else if (enfeite) {
      for (const [x,y,size] of [[70,-52,1.7],[112,-78,1.3],[138,-18,1.8],[100,10,1.5],[180,-48,1.6],[48,12,1.4],[165,-92,1.1]]) {
        pen.at(x,y,size,() => pen.fill(cores[1],shapes[enfeite]),.3);
      }
    } else pen.oval(cores[1],70,70,105,62);
  });
  pen.line(ink,4,shapes.bones);
  pen.oval("#fff4dc",120,-137,6,6,3);
}

function drawDress(pen, {cores, enfeite, corte = "dress"}) {
  const path = shapes[corte];
  pen.shape(cores[0],path);
  pen.inside(path, () => {
    if (enfeite === "ruffles") {
      pen.fill(cores[2],"M-110,100Q0,136 110,100V170H-110Z");
      pen.fill(cores[1],"M-110,126Q0,162 110,126V170H-110Z");
      pen.line(cores[1],4,"M-90,84Q0,114 90,84");
    } else if (enfeite === "stars") {
      pen.fill(cores[2],"M-110,170Q-70,118 0,136Q70,118 110,170Z");
      for (const [x,y,size] of [[-46,98,.9],[2,86,1.1],[44,108,1],[-16,118,.75],[-72,132,.8],[72,138,.8],[22,140,.7],[-36,146,.8],[0,42,.6]]) {
        pen.at(x,y,size,() => pen.fill(cores[1],shapes.star));
      }
    } else if (enfeite === "dots") {
      for (let i=0; i<22; i++) pen.oval(cores[1],(i*37%150)-75,40+i*5.2,5);
    }
    if (!enfeite) pen.line(cores[1],9,"M-84,136Q-58,150 -39,138Q-20,151 0,139Q20,151 39,138Q58,150 84,136");
  });
  pen.fill(ink,"M-27,53Q0,63 27,53V62Q0,72 -27,62Z");
  pen.fill(cores[1],"M-25,55Q0,64 25,55V60Q0,69 -25,60Z");
}

function drawFace(pen, makeup) {
  const party = makeup === "gala";
  pen.both(() => {
    if (makeup === "sombra" || party) pen.oval(party ? "#c04bd6" : "#4cb4f0",30,-59,23,23);
    pen.line(ink,4.5,"M46,-62L57,-69M43,-69L51,-79");
    pen.oval(ink,30,-50,18,22);
    pen.oval("#19b38f",30,-46,13,15);
    pen.oval(ink,30,-49,8,11);
    if (makeup === "blush" || party) pen.oval("#ff6f9c99",50,-22,13,8);
    if (makeup === "coracoes") pen.at(52,-21,1,() => pen.fill("#ff3d7f",shapes.heart));
    if (makeup === "estrelas" || party) pen.at(56,party ? -34 : -21,party ? .7 : 1,() => pen.shape(gold,shapes.star,1.2));
  });
  for (const x of [-30,30]) {
    pen.oval("white",x-5,-58,6,7);
    pen.oval("white",x+6,-42,3);
  }
  pen.fill(ink,"M-7,-28Q0,-33 7,-28Q4,-20 0,-20Q-4,-20 -7,-28Z");
  if (makeup === "batom" || party) {
    pen.shape("#e0224f","M-14,-13Q-6,-20 0,-15Q6,-20 14,-13Q0,3 -14,-13Z",1.5);
    pen.fill("white","M-8,-12L-5,-5 -2,-12ZM8,-12L5,-5 2,-12Z");
  } else {
    pen.fill("white","M-12,-13L-8,-4 -4,-12ZM12,-13L8,-4 4,-12Z");
    pen.line(ink,3.5,"M-17,-16Q-8,-8 0,-14Q8,-8 17,-16");
  }
}

function drawCrown(pen, id) {
  if (id === "tiara") {
    pen.shape("#dfe9f5","M-44,-106Q0,-128 44,-106L38,-118Q24,-122 22,-134Q14,-124 0,-150Q-14,-124 -22,-134Q-24,-122 -38,-118Z",4);
    pen.oval("#5fd3f3",0,-128,6,7,2);
  } else if (id === "laco") {
    pen.at(0,-120,1,() => {
      pen.both(() => pen.shape("#ff4f8b","M0,0Q20,-30 46,-22Q52,0 44,18Q20,20 0,0Z"));
      pen.oval("#ffa3c4",0,-1,10,11,4);
    });
  } else if (id === "flores") {
    [[-50,-98,"#ff7fa8"],[-27,-113,"#ffd24d"],[0,-120,"#ff6b5e"],[27,-113,"#7ed0f5"],[50,-98,"#ff7fa8"]].forEach(([x,y,color]) => {
      for (let i=0; i<5; i++) pen.oval(color,x+9*Math.cos(i*1.257),y+9*Math.sin(i*1.257),7,7,3);
      for (let i=0; i<5; i++) pen.oval(color,x+9*Math.cos(i*1.257),y+9*Math.sin(i*1.257),7);
      pen.oval("#fff6d8",x,y,5);
    });
  } else if (id === "lua") {
    pen.shape("#dfe3ff","M-42,-104Q0,-122 42,-104L38,-120Q0,-136 -38,-120Z",4);
    pen.shape("#fff1a8","M14,-190A34,34 0 1 0 30,-140A27,27 0 0 1 14,-190Z",4);
    pen.at(25,-168,1.2,() => pen.shape(gold,shapes.star,3));
  } else if (id === "rubi" || id === "imperial") {
    const big = id === "imperial";
    pen.at(0,-108,big ? 1.25 : 1,() => {
      if (big) pen.shape("#b3204d","M-36,-8Q-46,-50 0,-60Q46,-50 36,-8Z",4);
      pen.shape(gold,"M-42,4L-50,-40 -25,-20 0,-56 25,-20 50,-40 42,4Q0,-12 -42,4Z",4);
      for (const [x,y] of [[-50,-42],[0,-58],[50,-42]]) pen.oval(big ? "#8ff0ff" : "#ff3b5f",x,y,6,6,3);
      for (const x of [-24,0,24]) pen.oval(big && x ? "#38d996" : "#ff3b5f",x,-9+Math.abs(x)/6,5,6,2);
    });
  }
}

function drawJewels(pen, id) {
  const jewel = {esmeralda: "#2fd18b", diamante: "#aef3ff"}[id];
  if (id === "argolas") pen.both(() => pen.cord(gold,5,11,"M80,-66a13,13 0 1 0 1,0"));
  if (id === "fita") {
    pen.at(0,16,.8,() => {
      pen.both(() => pen.shape("#ff4f8b","M0,0Q18,-20 34,-14Q38,2 32,14Q16,14 0,0Z",4));
      pen.oval("#ffa3c4",0,0,7,8,3);
    });
  }
  if (id === "perolas") for (let i=-4; i<=4; i++) pen.oval("#fff7ee",i*8,22-i*i*.9,5,5,2);
  if (id === "coracao" || jewel) {
    pen.cord(gold,4,8,"M-30,8Q0,34 30,8");
    pen.at(0,28,1.4,() => pen.shape(jewel ?? "#ff3b5f",jewel ? shapes.gem : shapes.heart,3));
  }
  if (jewel) pen.both(() => pen.at(80,-56,1.2,() => pen.shape(jewel,shapes.gem,3)));
  if (id === "diamante") pen.both(() => pen.at(18,20,.7,() => pen.shape(jewel,shapes.gem,3)));
}

// Origem no pescoço. Ocupa cerca de 430 de largura, de -210 a 185.
function drawQueen(ctx, look, x, y, scale, time, angle = 0) {
  const pen = brush(ctx);
  const item = slot => wardrobe[slot].itens[look[slot]];
  const [fur,light,pink] = item("pelo").cores;
  const flap = Math.sin(time*7);
  pen.at(x,y,scale,() => {
    pen.both(() => {
      ctx.save();
      ctx.translate(22,24);
      ctx.rotate(flap*.16);
      ctx.scale(.94+.06*flap,1);
      drawWing(pen,item("asas"));
      ctx.restore();
      pen.oval(fur,22,160,17,12,5);
    });
    drawDress(pen,item("vestido"));
    pen.both(() => {
      pen.cord(fur,16,26,"M31,28Q54,44 44,70");
    });
    pen.shape(light,shapes.collar,4);
    pen.both(() => {
      pen.shape(fur,shapes.ear);
      pen.fill(pink,shapes.innerEar);
    });
    pen.shape(fur,shapes.head);
    pen.fill(light,shapes.face);
    pen.shape(fur,shapes.tuft,3.5);
    drawFace(pen,look.rosto);
    drawJewels(pen,look.joias);
    drawCrown(pen,look.coroa);
  },angle);
}

function drawBat(ctx, x, y, scale, color, time, angle = 0) {
  const pen = brush(ctx);
  pen.at(x,y,scale,() => {
    pen.both(() => {
      pen.at(12,0,1,() => pen.shape(color,"M0,-6Q22,-34 48,-26Q58,-8 54,14Q44,2 34,16Q22,4 4,12Z",4),Math.sin(time*13)*.5);
      pen.shape(color,"M4,-18L20,-38 24,-12Z",4);
    });
    pen.oval(color,0,0,24,23,4);
    pen.oval("#ffffff55",0,7,16,13);
    for (const side of [-1,1]) {
      pen.oval("white",side*9,-4,7,8);
      pen.oval(ink,side*8,-3,4,5);
    }
    pen.line(ink,2.5,"M-6,9Q0,14 6,9");
    pen.fill("white","M-5,10L-3,15 -1,11Z");
  },angle);
}

function drawCoin(ctx, x, y, scale, time) {
  const pen = brush(ctx);
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale*(.35+.65*Math.abs(Math.cos(time*3))),scale);
  pen.oval(gold,0,0,18,18,4);
  pen.oval("#ffe48a",0,0,12);
  pen.at(0,0,.95,() => pen.fill("#e8900c",shapes.star));
  ctx.restore();
}
