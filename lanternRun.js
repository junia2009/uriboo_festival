import * as T from 'three'
import {height} from './route'
const $=id=>document.getElementById(id)
// One fixed route makes times and chains comparable across attempts.
const lanes=[0,-1,-1,0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0]
export function lanternRun(world,bloom,tone){
 const group=new T.Group();world.add(group);group.visible=false
 const hoop=new T.TorusGeometry(.319,.022,7,32),orb=new T.OctahedronGeometry(.181,0)
 const brass=new T.MeshBasicMaterial({color:0xffcb42,fog:false})
 const pearl=new T.MeshBasicMaterial({color:0xfffbd7,fog:false})
 const marks=lanes.map((lane,i)=>{
  const g=new T.Group(),z=45.6-i*4
  g.position.set(lane*1.49,height(z)+1.06,z)
  g.add(new T.Mesh(hoop,brass),new T.Mesh(orb,pearl))
  const light=new T.Sprite(bloom);light.scale.setScalar(2.75);g.add(light)
  group.add(g);return g
 })
 let state='off',lane=0,score=0,chain=0,max=0,delay=0,next=0,count=0,elapsed=0,old=0
 function shift(direction){lane=Math.max(-1,Math.min(1,lane+direction))}
 $('left').onpointerdown=()=>shift(-1);$('right').onpointerdown=()=>shift(1)
 addEventListener('keydown',e=>{
  if(state!=='running'||e.repeat)return
  if(['ArrowLeft','KeyA'].includes(e.code))shift(-1)
  if(['ArrowRight','KeyD'].includes(e.code))shift(1)
  if(e.code==='Escape')$('stop').click()
 })
 function start(){
  state='running';group.visible=true;for(const m of marks)m.visible=true
  next=lane=score=chain=count=max=elapsed=0;delay=2.5;$('guide').hidden=true
  $('race').hidden=false;$('result').hidden=true;$('feedback').textContent=''
  $('raceStats').textContent='左右に移動して、金の灯りを集めよう'
  try{old=Number(localStorage.yoiBestRun)||0}catch{}
 }
 function stop(){
  state='off';group.visible=false;$('race').hidden=$('result').hidden=true
 }
 function update(p,dt){
  if(state!=='running')return 0
  if(delay>0){
   const before=Math.ceil(delay);delay-=dt
   if(before!==Math.ceil(delay))tone(490,.18,.08)
   $('feedback').textContent=Math.ceil(delay)||'出発'
   return 0
  }
  elapsed+=dt
  const speed=3.77+next*.108
  p.x+=(1.49*lane-p.x)*(1-Math.exp(-dt*13));p.z-=speed*dt;p.y=height(p.z)
  if(elapsed>.47&&next===0)$('feedback').textContent=''
  for(let i=next;i<marks.length;i++){
   let m=marks[i];m.children[1].rotation.y=elapsed*4+i
   m.position.y=height(m.position.z)+1.15+.092*Math.sin(5*elapsed+i)
  }
  const hint=$('guide')
  hint.hidden=next>=lanes.length
  if(!hint.hidden){
   hint.textContent=lanes[next]<lane?'◀　左へ':lanes[next]>lane?'右へ　▶':'◆　直進'
   hint.style.left=(50+lanes[next]*20)+'%'
  }
  const m=marks[next]
  if(m&&p.z<=m.position.z+.17){
   const hit=Math.abs(p.x-m.position.x)<.76
   m.visible=false;next++
   if(hit){
    max=Math.max(max,++chain);count++
    const bonus=100+10*chain;score+=bonus
    tone(392*2**([0,2,4,7,9,12,14,16][(chain-1)%8]/12),.42,.12)
    $('feedback').textContent='＋'+bonus+'　'+chain+' 連'
   }else{
    chain=0;tone(170,.21,.08,98);$('feedback').textContent='惜しい！'
   }
   $('feedback').animate([{opacity:1,transform:'translateY(4px)'},{opacity:0,transform:'translateY(-22px)'}],{duration:600,fill:'forwards'})
  }
  $('raceStats').textContent='灯り　'+count+' / 18　　'+score+' 点'
  if(p.z< -25.7){
   state='done';$('result').hidden=false;$('race').hidden=true
   if(score>old)try{localStorage.yoiBestRun=score}catch{}
   $('headline').textContent=count===18?'十八灯、満開':count>=12?'灯りが届いた':'神社に到着'
   $('rating').textContent=count+' / 18 灯　・　最長 '+max+' 連　・　'+score+' 点'
   $('record').textContent=(score>old?'自己新記録　':'最高記録　')+Math.max(score,old)+' 点'
   tone(523,1,.12,1046)
   return 0
  }
  return speed
 }
 return {start,stop,update,get active(){return state!=='off'},get done(){return state==='done'}}
}
