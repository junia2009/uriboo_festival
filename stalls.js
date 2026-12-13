const $=id=>document.getElementById(id),board=$('board'),c=board.getContext('2d')
export let playing=false
export const stamps=new Set()
try{for(let n of JSON.parse(localStorage.uribooStamps||'[]'))if([0,1,2,4].includes(n))stamps.add(n)}catch{}
let audio,enabled=true
export function tone(f,d,v,end=f){
 if(!enabled||!audio||document.hidden)return
 const osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 osc.frequency.value=f;osc.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.connect(g).connect(audio.destination);osc.start();osc.stop(t+d)
}
export function sound(){
 if(!window.AudioContext)return
 audio=new AudioContext();audio.resume();surroundings()
 let beat=0
 setInterval(()=>{
 if(!enabled||playing||document.hidden)return
 let n=beat++%32
 if([0,3,4,6].includes(n%8))tone(160,.31,.075*streetVolume,52)
 if(n%4===2)tone(1650,.125,.015*streetVolume)
 let note=[659,740,880,988,880,740,659,0,494,659,740,659,494,440,494,0][n>>1]
 if(note&&n%2===0)tone(note,.52,.023*streetVolume,note*1.012)
 },224)
}
$('sound').onclick=()=>{enabled=!enabled;$('sound').textContent=enabled?'音　入':'音　切';audio?.resume()}
const {PI,sin,cos,hypot,random}=Math,tau=2*PI
const W=720,H=800,cream='#fff1c6',red='#f65040',blue='#49cedd',gold='#ffc153'
const $score=$('score'),$go=$('go')
let id,callback,anim,stage,time,last,points,combo,tip,stars,pointer,game,record
const makers={0:pond,1:shave,2:drums,4:grill}
const rules={
 0:'短いタップで餌をまく（2回）。魚が集まったら長押しでポイを沈め、輪が光ったら離そう。',
 1:'下のシロップを選び、同じ色の印をなぞろう。違う色に触れると減点。3杯に挑戦！',
 2:'音符が下の輪に重なったら、赤は左、青は右をタップ。キーボードは F と J。',
 4:'穴をタップして生地を流し、黄金色で一度返し、裏も黄金色で取り出そう。焦げたらタップで片付け！'
}
const goals={0:12,1:26,2:2100,4:10}
function saved(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
export const snacks=new Set(saved('yoiSnacks',[]))
function oval(x,y,w,h,color,a=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()
}
function ring(x,y,r,col,w=4,part=1){
 c.beginPath();c.arc(x,y,r,-PI/2,tau*part-PI/2);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function rect(x,y,w,h,col,r=12){
 c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function text(str,x,y,size=32,col=cream){
 c.fillStyle=col;c.font='bold '+size+'px "Hiragino Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)
}
function line(x,y,u,v,col,w=5){
 c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
}
function bg(a,b){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);rect(0,0,W,H,g,0)
}
function ball(x,y,r,hi,mid,lo){
 const g=c.createRadialGradient(x-r*.35,y-r*.45,0,x,y,r)
 ;[hi,mid,lo].forEach((a,i)=>g.addColorStop(i*.5,a));oval(x,y,r,r,g)
}
function pop(x,y,msg,color=gold){
 tip={x,y,msg,color,t:.76}
 for(let j=0;j<13;j++){const a=j*2.4,s=60+random()*175;stars.push({x,y,vx:s*cos(a),vy:s*sin(a),t:.53,color})}
}
function finish(){
 if(stage!=='play')return
 stage='end';pointer=null
 let won=points>=goals[id],fresh=!stamps.has(id)
 if(won){stamps.add(id);save('uribooStamps',[...stamps])}
 if(points>record)save('yoiBest'+id,points)
 tone(won?523:247,.55,.1,won?1046:146)
 $score.textContent=(won?(fresh?'祭り印を獲得！':'クリア！'):'あと'+(goals[id]-points)+'点')+'　'+points+'点　'+(points>record?'自己新記録':'最高 '+record+'点')
 $go.hidden=false;$go.textContent='もう一度'
 $('rules').textContent=stamps.size===4?'四つの印が揃った！ 境内で大花火を打ち上げよう。':game.result?.()||rules[id]
}
function pond(){
 let fish=[],paper=100,net=null,ripples=[],caught=0,bait=null,feeds=2
 function spawn(i){
  let a=random()*tau,r=i%7===0?3:i%3===0?2:1
  return {x:78+random()*560,y:155+random()*560,a,r,phase:i*5,speed:46+26*r+random()*24}
 }
 for(let i=0;i<14;i++)fish.push(spawn(i))
 function down(x,y){if(y<88)return;net={x,y,start:time,pressed:performance.now()};ripples.push({x,y,t:0});tone(310,.13,.05,480)}
 function move(x,y){
  if(!net)return
  paper-=hypot(x-net.x,y-net.y)*.029
  net.x=x;net.y=y
 }
 function up(){
  if(!net)return
  const {x,y,start,pressed}=net;net=null
  const held=Math.max(time-start,(performance.now()-pressed)/1000)
  if(held<.18&&feeds){
   feeds--;bait={x,y:Math.max(138,y),until:time+2.55}
   ripples.push({x,y,t:0});tone(810,.24,.07,460)
   return
  }
  let n=0,sum=0
  if(held>=.18&&paper>0)fish=fish.filter(f=>{
   if(hypot(f.x-x,f.y-y)>88)return true
   sum+=f.r;n++;return false
  })
  paper-=n?5+2*n:12
  caught+=n;sum+=Math.max(0,n-1)*2;points+=sum
  pop(x,y,n?(n>1?n+'匹まとめて！ ':'')+'+'+sum:held<.18?'もう少し長押し':'逃げた…',n?gold:cream)
  ripples.push({x,y,t:0});tone(n?590:270,.21,.11,n?1190:105)
  if(!fish.length||paper<=0)finish()
 }
 function draw(dt){
  bg('#13768a','#062137')
  for(let j=0;j<60;j++){
   let x=(j*101)%720,y=j*137%800
   oval(x+sin(time*2+j)*8,y,14+10*cos(time+j),2,'#96faff22')
  }
  if(bait&&time>=bait.until)bait=null
  if(bait){
   const u=(bait.until-time)/2.55
   ring(bait.x,bait.y,74,'#ffef995e',3,u)
   for(let j=0;j<17;j++){
    const a=j*2.4+time*.47,r=(j+1)*3.4*u
    oval(bait.x+cos(a)*r,bait.y+sin(a)*r,4,3,gold)
   }
  }
  if(net){
   paper-=dt*10
   const {x,y}=net
   line(x,y,x+65,y+211,'#b82324',20)
   oval(x,y,89,89,'#fff7df88');ring(x,y,90,'#f44732',10)
   ring(x,y,99,time-net.start>.53?red:time-net.start>=.18?'#83ffce':'#fff7c3',7,Math.min(1,(time-net.start)/.18))
   if(paper<=0){net=null;finish()}
  }
  for(let f of fish){
   f.a+=sin(time*2+f.phase)*dt*.69
   let d=net?hypot(net.x-f.x,net.y-f.y):999
   if(bait){
    const dx=bait.x+cos(f.phase+time)*42-f.x,dy=bait.y+sin(f.phase+time)*42-f.y
    if(hypot(dx,dy)<267){
     const turn=Math.atan2(dy,dx)-f.a
     f.a+=Math.atan2(sin(turn),cos(turn))*Math.min(1,dt*6)
    }
   }
   if(net&&d<135&&time-net.start>.53)f.a=Math.atan2(f.y-net.y,f.x-net.x)
   const s=f.speed*dt*(d<135&&time-net.start>.53?2.1:1)
   f.x+=cos(f.a)*s;f.y+=sin(f.a)*s
   if(f.x<48||f.x>672){f.a=PI-f.a;f.x=Math.max(48,Math.min(672,f.x))}
   if(f.y<137||f.y>753){f.a=-f.a;f.y=Math.max(137,Math.min(753,f.y))}
   const fill=[0,'#fd512b','#222339','#ffc341'][f.r]
   c.save();c.translate(f.x,f.y);c.rotate(f.a)
   oval(-4,13,46,19,'#011c364d')
   for(let k of [-1,1]){
    oval(-42,k*11+9*sin(time*10+f.phase),25,10,fill,-k*.61)
    oval(1,k*19,17,7,fill,-k*.75)
   }
   const body=c.createLinearGradient(0,-21,0,21)
   body.addColorStop(0,['','#ffca78','#787896','#fff6aa'][f.r]);body.addColorStop(.41,fill)
   body.addColorStop(1,['','#a61d14','#101326','#be5016'][f.r])
   oval(0,0,37,21,body)
   if(f.r===1)oval(-9,-6,15,9,'#fff4d8')
   for(let j=-2;j<=2;j++)for(let k=-1;k<=1;k++){
    c.beginPath();c.arc(j*7-4,k*9+2*(j%2),5,2,4.2);c.lineWidth=1.25;c.strokeStyle='#fff8dd66';c.stroke()
   }
   oval(5,-11,15,3,'#ffffff77')
   for(let k of [-1,1]){oval(24,11*k,6,6,cream);oval(26,11*k,3.5,4,'#121321')}
   c.restore()
  }
  ripples=ripples.filter(r=>(r.t+=dt)<.7)
  for(let r of ripples){c.globalAlpha=1-r.t/.7;ring(r.x,r.y,30+150*r.t,'#cfffff',4);c.globalAlpha=1}
  rect(0,0,720,88,'#071b2be8',0);text('餌 × '+feeds,76,44,30,gold)
  rect(142,33,295,22,'#425469');rect(142,33,Math.max(.1,paper*2.95),22,paper>30?'#6de6c4':red)
  text('ポイ',287,45,20,'#152942')
  text(Math.max(0,Math.ceil(32-time))+' 秒',596,45,37)
  if(time>=32)finish()
 }
 return {draw,down,move,up,cancel(){net=null},result:()=>caught+'匹すくった！ まとめてすくうとボーナス。'}
}
function shave(){
 let round=0,flavor=0,dots=[],trails=[],prev=null,miss=0,delay=0
 const colors=['#ef3858','#1976df','#159c69'],labels=['苺','ソーダ','抹茶']
 function order(){
  dots=[];trails=[];prev=null
  const off=Math.floor(random()*3)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
   let y=227+j*88,x=360+(i-1)*(128+j*24)+sin(j*2+round)*36
   if(round===1)[x,y]=[155+j*134,230+i*118+cos(j)*31]
   if(round===2){const a=i*tau/3+j*.36;x=360+(85+j*51)*cos(a);y=362+(71+j*39)*sin(a)}
   dots.push({x,y,k:(i+off)%3})
  }
 }
 order()
 function paint(x,y){
  if(!prev||delay)return
  if(y<136||y>564||x<71||x>649){prev=null;return}
  let n=Math.ceil(hypot(x-prev.x,y-prev.y)/10)||1
  for(let i=1;i<=n;i++){
   let u=prev.x+(x-prev.x)*i/n,v=prev.y+(y-prev.y)*i/n
   for(let p of dots){
    if(p.done||hypot(p.x-u,p.y-v)>38)continue
    if(p.k===flavor){p.done=true;points++;tone(470+points*12,.16,.05,690+points*12)}
    else if(!p.hit){p.hit=true;miss++;points--;pop(p.x,p.y,'違う味 −1',red);tone(165,.13,.06)}
   }
  }
  if(hypot(prev.x-x,prev.y-y)>2){trails.push({...prev,u:x,v:y,k:flavor});prev={x,y}}
  if(dots.every(p=>p.done)){delay=.64;pop(360,330,'完成！');tone(780,.38,.12,1560)}
 }
 function down(x,y){
  if(y>660){flavor=Math.min(2,Math.max(0,Math.floor(x/240)));tone(540,.09,.05);return}
  prev={x,y};paint(x,y)
 }
 function draw(dt){
  if(delay){delay-=dt;if(delay<=0){delay=0;if(round===2)finish();else{round++;order()}}}
  bg('#0c3853','#135d73')
  for(let i=0;i<8;i++)for(let j=0;j<7;j++)ring(i*106+(j%2)*53,140+j*91,52,'#c9ffff13',4)
  text('注文 '+(round+1)+' / 3',157,58,36);text(Math.max(0,Math.ceil(40-time))+' 秒',578,58,36)
  oval(360,586,282,49,'#062c48');oval(360,465,306,193,'#227698')
  oval(360,376,307,244,'#edfaff')
  for(let j=0;j<130;j++){let a=j*2.4,r=Math.sqrt(j/130);oval(360+277*r*cos(a),373+216*r*sin(a),24,18,j%2?'#d5f3ff':'#fbffff')}
  for(let p of trails)line(p.x,p.y,p.u,p.v,colors[p.k]+'a8',28)
  for(let p of dots){
   oval(p.x,p.y,33,33,colors[p.k]);ring(p.x,p.y,33,'white',4)
   text(p.done?'✓':['苺','ソ','茶'][p.k],p.x,p.y,31,'white')
  }
  for(let i=0;i<3;i++){rect(14+i*240,680,212,100,flavor===i?cream:'#091f39',30);oval(57+i*240,730,19,19,colors[i]);text(labels[i],139+i*240,731,34,flavor===i?'#1e3441':cream)}
  if(time>=40){points=Math.max(0,points);finish()}
 }
 return {draw,down,move:paint,up(){prev=null},cancel(){prev=null},result:()=>miss?'別の味に触れた回数 '+miss+'回。指を離せば線を切れます。':'シロップの間違いなし！'}
}
function drums(){
 let notes=[],beat=-1,flash=[0,0],max=0,perfect=0
 const patterns=['0.0.1.1.','0.1.0.1.','001.1.0.','1.001.1.','010.110.','1.0.011.','001.001.','1010101.']
 let swap=random()<.5?1:0
 for(let [i,n] of [...patterns.join('')].entries())if(n!=='.')notes.push({t:1.8+i*.254,k:Number(n)^swap})
 function hit(k){
  flash[k]=.13;tone(k?430:160,.23,.18,k?175:45)
  const n=notes.find(n=>!n.done&&n.k===k&&Math.abs(n.t-time)<.168)
  if(!n){combo=0;points=Math.max(0,points-25);pop(180+k*360,540,'空振り',cream);return}
  n.done=true;combo++;max=Math.max(max,combo)
  const good=Math.abs(n.t-time)<.089
  if(good)perfect++
  points+=(good?100:60)+Math.min(combo,20)*2;pop(180+360*k,544,good?'極！':'良',good?gold:cream)
 }
 function draw(dt){
  bg('#24132a','#612738')
  const b=Math.floor((time-1.8)/.508)
  if(b>=0&&b!==beat){beat=b;tone([392,440,523,587,659,587,523,440][b%8],.35,.042);tone(920,.09,.032)}
  for(let k=0;k<2;k++){
   let x=180+k*360,col=k?blue:red
   flash[k]-=dt;rect(x-128,0,256,800,'#100e24a6',0)
   for(let j=0;j<6;j++)line(x-125,((time-1.8)*397+j*202+808)%1010,x+125,((time-1.8)*397+j*202+808)%1010,'#fff7d322',3)
   ring(x,590,73,cream,6);ring(x,590,61,col,8)
   rect(x-151,679,302,98,flash[k]>0?cream:col,36);text(k?'カッ　J':'ドン　F',x,729,38,'#26162a')
  }
  for(let n of notes){
   if(n.done)continue
   if(time>n.t+.168){n.done=true;combo=0;pop(180+360*n.k,550,'惜しい',cream);continue}
   let y=590-(n.t-time)*397
   if(y< -60)continue
   let x=180+360*n.k;oval(x,y,43,43,n.k?blue:red);ring(x,y,43,cream,5);text(n.k?'右':'左',x,y,29,'#271529')
  }
  rect(243,18,234,62,'#201322e6');text(combo+' 連打',360,51,33,gold)
  if(time>18.65)finish()
 }
 return {draw,down:x=>hit(x>=360?1:0),result:()=> '極 '+perfect+'回　最長 '+max+' 連打'}
}
function grill(){
 let pans=Array.from({length:9},(_,j)=>({x:144+j%3*216,y:218+Math.floor(j/3)*216,phase:0,heat:0}))
 let burnt=0
 function down(x,y){
  const p=pans.find(p=>hypot(p.x-x,p.y-y)<102)
  if(!p)return
  if(p.phase===3){p.phase=0;p.heat=0;tone(125,.09,.09);return}
  if(p.phase&&p.heat<1){pop(p.x,p.y,'まだ！',cream);return}
  p.heat=0
  if(++p.phase===3){p.phase=0;points++;combo++;pop(p.x,p.y,'焼けた！ +1');tone(620,.2,.11,930)}
  else{p.speed=(.33+random()*.15)*(1+time/100);tone(p.phase===1?210:440,.14,.09,153)}
 }
 function draw(dt){
  bg('#512419','#221b1d')
  rect(18,110,684,650,'#282634',38)
  text('焼き上がり '+points+' 個',204,62,36);text(Math.max(0,Math.ceil(32-time))+' 秒',570,62,36)
  for(let p of pans){
   let {x,y}=p
   ball(x,y,97,'#030409','#141015','#524340')
   if(!p.phase){text('＋',x,y,56,'#baa486');continue}
   if(p.phase<3&&(p.heat+=dt*p.speed)>1.83){p.phase=3;burnt++;combo=0;pop(x,y,'焦げた',red);tone(173,.26,.055,70)}
   const ready=p.heat>=1,bad=p.phase===3
   if(bad)ball(x,y,83,'#54312a','#341717','#170f13')
   else if(ready)ball(x,y,83,'#ffe28e','#e78321','#863215')
   else ball(x,y,83,'#fffbce','#f8cc8c','#cd7f42')
   for(let i=0;i<14;i++)oval(x+sin(i*8)*61,y+cos(i*17)*44,6,4,i%2?'#bd5428':'#648434',i)
   ring(x,y,90,bad?red:ready?gold:cream,9,bad?1:ready?Math.max(0,(1.83-p.heat)/.83):p.heat)
   rect(x-62,y-25,124,50,'#281614cf',25);text(bad?'捨てる':ready?p.phase===1?'返す':'取る':p.phase===1?'表':'裏',x,y,31,ready?gold:cream)
   for(let i=0;i<4;i++)oval(x+sin(time*3+i*8)*42,y-43-(time*92+i*23)%87,9,19,'#fff4d62a')
  }
  if(time>=32)finish()
 }
 return {draw,down,result:()=> '焼き上がり '+points+'個　焦げ '+burnt+'個'}
}
function tasting(){
 let bites=0
 const msg={3:'パリッ。甘酸っぱい果汁が広がった。',5:'ふわっと溶けて、指先に砂糖が残った。',6:'焦がし醤油の香りが鼻に抜けた。',7:'カラン。瓶の中でビー玉が鳴った。'}
 function draw(){
  bg('#19172f','#8e3630')
  for(let i=0;i<32;i++)oval(i*79%728,80+i*157%668,8+i%6*6,8+i%6*6,'#ffb75c25')
  c.save();c.translate(360,385+sin(time*3)*9)
  if(id!==7)rect(-13,65,26,240,'#dfad69')
  c.beginPath();c.rect(-300,-320+bites*185,600,550-bites*185);c.clip()
  if(id===3){
   ball(0,-11,185,'#ff9d67','#ed2821','#730c21');oval(-76,-104,56,23,'#fff4d8cc',-.51)
   oval(-128,-54,10,15,'#ffea99')
  }else if(id===5){
   for(let i=0;i<24;i++)ball(sin(i*4)*109,cos(i)*129-40,98,'#fff4ef','#ffc3cc','#eea5c7')
  }else if(id===6){
   for(let i=-2;i<=2;i++)for(let j=0;j<10;j++)ball(i*48,j*45-238,27,(i+j)%5?'#fff698':'#e0a451','#efaf15','#88380f')
  }else{
   rect(-113,-99,226,301,'#64cccd',49);rect(-48,-254,96,196,'#83e2dd');oval(0,-90,111,67,'#64cccd')
   ball(0,-186,37,'#ffffff','#37adbe','#216583');rect(-70,-272,140,49,'#1b69a2')
   rect(-110,-25,220,130,'#fff5db');text('ラムネ',0,42,48,'#185383')
   rect(-91,-98,17,232,'#ffffffaa')
  }
  c.restore();text(bites===3?'ごちそうさま':id===7?'タップで飲む':'タップでひと口',360,742,35)
 }
 function down(){
  tone(id===7?1050:320,.16,.1,id===7?660:135)
  if(++bites===3){snacks.add(id);save('yoiSnacks',[...snacks]);$score.textContent=msg[id];stage='eaten'}
 }
 return {draw,down}
}
function render(dt){
 game.draw(dt)
 for(let s of stars){
  s.t-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=330*dt
  if(s.t>0)oval(s.x,s.y,5,5,s.color)
 }
 stars=stars.filter(s=>s.t>0)
 if(tip&&(tip.t-=dt)>0){
  let x=Math.max(157,Math.min(563,tip.x)),y=Math.max(60,tip.y-90+tip.t*36)
  rect(x-153,y-30,306,60,'#0a1026e8',22);text(tip.msg,x,y,31,tip.color)
 }
 if(stage==='play'&&makers[id]){const label=points+' / '+goals[id]+' 点　　最高 '+record+'点';if($score.textContent!==label)$score.textContent=label}
}
function loop(now){
 if(stage!=='play'||!playing)return
 const dt=Math.max(0,Math.min(.08,(now-last)/1000));last=now;time+=dt
 render(dt)
 if(stage==='play')anim=requestAnimationFrame(loop)
}
function init(){
 cancelAnimationFrame(anim);points=combo=time=0;pointer=tip=null;stars=[]
 record=saved('yoiBest'+id,0);game=(makers[id]||tasting)()
 $('rules').textContent=rules[id]||'店主「いらっしゃい、ひとつどうぞ！」'
}
function start(){
 init();stage='play';$go.hidden=true;last=performance.now();render(0);anim=requestAnimationFrame(loop)
}
function input(type,e){
 const b=board.getBoundingClientRect()
 game[type]?.((e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height)
 if(stage!=='play')render(0)
}
board.onpointerdown=e=>{
 if(stage!=='play'||(pointer!==null&&id!==2))return
 if(id!==2){pointer=e.pointerId;board.setPointerCapture(pointer)}
 input('down',e)
}
board.onpointermove=e=>{if(stage==='play'&&pointer===e.pointerId)input('move',e)}
function release(e){
 if(pointer!==e.pointerId)return
 pointer=null
 if(stage==='play')input(e.type==='pointerup'?'up':'cancel',e)
}
board.onpointerup=board.onpointercancel=release
addEventListener('keydown',e=>{
 if(!e.repeat&&playing&&stage==='play'&&id===2&&['KeyF','KeyJ'].includes(e.code))game.down(e.code==='KeyF'?150:570)
})
$go.onclick=start
$('back').onclick=()=>{
 playing=false;stage='closed';pointer=null;cancelAnimationFrame(anim)
 $('overlay').hidden=true;$('hud').hidden=false;callback()
}
export function openStall(n,name,done){
 playing=true;ambience(0,0);callback=done;id=n;$('hud').hidden=true;$('overlay').hidden=false
 $('title').textContent=name;init();stage='preview';render(0)
 $go.hidden=false;$go.textContent='遊ぶ'
 if(!makers[id]){$score.textContent=snacks.has(n)?'おかわり':'夜店の味見';start();return}
 $score.textContent=goals[id]+'点で祭り印　'+(stamps.has(id)?'取得済み':'最高 '+record+'点')
}

// Layered filtered noise follows the grill and the water basin.
let rustle,sizzle,runningWater,lastZone,streetVolume=.5
function surroundings(){
 const b=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
 const d=b.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=random()*2-1
 function layer(hz,type){
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  src.buffer=b;src.loop=true;filter.type=type;filter.frequency.value=hz;gain.gain.value=0
  src.connect(filter).connect(gain).connect(audio.destination);src.start()
  return gain.gain
 }
 rustle=layer(470,'bandpass');sizzle=layer(4700,'highpass');runningWater=layer(1500,'bandpass')
}
export function ambience(x,z){
 if(!rustle)return
 const at=(a,b)=>Math.max(0,1-hypot(x-a,z-b)/5)
 const volume=enabled&&!playing&&!document.hidden?1:0
 streetVolume=.31+.55*at(-3,0)+.55*at(3,-18)+.6*at(22,36)
 const t=audio.currentTime
 rustle.setTargetAtTime(volume*(z< -21?.014:.048),t,.3)
 sizzle.setTargetAtTime(volume*.074*(at(-3,6)+at(3,-12)+at(3,0)),t,.18)
 runningWater.setTargetAtTime(volume*.13*at(-6,-24.5)+volume*.065*Math.max(0,1-Math.abs(z-36)/6),t,.22)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio?.suspend();else if(enabled)audio?.resume()})
