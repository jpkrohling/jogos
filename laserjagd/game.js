'use strict'
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const start=document.querySelector('#start'), pause=document.querySelector('#pause')
const sound=document.querySelector('#sound'), waves=document.querySelector('#waves')
const ink='#101e41', white='#fff', yellow='#ffdf30', cyan='#38faff'
let W,H,s,portrait,scale
function resize(){
  portrait=innerWidth<=innerHeight
  scale=Math.min(innerHeight/720,innerWidth/540)
  W=innerWidth/scale
  H=innerHeight/scale
  s=Math.min(1.18,W/1200)
  canvas.width=innerWidth*devicePixelRatio
  canvas.height=innerHeight*devicePixelRatio
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  c.lineCap=c.lineJoin='round'
}
resize()
addEventListener('resize',()=>{if(!paused)resize()})
function paint(fill,stroke,width){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function box(x,y,w,h,color,r=0,border=null,l=4){
  c.beginPath();c.roundRect(x,y,w,h,r);paint(color,border,l)
}
function dot(x,y,r,color,border=null,l=4,ry=r){
  c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);paint(color,border,l)
}
function path(points,color,border=null,l=4){
  c.beginPath();c.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  if(color)c.closePath()
  paint(color,border,l)
}
const line=(points,color,l)=>path(points,null,color,l)
function group(x,y,k,draw,angle=0){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(angle);draw();c.restore()
}
function gradient(y,h,...colors){
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function label(str,x,y,size,color=white,width=6){
  c.font='1000 '+size+'px "Arial Black", system-ui, sans-serif'
  c.textAlign='center';c.textBaseline='middle'
  c.lineWidth=width;c.strokeStyle=ink;c.strokeText(str,x,y)
  c.fillStyle=color;c.fillText(str,x,y)
}
let time=0,road=0
function city(){
  const base=H*.75
  box(0,0,W,H,gradient(0,base,'#209eff','#74e2ff','#ffefbc'))
  for(let i=0;i<9;i++){
    const x=(i*383-time*5%3447+3447)%3447-120, y=base*(.14+i%4*.125)
    group(x,y,.65+i%3*.26,()=>{
      box(-110,0,220,23,'#ffffffcd',12)
      for(const [a,b,r] of [[-60,1,29],[-20,-13,46],[28,-5,37],[61,3,21]])dot(a,b,r,white)
      box(-100,0,200,15,white,8)
    })
  }
  for(const far of [true,false]){
    const step=far?76:137,offset=road*(far?.09:.32)
    for(let i=Math.floor(offset/step)-1;i<(offset+W)/step+1;i++){
      const n=(i+10001)*73%37,x=i*step-offset
      const h=far?165+n*6:95+(n*13%19)*11
      const [front,side,glass]=far?['#73c6ed','#60b6e4','#a2e3fa']:
        [['#ffbd67','#ec8354','#995477'],['#988df5','#6866c3','#494d99'],['#4fcce7','#269ac6','#2779ac'],['#ff9182','#e36264','#9d526a']][n%4]
      group(x,base-h,1,()=>{
        if(n%2)box(18,-22,step*.42,24,side)
        if(n%3===0)box(30,-58,4,60,side)
        box(0,0,step-7,h,front)
        box(step*.72,0,step*.28-7,h,side)
        box(-3,-5,step-1,9,side,2)
        box(-3,-6,step*.73,5,far?'#ade6ff':'#fff0c8',2)
        for(let a=10;a<step*.66;a+=step*.21)
          for(let b=16;b<h-12;b+=32){
            box(a,b,step*.13,20,!far&&(b+n+a|0)%5===0?'#fff39b':glass,2)
            if(!far)box(a,b+16,step*.13,4,'#ffffff54')
          }
      })
    }
  }
  box(0,base-22,W,50,'#297b91')
  for(let i=-road*.75%178;i<W+100;i+=178){
    box(i,base-62,12,72,'#71445a')
    for(const [x,y,r] of [[-20,-45,29],[25,-46,31],[0,-72,35]]){
      dot(i+x,base+y,r,'#149579')
      dot(i+x,base+y-7,r-3,'#60d842')
      dot(i+x-7,base+y-18,r*.55,'#acfa47')
    }
  }
  box(0,base,W,H-base,'#384568')
  box(0,base,W,24,'#c7e2f5')
  box(0,base+7,W,16,'#8293bc')
  box(0,base+26,W,6,'#ffd957')
  for(let x=-road%160;x<W;x+=160){
    box(x,base+7,80,16,'#f85a50')
    box(x+80,base+7,80,16,white)
    box(x,H*.938,93,9,'#dae9fa',3)
    box(x+46,H*.832,55,4,'#505e83',2)
  }
  box(0,H-11,W,5,'#ffcb32')
}
function wheel(x){
  group(x,0,1,()=>{
    dot(0,0,56,'#243055',ink,7)
    for(let i=0;i<14;i++)group(0,0,1,()=>{
      box(-10,-62,21,15,'#354467',4,ink,4)
      box(-7,-59,13,3,'#657397',1)
    },i*Math.PI/7+road/60)
    dot(0,0,42,ink)
    dot(0,0,32,'#ff7b13',yellow,5)
    for(let i=0;i<6;i++)dot(22*Math.cos(i*1.047+road/60),22*Math.sin(i*1.047+road/60),4,ink)
    dot(0,0,13,'#c0dafa',ink,5)
  })
}
function truck(x,y,k,shield){
  group(x,y,k,()=>{
    dot(0,59,189,'#15204499',null,0,18)
    group(0,Math.sin(time*16)*2,1,()=>{
      box(-132,-54,265,54,'#465078',10,ink,7)
      for(let a of [-130,-110]){
        box(a,-150,14,83,'#bfdff9',4,ink,5)
        box(a-3,-154,20,11,'#677ca1',3,ink)
      }
      path([-163,-103,-84,-103,-62,-167,52,-167,100,-108,151,-100,167,-42,141,-23,-150,-23],gradient(-162,130,'#e6ff38','#86ef14','#23af38'),ink,8)
      path([-64,-107,-49,-153,9,-153,9,-107],'#2384ce',ink,6)
      path([23,-153,46,-153,82,-107,23,-107],cyan,ink,6)
      path([-46,-148,-14,-148,-51,-112,-56,-112],'#8bf7ff')
      box(-71,-178,125,17,'#40547b',7,ink,5)
      for(let a=-54;a<52;a+=29)dot(a,-172,10,'#fff6a2',ink,4)
      box(-157,-96,290,7,'#ebff6b',3)
      path([0,-90,38,-90,7,-63,28,-63,-29,-16,-13,-52,-37,-52],yellow,ink,5)
      box(132,-91,28,21,'#fff9a4',5,ink)
      box(124,-53,51,21,'#b7d4ee',6,ink,6)
      box(-164,-88,18,24,'#ff455c',4,ink)
    })
    wheel(-101);wheel(100)
    box(-208,-92,103,36,'#4868a5',9,ink,6)
    box(-218,-100,32,52,cyan,8,ink,6)
    line([-208,-90,-208,-59],white,8)
    for(let i=0;i<3;i++)line([-172+i*20,-82,-177+i*20,-66],cyan,7)
    if(mode==='broken')line([-25,-150,-43,-127,-27,-124,-42,-108],white,6)
    if(shield){
      dot(0,-62,210,'#35eaff22',armor===1?'#ff4466':cyan,5,148)
      c.shadowColor=cyan;c.shadowBlur=15
      line([-177,-170,-207,-117,-207,-35,-172,13],cyan,16)
      line([-177,-170,-207,-117,-207,-35,-172,13],white,6)
    }
  })
}
function ninja(){
  const scarf='#ff315e'
  path([-30,-94,-81,-111,-118,-94+9*Math.sin(time*9),-83,-85,-47,-68],scarf,ink,6)
  box(-38,-112,76,58,'#384579',17,ink,6)
  for(const d of [-1,1]){
    line([d*28,-92,d*58,-69],ink,26)
    dot(d*58,-69,12,'#515a93',ink,5)
  }
  dot(0,-133,55,gradient(-188,100,'#535996','#171932'),ink,7)
  box(-46,-149,94,37,'#ffcb8c',18,ink,5)
  for(const d of [-1,1]){
    dot(d*20,-129,6,ink,null,0,9)
    line([d*9,-134,d*31,-143],ink,6)
  }
  box(-51,-165,102,15,scarf,7,ink,4)
  path([0,-174,14,-158,0,-143,-14,-158],yellow,ink,4)
  box(-36,-99,72,16,scarf,8,ink,4)
}
function drone(x,y,k){
  group(x,y,k,()=>{
    for(const d of [-1,1]){
      line([d*52,-5,d*126,-34,d*126,-60],ink,22)
      box(d*126-24,-61,48,38,'#8740df',12,ink,6)
      dot(d*126,-64,66,'#defaff96',null,0,9)
      dot(d*126,-65,15+50*Math.abs(Math.sin(time*32)),ink,null,0,6)
      dot(d*126,-69,10,'#fa4b93',ink)
      line([d*48,27,d*76,55,d*89,55],ink,12)
    }
    ninja()
    box(-28,35,56,35,'#6846a7',12,ink,6)
    dot(0,59,17,'#ff1259',ink,5)
    dot(2,58,8,white)
    box(-91,-65,182,117,gradient(-65,117,'#ebafff','#a54efc','#5929bf'),52,ink,8)
    box(-54,-55,94,8,'#f7cdff',5)
    box(-70,-36,146,69,ink,33)
    for(const d of [-1,1])group(5,0,d===1?1:1,()=>{
      path([d*10,3,d*57,-19,d*48,11,d*21,16],'#ff265c')
      line([d*18,4,d*50,-11],'#ffa49d',5)
    })
  },Math.sin(time*3)*.06)
}
function robot(x,y,k){
  group(x,y,k,()=>{
    for(const d of [-1,1]){
      box(d*93-36,4,72,177,'#2464d8',22,ink,8)
      box(d*93-42,89,84,86,'#ffb515',19,ink,7)
      box(d*93-37,157,74,60,'#294584',15,ink,7)
      box(d*77-13,-91,26,70,yellow,7,ink,6)
    }
    box(-83,-23,166,200,'#2579ee',28,ink,8)
    box(-66,-125,132,126,'#eefaff',33,ink,8)
    box(-55,-86,110,56,ink,20)
    for(const d of [-1,1])dot(d*24,-60,11,cyan)
    line([-12,-18,0,-13,12,-18],ink,5)
    path([-66,16,0,40,66,16,0,106],yellow,ink,5)
    dot(0,55,33,cyan,ink,7)
    dot(0,55,19,white)
  })
}
let audio,muted=false
function beep(hz,end,duration,delay=0){
  if(muted||!audio)return
  const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay
  osc.type='triangle'
  osc.frequency.setValueAtTime(hz,t)
  osc.frequency.exponentialRampToValueAtTime(end,t+duration)
  gain.gain.setValueAtTime(.14,t)
  gain.gain.exponentialRampToValueAtTime(.001,t+duration)
  osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+duration)
}
sound.onclick=()=>{
  muted=!muted
  waves.setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')
  sound.setAttribute('aria-label',muted?'Ton einschalten':'Ton ausschalten')
  if(audio)muted?audio.suspend():audio.resume()
}
function volcano(){
  const base=H*.75
  box(0,0,W,H,gradient(0,base,'#82286b','#ff6148','#ffdc65'))
  dot(W*.73,H*.32,100,'#ffec8a')
  for(let x=-road*.09%670;x<W+400;x+=670){
    group(x,base,1,()=>{
      path([-380,0,-170,-190,-65,-345,65,-345,200,-145,390,0],'#853751')
      path([-380,0,-170,-190,-65,-345,-110,-130,-72,-147,-170,0],'#ac4853')
      path([-65,-345,65,-345,150,-219,67,-270,38,-180,-2,-285,-110,-217],'#ff5015')
      line([27,-340,-25,-245,18,-150,-30,-70,0,0],'#ff7014',27)
      line([27,-340,-25,-245,18,-150,-30,-70,0,0],yellow,9)
      dot(0,-345,68,yellow,'#ff7014',7,11)
      for(let j=0;j<12;j++){
        const p=(time*.8+j*.23)%1
        dot((j%2?1:-1)*p*(30+j*12),-345-430*p*(1-p),4+j%6,yellow,'#ff5015',3)
      }
    })
  }
  box(0,base-60,W,100,gradient(base-60,80,'#ff5020',yellow))
  for(let x=-road*.6%152;x<W;x+=152){
    path([x,base,x+28,base-92,x+65,base-104,x+97,base],'#542e51')
    box(x+95,base-24,53,6,'#fff78b',3)
  }
  box(0,base,W,H-base,'#352441')
  for(let x=-road%195;x<W;x+=195){
    box(x,base,190,17,'#fc8044',4)
    line([x,base,x+35,base+40,x+23,base+61,x+73,base+75],'#ff5432',5)
    box(x+74,H*.94,89,9,'#b55b59',5)
  }
}
function moon(){
  box(0,0,W,H,gradient(0,H,'#0c1144','#49278f','#d082ef'))
  for(let i=0;i<110;i++){
    const x=(W+i*211%W-road*.04%W)%W,y=(i*461)%(H*.76)
    dot(x,y,1+i%3,white)
    if(i%9===0)line([x,y-6,x,y+6],white,2)
  }
  group(W*.76,H*.3,1,()=>{
    dot(0,0,85,gradient(-74,148,'#8effff','#378df9','#303aae'),'#83eaff',5)
    path([-77,-27,-51,-61,-20,-64,7,-31,-13,-6,-34,-10,-44,7],'#4bd9ab')
    path([7,20,45,2,70,23,27,42,6,74,-8,45],'#52d895')
    line([-38,-28,3,-28,14,-36,40,-36],white,7)
  },-.22)
  const base=.75*H
  for(let x=-road*.21%360;x<W+190;x+=360){
    path([x-220,base,x-47,base-197,x+30,base-135,x+70,base-160,x+240,base],'#766bc0')
    path([x-220,base,x-47,base-197,x-75,base-85,x-42,base-95,x-86,base],'#beb4ff')
  }
  box(0,base,W,H-base,'#948ace')
  box(0,base,W,11,'#e1ddff')
  for(let x=-road%240;x<W;x+=240){
    dot(x+53,base+43,51,'#645ba2','#bfb5fc',6,16)
    dot(x+153,H*.945,32,'#645ba2','#bfb5fc',4,10)
  }
}
const worlds=[
  {scene:city,name:'STADT',boss:'KÖNIG BLITZ',color:'#ff4487'},
  {scene:volcano,name:'VULKAN',boss:'LAVADRACHE',color:'#ff8229'},
  {scene:moon,name:'MOND',boss:'MONDKRAKE',color:'#62f1cd'}
]
function boss(x,y,k){
  group(x,y,k,()=>{
    if(level===0){
      drone(0,0,1.08)
      path([-76,-63,-94,-133,-42,-103,0,-156,42,-103,94,-133,76,-63],yellow,ink,7)
      dot(0,-95,14,'#ff377a',ink)
      return
    }
    const lava=level===1
    for(const d of [-1,1]){
      c.save();c.scale(d,1)
      if(lava){
        group(66,-29,1,()=>{
          path([0,0,58,-85,158,-118,128,-47,157,12,74,0,54,49],'#c02e47',ink,8)
          line([3,5,55,-48,126,-92,80,-13],'#ff8b21',9)
        },Math.sin(time*5)*.24)
        path([32,-49,88,-146,89,-83,67,-38],yellow,ink,7)
      }else{
        for(let i=0;i<3;i++){
          const a=Math.sin(time*4+i)*19
          const arm=[25+i*18,28,40+i*48,121-i*24,72+i*51,114-i*32+a,80+i*56,94-i*38+a]
          line(arm,ink,36);line(arm,'#3cd8bd',23)
          dot(arm[6],arm[7],8,white)
        }
      }
      c.restore()
    }
    box(-96,-99,192,169,lava?'#fa4a27':'#47e6bf',lava?48:78,ink,8)
    if(!lava)dot(0,-83,28,'#ffd437',ink,6)
    for(const d of [-1,1]){
      dot(d*42,-23,30,white,ink,6)
      dot(d*34,-19,14,ink)
      line([d*13,-37,d*73,-58],ink,10)
    }
    box(-58,17,116,43,ink,19)
    for(let i=-1;i<=1;i++)path([i*29-12,18,i*29+12,18,i*29,42],white)
  },Math.sin(time*3)*.06)
}
let mode='title',paused=false,hits=0,age=0,target=.76,pos=.76,level=0
let armor=3,aim=null
let held=null,charge=0,shot=null,enemyAge=0,particles=[]
const fighting=()=>mode==='chase'||mode==='boss'
function cancelCharge(){
  held=null
  charge=0
}
function enter(next){
  mode=next
  age=enemyAge=0
  aim=null
  hits=0
  shot=null
  cancelCharge()
}
function toggle(){
  if(['win','title','next','broken'].includes(mode))return
  cancelCharge()
  paused=!paused
  if(!paused)resize()
  start.hidden=!paused
  start.textContent='▶ WEITER'
  pause.hidden=paused
  if(audio&&!muted)paused?audio.suspend():audio.resume()
}
pause.onclick=toggle
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)toggle()})
start.onclick=()=>{
  if(paused)return toggle()
  if(!audio&&window.AudioContext)audio=new AudioContext()
  if(audio&&!muted)audio.resume()
  if(mode==='next')level++
  if(mode==='win')level=0
  armor=3
  start.classList.remove('replay')
  start.hidden=true;pause.hidden=false
  particles=[]
  pos=target=.76
  enter('chase')
  beep(300,820,.42)
}
function press(id){
  if(paused||!fighting()||held!==null)return
  held=id
}
function release(id){
  if(held!==id)return
  if(!shot){
    shot={power:charge>=1,elapsed:0}
    if(shot.power)beep(1500,65,.72)
    else beep(980,320,.24)
  }
  cancelCharge()
}
canvas.onpointermove=e=>{
  if(paused||!fighting())return
  target=.54+e.clientX/innerWidth*.28
}
canvas.onpointerdown=e=>{
  if(e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  if(e.pointerType!=='mouse')canvas.onpointermove(e)
  press(e.pointerId)
}
canvas.onpointerup=e=>release(e.pointerId)
canvas.onlostpointercapture=e=>{if(held===e.pointerId)cancelCharge()}
canvas.oncontextmenu=e=>e.preventDefault()
addEventListener('blur',cancelCharge)
addEventListener('keydown',e=>{
  if(e.target===fullscreenButton&&e.code==='Space')return
  if(e.key==='Escape'&&!e.repeat)toggle()
  if(paused||!fighting())return
  if(e.key==='ArrowLeft')target=Math.max(.54,target-.07)
  if(e.key==='ArrowRight')target=Math.min(.82,target+.07)
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)press('space')}
})
addEventListener('keyup',e=>{if(e.code==='Space')release('space')})
function finish(result){
  enter(result)
  pause.hidden=true;start.hidden=false
  start.classList.add('replay')
  start.textContent=mode==='next'?'▶ '+worlds[level+1].name:'▶ NOCH MAL!'
  if(mode==='broken')return
  burst(W*.5,H*.33,120)
  ;[523,659,784,1046].forEach((f,i)=>beep(f,f,.43,i*.15))
}
function ninjaAttack(dt,dx,dy,tx,y){
  for(let i=0;i<3;i++){
    box(14+i*36,18,30,27,i<armor?'#51ff96':'#495078',7,ink,5)
  }
  enemyAge+=dt
  if(enemyAge<1)return
  if(aim===null)aim={x:pos,fromX:dx/W,fromY:dy/H}
  const x=aim.x*W,p=(enemyAge-1)/2
  const danger=Math.abs(tx-x)<105*s
  const color=danger?'#ff315e':'#51ff96'
  dot(x,y,105*s,'#ffffff33',color,6,42*s)
  label(danger?'AUSWEICHEN!':'SICHER!',Math.min(x,W-108),y-63*s,portrait?24:29,color,6)
  const [sx,sy]=mix([aim.fromX*W,aim.fromY*H],[x,y],p)
  group(sx,sy,portrait?.8:1,()=>{
    for(let i=0;i<4;i++){
      path([-11,-7,4,-35,12,-9,8,8],'#ddeaff',ink,4)
      c.rotate(Math.PI/2)
    }
    dot(0,0,10,'#ff315e',ink,4)
  },time*9)
  if(p<1)return
  enemyAge=0
  aim=null
  if(!danger)return
  armor--
  burst(x,y,32)
  beep(210,55,.35)
  if(armor===0)finish('broken')
}
function bossAttack(dt,from,to){
  const world=worlds[level]
  enemyAge+=dt
  const duration=1.32
  const p=(enemyAge-.6)/duration
  if(p<0)return
  const head=mix(from,to,p)
  if(p<1){
    if(level===1){
      beam(mix(from,to,Math.max(0,p-.14)),head,'#ff4400',25)
      dot(...head,23,yellow,'#ff5600',8)
    }else if(level===2){
      for(const d of [-1,0,1])dot(head[0],head[1]+d*40*Math.sin(p*Math.PI),16,'#65fffba8',white,4)
    }else beam(mix(from,to,Math.max(0,p-.16)),head,world.color,28)
  }else{
    if(p-dt/duration<1)beep(380,840,.26)
    dot(...to,34+Math.sin(time*8)*3,'#29faff88',white,3)
    dot(...to,18,white,world.color,6)
    if(p>1.45)enemyAge=0
  }
}
function duel(dt,from,to){
  const isBoss=mode==='boss'
  const goal=isBoss?4+level:5
  const center=portrait?W*.45:W*.5
  label(isBoss?worlds[level].boss:worlds[level].name,center,29,25,white,7)
  for(let i=0;i<goal;i++){
    const x=center+(i-(goal-1)/2)*38
    dot(x,69,16,i<hits?yellow:'#344978',ink,4)
    path([x+1,56,x-10,71,x-2,71,x-5,81,x+10,66,x+3,66],i<hits?ink:'#889cc4')
  }
  if(held!==null){
    const was=charge
    charge=Math.min(1,charge+dt/.95)
    if(charge===1&&was<1)beep(650,1500,.4)
    if(charge>.1){
      const r=13+charge*38
      dot(...from,r,yellow,ink,5)
      dot(...from,r*.65,white)
      for(let i=0;i<9;i++)group(...from,1,()=>line([0,r+10,0,r+25],yellow,6),time*3+i*.698)
      label(charge===1?'LOSLASSEN!':'LADEN …',W*.63,H*.32,portrait?28:38,yellow,8)
    }
  }else if(!shot&&hits===0){
    label(isBoss||aim===null?'Tippen oder halten':'Ninja-Sternen ausweichen!',W*.5,H*.96,26,white,7)
  }
  if(!shot)return
  shot.elapsed+=dt
  const p=shot.elapsed/(shot.power?.6:.32)
  if(shot.power){
    beam(from,mix(from,to,p*2.7),yellow,(isBoss?67:48)+6*Math.sin(time*40))
    label('SUPERLASER!',W*.61,H*.32,portrait?28:40,yellow,9)
  }else{
    beam(mix(from,to,Math.max(0,p-.35)),mix(from,to,p),cyan,isBoss?28:15)
  }
  if(p<1)return
  hits+=shot.power?3:1
  burst(...to,shot.power?55:22)
  beep(320,680+hits*105,.35)
  shot=null
  if(hits>=goal){
    enter(isBoss?'victory':'transform')
    target=.76
    if(isBoss){burst(...to,140);beep(240,45,.8)}
    else beep(120,910,1.2)
  }
}
function burst(x,y,n){
  for(let i=0;i<n;i++)particles.push({x,y,vx:Math.random()*800-400,vy:Math.random()*-700,
    color:[yellow,cyan,'#ff387c','#8aff33',white][i%5],life:1.6})
}
function beam(a,b,color,size){
  c.save();c.shadowBlur=15;c.shadowColor=color
  line([...a,...b],color,size);line([...a,...b],white,size*.4)
  dot(...b,size*.85,white,color,size*.22)
  c.restore()
}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.min(1,t))
function logo(top,bottom){
  const k=Math.min(W/1100,H/720,1.22)
  group(W/2,H*(portrait?.285:.294),k*(portrait?1.32:1),()=>{
    c.transform(1,-.06,-.14,1,0,0)
    for(const [word,y,size,col] of [[top,-47,105,white],[bottom,49,121,gradient(0,88,'#fff868','#ffae00')]]){
      const sizeFit=Math.min(size,590/word.length)
      label(word,0,y+9,sizeFit,ink,23)
      label(word,0,y,sizeFit,col,16)
    }
  })
}
function render(dt){
  time+=dt;age+=dt
  const title=mode==='title',end=mode==='win'||mode==='next'
  const broken=mode==='broken'
  const morph=mode==='transform'
  const form=morph?Math.min(1,age/1.35):mode==='chase'||title||broken?0:1
  if(!broken)road+=dt*(title?62:360-270*form)
  pos+=(target-pos)*(1-Math.exp(-dt*8))
  worlds[level].scene()
  const droneScale=title?s*.94:Math.min(1.08,s*(.68+hits*.15))
  const dx=W*(portrait?.22:.2)
  const dy=H*(title?(portrait?.55:.39):mode==='chase'?.4:.36)+Math.sin(time*2.7)*23
  const tx=W*(title?.79:pos),ty=H*.90-63*s
  const k=Math.min(1.38,s*1.35)
  const ry=H*.9-218*k
  if(title||mode==='chase')drone(dx,dy,droneScale)
  if(morph||mode==='boss')boss(dx,dy,s*(.95+hits*.06)*(morph?form:1))
  if(end){
    robot(W*.19,H*.90-218*k,k)
    truck(tx,ty,s,false)
  }else if(form===0)truck(tx,ty,s,!title&&!broken)
  else{
    const lift=Math.sin(form*Math.PI/2)
    const y=ty+(ry-ty)*lift
    if(form<1)truck(tx,ty,s*(1-form),false)
    group(tx,y,k*lift,()=>{
      dot(0,55,187,'#35eaff22',cyan,5,212)
      robot(0,0,1)
      for(const d of [-1,1])group(d*104,42, .62,()=>wheel(0))
      if(form<1)dot(0,55,170*Math.sin(form*Math.PI),'#ffff9188',yellow,6)
    })
    if(morph){
      label('ROBOTER!',W*.51,H*.16,46,yellow,9)
      if(age>=1.35)enter('boss')
    }
    if(mode==='victory'&&age>1.1)finish(level===worlds.length-1?'win':'next')
  }
  if(broken){
    logo('TRUCK','KAPUTT!')
  }else if(title||end){
    if(title){
      logo('LASER','JAGD')
      label('Halten für Superlaser',W/2,H*(portrait?.665:.72),Math.max(18,22*s),white,7)
    }else if(mode==='win')logo('SUPER,','PETER!')
    else logo(worlds[level].name,'GERETTET!')
  }else if(fighting()){
    const cannon=form?[tx,ry+55*k]:[tx-207*s,ty-74*s]
    if(form)bossAttack(dt,[dx,dy+55*s],[tx-187*k,ry+55*k])
    else ninjaAttack(dt,dx,dy+59*droneScale,tx,ty-196*s)
    if(fighting())duel(dt,cannon,[dx,dy])
  }
  for(const p of particles){
    p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*850;p.life-=dt
    group(p.x,p.y,1,()=>box(-5,-8,10,16,p.color,2),p.life*8)
  }
  particles=particles.filter(p=>p.life>0)
}
let last=performance.now()
function frame(now){
  if(!paused)render(Math.min(.05,(now-last)/1000))
  last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

const fullscreenButton = document.getElementById('fullscreen');
if (document.fullscreenEnabled) {
  function updateFullscreen() {
    const active = document.fullscreenElement;
    fullscreenButton.title = active ? 'Vollbild verlassen' : 'Vollbild';
    fullscreenButton.setAttribute('aria-label', fullscreenButton.title);
    fullscreenButton.querySelector('path').setAttribute('d', active
      ? 'M4 9H9V4 M20 9H15V4 M9 20V15H4 M15 20V15H20'
      : 'M9 4H4V9 M15 4H20V9 M4 15V20H9 M20 15V20H15');
  }
  fullscreenButton.hidden = false;
  updateFullscreen();
  document.addEventListener('fullscreenchange', updateFullscreen);
  fullscreenButton.onclick = async () => {
    fullscreenButton.blur();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn(error);
    }
  };
}
