// Independent tables share the festival's score, sound and particle effects.
const {sin,cos,PI,hypot,random}=Math
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const ivory='#fff1cd',amber='#ffcb62',mint='#76f4d4',ink='#17162d'
const dyes=['#f35750','#2caccd','#eea423','#9966cd','#21987d']
export function arcade(id,api){
 const {c,bg,rect,line,text,ring,oval,ball,pop,tone,award,finish,hard}=api
 const t=()=>api.time
 function field(top,bottom){
  bg(top,bottom)
  for(let j=0;j<6;j++)for(let i=0;i<7;i++)for(let r=24;r<=60;r+=12)
   ring(120*i+(j%2)*60,136+j*120,r,'#ffeabb0e',2)
 }
 function bar(a,b){
  rect(0,0,720,84,'#0d1029de',0)
  text(a,176,44,31,ivory);text(b,532,44,30,amber)
 }
 function hoop(x,y,r,col){
  for(let i=0;i<3;i++){
   c.beginPath();c.ellipse(x,y+5-i*3,r-i, .49*r-i,0,0,2*PI)
   c.lineWidth=14-i*4;c.strokeStyle=['#55192a',col,'#fff5c6'][i];c.stroke()
  }
 }
 function toss(){
  let left=7,drag,flight,chain=0,best=0,hits=0
  const posts=Array.from({length:9},(_,i)=>({i,x:0,y:184+149*Math.floor(i/3),value:[5,3,2][Math.floor(i/3)],lit:0}))
  function pos(p,u){
   return 144+p.i%3*216+sin(u*(hard?2.15:1.35)+Math.floor(p.i/3)*2)*(p.i<3?76:hard?51:p.i<6?41:0)
  }
  function down(x,y){if(!flight&&left)drag={x,y,dx:0,dy:0}}
  function move(x,y){
   if(!drag)return
   drag.dx=clamp((drag.x-x)*1.95,-303,303)
   drag.dy=clamp((y-drag.y)*2.65,0,594)
  }
  function up(){
   if(!drag)return
   if(drag.dy>80){
    flight={start:t(),x:360+drag.dx,y:710-drag.dy}
    left--;tone(315,.27,.06,805)
   }
   drag=null
  }
  function draw(dt){
   field('#602438','#230f23')
   for(let row=0;row<3;row++){
    const y=184+row*149
    rect(20,y-34,680,110,'#461824')
    rect(20,y-38,680,87,'#ae5634')
    for(let j=0;j<8;j++)line(26,y-30+j*10,695,y-30+j*10,'#ffdb8f28',2)
    line(26,y+51,695,y+51,'#efb767',5)
   }
   for(let p of posts){
    const x=p.x=pos(p,t()),y=p.y
    oval(x+10,y+5,62,29,'#1b0d225e')
    oval(x,y,52,24,p.lit>t()?mint:'#742433')
    rect(x-15,y-55,30,58,'#ffcf79')
    line(x-6,y-50,x-6,y,'#fff4ca',5)
    ball(x,y-51,31,ivory,dyes[Math.floor(p.i/3)],'#6b1a24')
    text(p.lit?'✓':p.value,x,y-51,31,ink)
    if(p.lit)hoop(x,y,49,mint)
   }
   if(flight){
    const u=Math.min(1,(t()-flight.start)/.64),x=360+(flight.x-360)*u,y=710+(flight.y-710)*u
    oval(x,y,60,24,'#120c204d');hoop(x,y-154*sin(PI*u),68-16*u,amber)
    if(u>=1){
     const target=posts.find(p=>hypot(p.x-x,(p.y-y)*1.45)<(hard?40:54))
     if(target&&!target.lit){
      const n=target.value+Math.min(3,chain++)
      hits++;best=Math.max(best,chain);target.lit=t()+.87;award(n)
      pop(x,y,chain>1?chain+'連続  +'+n:'入った！ +'+n);tone(514+chain*64,.32,.12,1210)
     }else{chain=0;pop(x,y,target?'獲得済み':'はずれ',ivory);tone(212,.21,.06,88)}
     flight=null
     if(!left)finish()
    }
   }else if(left){
    if(drag){
     const x=360+drag.dx,y=710-drag.dy
     for(let i=1;i<=18;i++){const u=i/18;oval(360+drag.dx*u,710-drag.dy*u-154*sin(PI*u),4,4,ivory)}
     hoop(x,y,51,mint)
    }
    hoop(360,693,76,amber)
    text(drag?'離して投げる':'画面を下に引く',360,604,29)
   }
   bar('残り '+left+' 投',chain+' 連続　最高 '+best)
  }
  return {draw,down,move,up,cancel(){drag=null},result:()=>hits+' / 7 成功　最長 '+best+'連続。奥の赤は5点。'}
 }
 function fishing(){
  const items=Array.from({length:12},(_,i)=>({i,x:0,y:0,k:i%5,phase:i*2.4}))
  let hook=null,stock=3,caught=0,goal=0,stress=0
  function down(x,y){
   const dist=q=>hypot(q.x-x,q.y-y)
   const item=items.filter(q=>!q.until&&dist(q)<68).sort((a,b)=>dist(a)-dist(b))[0]
   if(!item)return
   hook={item,x:item.x,y:item.y,dx:x-item.x,dy:y-item.y};stress=0;tone(380,.1,.06,620)
  }
  function move(x,y){if(hook){hook.x=x-hook.dx;hook.y=y-hook.dy}}
  function release(){hook=null;stress=0}
  function draw(dt){
   field('#12758d','#081739')
   rect(12,92,696,105,'#462235',22)
   for(let i=0;i<8;i++)line(32+i*93,109,32+i*93,181,'#8a4742',4)
   text('ここまで釣り上げる',360,142,34,ivory)
   line(25,197,695,197,amber,6)
   for(let j=0;j<28;j++)oval(j*127%720+sin(t()+j)*22,227+j*211%570,24+10*sin(j+t()),2,'#adfff326')
   for(const q of items){
    if(q.until>t())continue
    q.until=0
    const held=q===hook?.item
    if(held){
     const dx=hook.x-q.x,dy=hook.y-q.y,d=hypot(dx,dy),speed=hard?280:350
     const u=Math.min(1,speed*dt/Math.max(d,.001))
     q.x=clamp(q.x+dx*u,45,675);q.y=clamp(q.y+dy*u,110,732)
     stress=clamp(stress+dt*clamp((d-72)/65,-.65,hard?3.8:2.8),0,1)
     if(stress>=1){stock--;pop(q.x,q.y,'糸が切れた！','#ff9580');tone(180,.32,.08,64);release();if(!stock)finish()}
     else if(q.y<197){
      const n=q.k===goal?4:1;award(n);caught++
      if(n===4)goal=(goal+1+Math.floor(random()*4))%5
      q.until=t()+1.15;release();tone(650,.21,.07,1300);pop(q.x,256,n===4?'当たり！ +4':'+1');continue
     }
    }else{
     const u=t()*(hard?1.88:1.14)+q.phase
     q.x=108+q.i%4*166+sin(u)*35
     q.y=325+Math.floor(q.i/4)*166+cos(u*1.41)*38
    }
    const x=q.x,y=q.y
    oval(x+6,y+18,63,51,'#09193388')
    if(q.k===goal)ring(x,y,63+sin(t()*5)*3,amber,5)
    ball(x,y,54,'#fff7df',dyes[q.k],'#331445')
    c.save();c.translate(x,y);c.rotate(.48*sin(q.phase+t()))
    for(let j=-1;j<=1;j++){
     c.beginPath();c.moveTo(-47,j*14);c.bezierCurveTo(-20,j*14+38,22,j*14-38,47,j*14)
     c.strokeStyle=j?'#fff0cebb':ivory;c.lineWidth=j?3:6;c.stroke()
    }
    c.restore();oval(x-21,y-27,14,7,'#ffffffc4',-.63);ring(x,y-58,10,ivory,4)
   }
   if(hook){
    line(hook.x,hook.y-57,hook.item.x,hook.item.y-58,stress>.5?'#ff5737':ivory,5)
    rect(145,738,430,46,ink);rect(156,748,408*(1-stress),25,stress>.5?'#ff5737':mint)
    text('糸の強さ',360,760,22,ink)
   }
   bar('糸 '+stock+'　本　'+Math.max(0,Math.ceil(32-t()))+' 秒','金の輪は 4 点')
   if(t()>=32)finish()
  }
  return {draw,down,move,up:release,cancel:release,result:()=>caught+'個釣れた！　残った糸 '+stock+'本'}
 }
 function smart(){
  const pins=[],values=[2,5,1,8,1,5,2]
  for(let j=0;j<6;j++)for(let i=0;i<6+j%2;i++)
   pins.push({x:125+i*94-j%2*47,y:214+j*75,r:(i+j)%4===2?23:11,lit:0})
  let marble,aim=360,left=6,nudge=0,bounce=0,bonus=0,trail=[],drag=false,jackpots=0
  function down(x){
   if(marble){
    if(nudge){marble.vx+=x>360?213:-213;nudge--;tone(218,.11,.08,455)}
   }else if(left){drag=true;aim=clamp(x,53,667)}
  }
  function move(x){if(drag)aim=clamp(x,53,667)}
  function up(){
   if(!drag)return
   drag=false;left--;marble={x:aim,y:123,vx:0,vy:72,start:t()};nudge=hard?1:2;bounce=bonus=0;trail=[]
   tone(410,.17,.09,166)
  }
  function step(dt){
   const b=marble
   b.vy+=1030*dt;b.x+=b.vx*dt;b.y+=b.vy*dt
   if(b.x<46||b.x>674){b.x=clamp(b.x,46,674);b.vx*=-.7}
   if(b.y<109){b.y=109;b.vy=Math.abs(b.vy)}
   for(const p of pins){
    let dx=b.x-p.x,dy=b.y-p.y,d=hypot(dx,dy)
    if(d>=p.r+15||!d)continue
    dx/=d;dy/=d
    b.x=p.x+dx*(p.r+15);b.y=p.y+dy*(p.r+15)
    const v=b.vx*dx+b.vy*dy
    if(v>=0)continue
    b.vx-=1.68*v*dx;b.vy-=1.68*v*dy
    if(Math.abs(b.vx)<24)b.vx+=dx<0?-49:49
    if(p.lit<=t()&&-v>40){
     p.lit=t()+.4;tone(p.r===23?884:465,.09,.035,640)
     if(p.r===23&&++bounce%3===0){bonus+=2;pop(p.x,p.y,'反射 +2')}
    }
   }
   if(b.y>655||t()-b.start>8){
    const bin=clamp(Math.floor((b.x-31)/94),0,6),n=values[bin]+bonus
    const big=values[bin]===8;if(big)jackpots++
    award(n);pop(78+bin*94,685,(big?'大当たり ':'')+'+'+n)
    tone(370+n*60,.33,.1,1350);marble=null
    if(!left)finish()
    else values.push(...values.splice(0,1+Math.floor(random()*6)))
   }
  }
  function draw(dt){
   field('#134548','#081832')
   rect(14,86,692,660,'#c98c51',23);rect(30,90,660,638,'#10363b',17)
   for(let i=0;i<6;i++){
    const y=177+i*78
    for(let j=0;j<7;j++){
     const x=78+j*94
     for(let k=0;k<5;k++)oval(x+sin(k*PI*.4)*16,y+cos(k*PI*.4)*16,9,16,'#fed1800c',-k*PI*.4)
    }
   }
   for(let i=0;i<24;i++)for(const x of [22,698])oval(x,105+i*27,5,5,(i+Math.floor(t()*6))%4===0?ivory:'#6d3f28')
   for(let j=0;j<7;j++){
    const x=78+94*j
    rect(x-45,657,90,67,values[j]===8?'#b02d31':'#20152a')
    text(values[j],x,691,38,values[j]===8?amber:ivory)
   }
   for(const p of pins){
    oval(p.x+3,p.y+6,p.r+1,p.r+1,'#091d29')
    ball(p.x,p.y,p.r,ivory,p.lit>t()?mint:p.r===23?'#ef6247':'#dfa14e','#4f292d')
    if(p.r===23)ring(p.x,p.y,17,ivory,2)
   }
   const steps=Math.max(1,Math.ceil(dt*180))
   for(let i=0;i<steps&&marble;i++)step(dt/steps)
   if(marble){
    trail.push([marble.x,marble.y]);if(trail.length>9)trail.shift()
    trail.forEach(([x,y],j)=>oval(x,y,j+2,j+2,'#a5fdff46'))
    ball(marble.x,marble.y,16,'white','#cedaea','#264571')
   }else if(left){
    line(aim,142,aim,189,amber,3)
    ball(aim,123,17,'white','#cedaea','#264571')
   }
   bar('残り '+left+' 球','赤釘 '+bounce%3+' / 3　+'+bonus)
   text(marble?'◀　左右をタップで揺らす　残り '+nudge+'　▶':'左右に動かし、離して落とす',360,772,28,ivory)
  }
  return {draw,down,move,up,cancel(){drag=false},result:()=> '大当たり '+jackpots+'回。赤い釘に3回当たると追加点。'}
 }
 function stars(){
  const cells=[],marks=['梅','波','月','藤','葉']
  let chain=[],loop=false,moves=12,burst=[],best=0,loops=0
  const color=()=>Math.floor(random()*(hard?5:4))
  for(let j=0;j<6;j++)for(let i=0;i<6;i++)cells.push({x:95+i*106,y:161+j*106,k:color(),i,j,dy:0})
  const adjacent=(a,b)=>Math.abs(a.i-b.i)+Math.abs(a.j-b.j)===1
  function playable(){
   if(!cells.some(a=>cells.filter(b=>b.k===a.k&&adjacent(a,b)).length>=2))
    cells[1].k=cells[6].k=cells[0].k
  }
  playable()
  function select(x,y){
   const q=cells.find(a=>hypot(x-a.x,y-a.y)<47)
   if(!q||loop)return
   const prev=chain.at(-1)
   if(!prev){chain.push(q);tone(390,.13,.05);return}
   if(!adjacent(prev,q)||q.k!==prev.k)return
   if(chain.at(-2)===q){chain.pop();return}
   if(chain.includes(q)){loop=true;tone(1180,.43,.11,1570);return}
   chain.push(q);tone(390+chain.length*58,.18,.06)
  }
  function reset(){chain=[];loop=false}
  function up(){
   if(chain.length<3){reset();return}
   const gone=loop?cells.filter(a=>a.k===chain[0].k):chain
   const n=gone.length+Math.max(0,chain.length-3)*2
   if(loop)loops++
   best=Math.max(best,chain.length);moves--;award(n)
   pop(chain.at(-1).x,chain.at(-1).y,(loop?'一斉開花！ ':'')+'+'+n)
   tone(180,.46,.12,52)
   for(const a of gone)burst.push({x:a.x,y:a.y,col:dyes[a.k],age:0})
   for(let i=0;i<6;i++){
    let col=cells.filter(q=>q.i===i),kept=col.filter(q=>!gone.includes(q)).map(q=>({k:q.k,j:q.j}))
    for(let j=5;j>=0;j--){
     const next=kept.pop()
     col[j].k=next?next.k:color();col[j].dy=next?(next.j-j)*106:-106*(j+1)
    }
   }
   playable();reset()
   if(!moves){for(const q of cells)q.dy=0;finish()}
  }
  function draw(dt){
   field('#211739','#07152e')
   for(const q of cells){
    q.dy=Math.min(0,q.dy+dt*1800)
    const x=q.x,y=q.y+q.dy
    if(y<90)continue
    const lit=chain.includes(q)||loop&&chain[0].k===q.k
    oval(x,y+5,46,46,ink);ball(x,y,42,ivory,dyes[q.k],'#371535')
    ring(x,y,45,lit?ivory:'#fff7cd44',lit?6:2)
    text(marks[q.k],x,y,33,ink)
   }
   for(let i=1;i<chain.length;i++){
    const a=chain[i-1],b=chain[i]
    line(a.x,a.y,b.x,b.y,'#fffad9b0',9)
   }
   burst=burst.filter(b=>(b.age+=dt)<.48)
   for(const b of burst)for(let j=0;j<14;j++){
    const u=b.age/.48,r=86*u,a=j*PI/7
    oval(b.x+cos(a)*r,b.y+sin(a)*r+u*u*24,5-4*u,5-4*u,j%2?ivory:b.col)
   }
   bar('残り '+moves+' 手','最長 '+best+' 玉')
   text(loop?'同じ色がすべて開く！':chain.length?chain.length+' 玉　つなぎ中':'四角く囲んで、一斉開花',360,767,30,amber)
  }
  let px,py
  function down(x,y){px=x;py=y;select(x,y)}
  function move(x,y){
   if(!chain.length)return
   const steps=Math.ceil(hypot(x-px,y-py)/22)
   for(let i=1;i<=steps;i++)select(px+(x-px)*i/steps,py+(y-py)*i/steps)
   px=x;py=y
  }
  return {draw,down,move,up,cancel:reset,result:()=>'最長 '+best+' 玉　一斉開花 '+loops+'回'}
 }
 function shateki(){
  const prizes=Array.from({length:12},(_,i)=>({
   row:Math.floor(i/4),slot:i%4,tilt:0,fall:null,flash:0
  }))
  let left=8,aim,impact,chain=0,hits=0,best=0,lock=0,done=false
  function location(p){
   const speed=[2.05,1.42,.83][p.row]*(hard?1.58:1)
   return [120+160*p.slot+sin(t()*speed+p.row*2)*[62,43,hard?35:0][p.row],200+p.row*190]
  }
  function prize(p,x,y){
   c.save();c.translate(x,y)
   if(p.fall!==null){
    const u=t()-p.fall
    c.translate(p.dir*u*108,730*u*u-145*u);c.rotate(p.dir*5*u)
    c.globalAlpha=Math.max(0,1-u*1.7)
   }else c.rotate(p.tilt*.37)
   if(p.row===2){
    rect(-49,-41,98,94,'#752334',8)
    rect(-46,-39,92,84,'#148d9a',6)
    rect(-51,-49,102,24,'#53c7c6',5)
    rect(-8,-50,16,96,amber,1)
    for(let k of [-1,1])oval(14*k,-51,18,9,amber,k*-.47)
    rect(-30,-14,60,34,ivory,5);text('菓子',0,4,21,ink)
   }else{
    const gold=p.row===0
    ball(0,5,53,ivory,gold?'#ffa920':'#e44129',gold?'#ab460b':'#8b1326')
    oval(0,-10,42,29,'#fff0cc')
    for(const k of [-1,1]){
     oval(k*17,-10,8,9,ink);oval(k*15,-13,2,3,'white')
     line(9*k,-22,27*k,-25,ink,4)
     line(9*k,3,25*k,8,'#752334',3)
     line(31*k,25,36*k,15,ivory,3)
    }
    text(gold?'福':'祭',0,32,23,ivory)
   }
   if(p.flash>t())ring(0,0,56,ivory,5)
   c.restore()
  }
  function down(x,y){if(left&&t()>=lock)aim={x,y}}
  function move(x,y){if(aim)aim={x,y}}
  function up(){
   if(!aim)return
   const {x,y}=aim;aim=null
   if(x<0||x>720||y<85||y>682)return
   left--;lock=t()+.34;impact={x,y,start:t()}
   let p=prizes.find(q=>{
    const [a,b]=location(q)
    return q.fall===null&&hypot(x-a,y-b)<56
   })
   if(!p){chain=0;pop(x,y,'はずれ',ivory);tone(190,.14,.05,90);return}
   const [a,b]=location(p)
   if(!p.tilt&&hypot(x-a,y-b)>(hard?29:39)){
    p.tilt=x<a?-1:1;p.flash=t()+.23;chain=0
    pop(a,b,'あと一回！',ivory);tone(312,.13,.08,163);return
   }
   p.dir=x<a?-1:1;p.fall=t();hits++;chain++;best=Math.max(chain,best)
   const swept=prizes.every(q=>q.row!==p.row||q.fall!==null)
   const score=[5,3,2][p.row]+Math.min(2,chain-1)+(swept?5:0)
   award(score);pop(a,b,(swept?'一段制覇！':chain>1?chain+'連続 ':'獲得！')+' +'+score)
   tone(490+chain*68,.25,.1,1230)
  }
  function draw(){
   field('#832536','#220e24')
   for(let j=0;j<3;j++){
    const y=200+j*190
    rect(17,y-88,686,161,'#39172bc4',10)
    for(let k=0;k<15;k++)line(27+k*47,y-78,27+k*47,y+57,'#fff2ad10',3)
    const glow=c.createLinearGradient(0,y-87,0,y+50)
    glow.addColorStop(0,'#ffb34860');glow.addColorStop(1,'#ff944400')
    rect(20,y-87,680,143,glow)
    rect(14,y+52,692,37,'#6c2b1c',6);rect(14,y+52,692,9,'#e19a53',4)
    rect(295,y+57,130,35,ivory,4);text(['福　5点','祭　3点','菓子 2点'][j],360,y+75,23,ink)
   }
   for(const p of prizes)if(p.fall===null||t()-p.fall<.6)prize(p,...location(p))
   bar('残り '+left+' 回',chain+' 連続　'+hits+' 個獲得')
   for(let j=0;j<8;j++)oval(178+52*j,715,14,14,j<left?amber:'#623343')
   text('一段すべて落とすと ＋5 点',360,764,28,ivory)
   if(aim){
    ring(aim.x,aim.y,hard?29:39,ivory,4)
    oval(aim.x,aim.y,5,5,ivory)
   }
   if(impact&&t()<lock)ring(impact.x,impact.y,9+170*(t()-impact.start),amber,4)
   if(!left&&!done&&t()>lock+.32){done=true;finish()}
  }
  return {draw,down,move,up,cancel(){aim=null},result:()=>hits+'個獲得　最長 '+best+'連続'}
 }
 return ({16:shateki,12:toss,13:fishing,14:smart,15:stars})[id]()
}
