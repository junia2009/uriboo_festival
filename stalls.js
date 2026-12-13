const $=id=>document.getElementById(id),board=$('board'),c=board.getContext('2d')
export let playing=false
export const stamps=new Set()
try{for(let n of JSON.parse(localStorage.uribooStamps||'[]'))if([0,1,2].includes(n))stamps.add(n)}catch{}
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
 audio=new AudioContext();audio.resume()
 let beat=0
 setInterval(()=>{
 if(!enabled||playing||document.hidden)return
 let n=beat++%32
 if([0,3,4,6].includes(n%8))tone(160,.31,.075,52)
 if(n%4===2)tone(1650,.125,.015)
 let note=[659,740,880,988,880,740,659,0,494,659,740,659,494,440,494,0][n>>1]
 if(note&&n%2===0)tone(note,.52,.023,note*1.012)
 },224)
}
$('sound').onclick=()=>{enabled=!enabled;$('sound').textContent=enabled?'音　入':'音　切';audio?.resume()}
let id,running=false,score,attempts,time,last,fish,callback,anim
const rules=['泳ぐ金魚をタップ。ポイを5回使って3匹すくおう。','赤い線が金色の帯に入ったらタップ。5回中3回で完成！','輪が太鼓のふちと重なる瞬間にタップ。8拍中5回で成功！']
const treats=['','','','パリッとした飴の中に、甘酸っぱいりんご。','ソースと青のりの香り。焼きたてをひと舟。','雲みたいな綿あめ。ひと口でふわっと溶けた。','炭火で焼いた醤油の香ばしい匂い。','カラン、とビー玉が鳴った。冷たい夏の一杯。']
const goal=[3,3,5],limit=[5,5,8]
function oval(x,y,w,h,fill){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()
}
function label(txt,y,size=40){
 c.fillStyle='#fff4d4';c.font='bold '+size+'px serif';c.textAlign='center';c.fillText(txt,400,y)
}
function draw(){
 c.fillStyle=id===0?'#14627a':'#34233b';c.fillRect(0,0,800,500)
 if(id===0){
 for(let i=0;i<18;i++){c.strokeStyle='#a8f3f52a';c.beginPath();c.arc(i*173%800,i*97%500,30+15*Math.sin(time+i),0,7);c.stroke()}
 for(let f of fish){
 c.save();c.translate(f.x,f.y);c.scale(Math.sign(f.v),1);c.rotate(.14*Math.sin(time*4+f.y))
 oval(-36,0,22,19,'#ff9761');oval(0,0,35,22,'#ff472a');oval(-6,-7,14,10,'#ffebbf');oval(20,-5,5,5,'#271726');c.restore()
 }
 }else if(id===1){
 oval(400,240,151,109,'#eefcff');oval(400,207,134,84,'#ff8394')
 for(let j=0;j<score*9;j++)oval(300+j*47%201,194+j*19%60,13,17,'#cf1f46')
 c.fillStyle='#3b90bc';c.fillRect(240,256,320,95);label('氷',329,68)
 c.fillStyle='#fff9db';c.fillRect(70,397,660,30);c.fillStyle='#edb12d';c.fillRect(319,383,162,58)
 c.fillStyle='#ed3023';c.fillRect(394+330*Math.sin(time*3),366,12,93)
 }else if(id===2){
 oval(400,250,165,165,'#aa3019');oval(400,250,150,150,'#ffdd99');oval(400,250,127,127,'#58242a')
 c.lineWidth=9;c.strokeStyle='#fffaee';c.beginPath();c.arc(400,250,250-140*(time%1),0,7);c.stroke()
 label(String(Math.min(8,1+Math.floor(time))),270,65)
 }else{
 label(['','','','りんご飴','たこ焼き','綿あめ','とうもろこし','ラムネ'][id],285,74)
 }
}
function status(){
 $('score').textContent='成功 '+score+' / '+goal[id]+'　　残り '+(limit[id]-attempts)+'回'
}
function finish(){
 running=false;let won=score>=goal[id],fresh=!stamps.has(id)
 if(won){
 stamps.add(id);try{localStorage.uribooStamps=JSON.stringify([...stamps])}catch{}
 tone(660,.65,.1,1320)
 }
 $('score').textContent=won?(fresh&&stamps.size===3?'三つの印が揃った！ 境内で花火を見上げよう。':fresh?'お見事！ 祭り印を獲得！':'お見事！ 成功 '+score+'回'):'成功 '+score+'回。あと'+(goal[id]-score)+'回で祭り印！'
 $('go').hidden=false;$('go').textContent='もう一度'
}
let tapped=false
function loop(now){
 if(!running)return
 let dt=Math.min(.06,(now-last)/1000);last=now
 let before=time;time+=dt
 if(id===2){
 if(before%1<.75&&time%1>=.75)tone(155,.22,.07,60)
 if(Math.floor(time)>Math.floor(before)){attempts++;tapped=false;status();if(attempts===8)return finish()}
 }
 for(let f of fish){
 f.x+=f.v*dt;f.y+=Math.sin(time*3+f.v)*dt*26
 if(f.x<48||f.x>752)f.v*=-1
 }
 draw();anim=requestAnimationFrame(loop)
}
board.onpointerdown=e=>{
 if(!running||tapped)return
 const b=board.getBoundingClientRect(),x=(e.clientX-b.left)*800/b.width,y=(e.clientY-b.top)*500/b.height
 let hit=false
 if(id===0){
 let i=fish.findIndex(f=>Math.hypot(x-f.x,y-f.y)<57)
 if(i>=0){fish.splice(i,1);hit=true}
 }else if(id===1)hit=Math.abs(330*Math.sin(time*3))<=81
 else{hit=Math.abs(time%1-.75)<.17;tapped=true}
 if(hit)score++
 if(id!==2)attempts++
 tone(hit?740:135,.24,.12,hit?1046:70);status()
 if(id!==2&&(attempts===limit[id]||score>=goal[id])){draw();finish()}
}
function reset(){
 score=attempts=time=0;tapped=false
 fish=Array.from({length:9},(_,i)=>({x:120+(i%3)*260,y:60+i*46,v:(Math.random()*118+87)*(i%2?1:-1)}))
 draw()
}
$('go').onclick=()=>{
 if(id>2){$('score').textContent=treats[id];$('go').hidden=true;tone(520,.45,.08,780);return}
 reset();status();$('go').hidden=true;running=true;last=performance.now();anim=requestAnimationFrame(loop)
}
$('back').onclick=()=>{
 running=playing=false;cancelAnimationFrame(anim);$('overlay').hidden=true;$('hud').hidden=false;callback()
}
export function openStall(n,name,done){
 playing=true;callback=done;id=n;$('hud').hidden=true;$('overlay').hidden=false
 $('title').textContent=name;$('rules').textContent=rules[n]||'店主「いらっしゃい！」'
 $('go').hidden=false;$('go').textContent=n<3?'遊ぶ':'いただく'
 $('score').textContent=n>2?'夜店の味見':stamps.has(n)?'祭り印　取得済み':'成功すると祭り印がもらえます'
 reset()
}
