const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
// Tamanho da cena em unidades do jogo e quantos pixels vale cada unidade.
let W, H, unit;

function resize() {
  const ratio = Math.min(devicePixelRatio || 1,2);
  unit = Math.sqrt(innerWidth*innerHeight)/800;
  W = innerWidth/unit;
  H = innerHeight/unit;
  canvas.width = innerWidth*ratio;
  canvas.height = innerHeight*ratio;
  ctx.setTransform(unit*ratio,0,0,unit*ratio,0,0);
}

function gradient(...colors) {
  const fill = ctx.createLinearGradient(0,0,0,H);
  colors.forEach((color,i) => fill.addColorStop(i/(colors.length-1),color));
  ctx.fillStyle = fill;
  ctx.fillRect(0,0,W,H);
}

function polygon(color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [x,y] of points) ctx.lineTo(x,y);
  ctx.fill();
}

function drawMoon(x, y, radius) {
  const pen = brush(ctx);
  pen.oval("#ffe9b81c",x,y,radius*1.45);
  pen.oval("#ffe9b82b",x,y,radius*1.2);
  pen.oval("#ffeec4",x,y,radius);
  for (const [dx,dy,size] of [[-.4,-.3,.2],[.35,.1,.26],[-.15,.5,.15],[.2,-.55,.11]]) {
    pen.oval("#f5d99d",x+dx*radius,y+dy*radius,size*radius);
  }
}

function drawCastle(x, y, size) {
  brush(ctx).at(x,y,size,() => {
    for (const [left,top,width] of [[-150,-130,54],[-86,-210,60],[-20,-165,70],[58,-250,56],[120,-120,60]]) {
      polygon("#2b1b55",[[left,60],[left,top],[left+width,top],[left+width,60]]);
      polygon("#2b1b55",[[left-10,top],[left+width/2,top-90],[left+width+10,top]]);
      ctx.fillStyle = "#ffc861";
      ctx.beginPath();
      ctx.roundRect(left+width/2-7,top+24,14,24,[7,7,0,0]);
      ctx.fill();
    }
  });
}

function drawNight(time) {
  gradient("#171a4d","#443083","#a34f93","#ff9a7b");
  for (let i=0; i<60; i++) {
    ctx.globalAlpha = .45+.45*Math.sin(time*2+i);
    ctx.fillStyle = "white";
    ctx.fillRect(i*137.5%W,i*61.8%(H*.6),3,3);
  }
  ctx.globalAlpha = 1;
  drawMoon(W*.5,H*.4,Math.min(W,H)*.31);
  drawCastle(W*.16,H*.92,Math.min(1,W/800));
  drawCastle(W*.9,H*.96,.7*Math.min(1,W/800));
  for (const [color,base,height,step] of [["#4a2a70",.9,26,150],["#2b1b55",.96,20,95]]) {
    const points = [[0,H]];
    for (let x=0; x<=W+20; x+=20) points.push([x,H*base+height*Math.sin(x/step+base*40)]);
    polygon(color,[...points,[W+20,H]]);
  }
}

function drawCave(travel) {
  gradient("#0d3a4d","#125a69","#0c3346");
  for (const [color,speed,size,step] of [["#0f4a5a",.25,.34,170],["#0a2f42",.55,.2,130]]) {
    const first = Math.floor(travel*speed/step)-1;
    for (let i=first; (i-1)*step < travel*speed+W; i++) {
      const x = i*step-travel*speed;
      const length = H*size*(.55+.45*Math.sin(i*2.7));
      polygon(color,[[x-20,-5],[x+step*.5,length],[x+step+20,-5]]);
      polygon(color,[[x+step*.4,H+5],[x+step*.9,H-length*.8],[x+step*1.5,H+5]]);
      if (i%3 === 0) {
        const tip = [x+step*.35,H-length*.65-24];
        const shade = i%2 ? ["#ff7db0","#c94488"] : ["#8f8bff","#5a52d1"];
        polygon(shade[0],[[tip[0]-26,H+5],[tip[0]-18,tip[1]+36],tip,[tip[0],H+5]]);
        polygon(shade[1],[tip,[tip[0]+20,tip[1]+40],[tip[0]+26,H+5],[tip[0],H+5]]);
      }
    }
  }
}

// O salão se organiza em volta da rainha, que fica em x, y com a escala dada.
function drawSalon(x, y, scale) {
  const pen = brush(ctx);
  const floor = y+118*scale;
  ctx.fillStyle = "#1f7480";
  ctx.fillRect(0,0,W,H);
  for (let row=0; row*56 < floor; row++) {
    for (let column=0; column*70 < W+70; column++) {
      pen.at(column*70+row%2*35,row*56+20,1.1,() => pen.fill("#2a8590",shapes.gem));
    }
  }
  polygon("#f2c48d",[[0,floor],[W,floor],[W,H],[0,H]]);
  polygon("#8c3d4f",[[0,floor-14],[W,floor-14],[W,floor],[0,floor]]);
  pen.at(x,y,scale,() => {
    const arch = new Path2D("M-190,95V-90A190,150 0 0 1 190,-90V95Z");
    pen.line("#8c3d4f",34,arch);
    pen.line(gold,20,arch);
    pen.fill("#27256b",arch);
    pen.inside(arch,() => {
      pen.oval("#4b3a94",0,130,240,130);
      drawMoon(118,-150,42);
      for (const [dx,dy] of [[-120,-150],[-150,-90],[-85,-195],[30,-215],[150,-80],[-30,-222]]) {
        pen.at(dx,dy,.7,() => pen.fill("#ffeec4",shapes.star));
      }
    });
    pen.both(() => {
      pen.shape("#d62f5b","M150,-262Q262,-262 262,-230V108H212Q232,-60 150,-262Z",4);
      pen.line("#a31c46",5,"M200,-240Q246,-60 236,100");
    });
    pen.oval("#8c3d4f",0,172,215,34);
    pen.oval("#e8416f",0,166,215,34);
    pen.oval(gold,0,166,190,27);
    pen.oval("#e8416f",0,166,178,23);
  });
}

function drawWeb(x, y, radius, time) {
  const pen = brush(ctx);
  pen.at(x,y,radius/50,() => {
    let threads = "";
    const point = (i,size) => `${size*Math.cos(i*Math.PI/4)},${size*Math.sin(i*Math.PI/4)}`;
    for (let i=0; i<8; i++) {
      threads += `M0,0L${point(i,52)}`;
      for (const size of [18,32,46]) threads += `M${point(i,size)}Q${point(i+.5,size*.72)} ${point(i+1,size)}`;
    }
    pen.oval("#ffffff24",0,0,50);
    pen.line("#eafcff",2.6,threads);
  },Math.sin(time)*.1);
}
