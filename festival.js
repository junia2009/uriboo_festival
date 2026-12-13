import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import {openStall,playing,stamps,tone,sound,snacks,ambience} from './stalls'
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos}=Math
let seed=72
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:false}),world=new T.Scene(),eye=new T.PerspectiveCamera(66,1,.04,140)
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(1850000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false)
 eye.aspect=innerWidth/innerHeight;eye.fov=eye.aspect<.85?79:64;eye.updateProjectionMatrix()
}
resize();addEventListener('resize',resize)
world.fog=new T.FogExp2(0x493f5c,.019)
world.add(new T.HemisphereLight(0xffe8d6,0x9e7594,1.05))
const sun=new T.DirectionalLight(0xffd697,1.28);sun.position.set(3,5,2);world.add(sun)
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t
}
function gradient(c,h,colors){
 const g=c.createLinearGradient(0,0,0,h);for(let [a,b] of colors)g.addColorStop(a,b)
 c.fillStyle=g;c.fillRect(0,0,c.canvas.width,h)
}
const sky=new T.Mesh(new T.SphereGeometry(95,48,32),new T.MeshBasicMaterial({side:T.BackSide,fog:false,map:texture(2048,1024,(c,w,h)=>{
 gradient(c,h,[[0,'#050923'],[.31,'#152655'],[.426,'#645d98'],[.475,'#ef9480'],[.51,'#ffd391'],[1,'#422045']])
 for(let i=0;i<1800;i++){c.fillStyle='rgba(255,245,217,'+rand()+')';c.fillRect(rand()*w,rand()*436,1.2,1.2)}
 for(let i=0;i<135;i++){let x=rand()*w,y=370+rand()*120
 for(let j=0;j<15;j++){c.fillStyle='#29245318';c.beginPath();c.ellipse(x+rand()*85,y+rand()*5,rand()*44,rand()*3,0,0,7);c.fill()}}
})}));world.add(sky)
const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,10,7),rod=new T.CylinderGeometry(1,1,1,12),flat=new T.PlaneGeometry()
const matte=new T.MeshLambertMaterial(),lit=new T.MeshBasicMaterial(),batches=new Map(),tmp=new T.Object3D()
let parent=world
function shape(g,m,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
 let k=g.uuid+m.uuid+parent.uuid
 if(!batches.has(k))batches.set(k,{g,m,parent,list:[]})
 batches.get(k).list.push([tmp.matrix.clone(),new T.Color(color)])
}
const box=(col,x,y,z,w,h,d,rx,ry,rz,m=matte)=>shape(cube,m,col,x,y,z,w,h,d,rx,ry,rz)
const ball=(col,x,y,z,w,h,d,m=matte)=>shape(round,m,col,x,y,z,w,h,d)
const pole=(col,x,y,z,r,h,rx,rz)=>shape(rod,matte,col,x,y,z,r,h,r,rx,0,rz)
function panel(map,x,y,z,w,h,ry=0,rx=0){
 shape(flat,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.4}),0xffffff,x,y,z,w,h,1,rx,ry)
}
const bloom=new T.SpriteMaterial({map:texture(128,128,c=>{
 let g=c.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#ffb45bbb');g.addColorStop(.28,'#ff632d44');g.addColorStop(1,'#ef551100');c.fillStyle=g;c.fillRect(0,0,128,128)
}),blending:T.AdditiveBlending,depthWrite:false,transparent:true})
function glow(x,y,z,r){let s=new T.Sprite(bloom);s.position.set(x,y,z);s.scale.setScalar(r);world.add(s)}
for(let z=-20;z<=22;z+=7)for(let i=-6;i<=6;i++)glow(i*.85,3.59+i*i*.029,z,1.68)
const stone=texture(1024,1024,(c,w,h)=>{
 c.fillStyle='#242030';c.fillRect(0,0,w,h)
 for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
 let x=i*128+(j%2)*64,y=j*64,l=40+rand()*12
 c.fillStyle='#95868a';c.beginPath();c.roundRect(x+1,y+1,126,62,4);c.fill()
 c.fillStyle='rgb('+l+','+(l+2)+','+(l+14)+')';c.beginPath();c.roundRect(x+1,y+2,126,61,3);c.fill()}
 let data=c.getImageData(0,0,w,h)
 for(let i=0;i<data.data.length;i+=4){let v=rand()*24-12;for(let j=0;j<3;j++)data.data[i+j]+=v}c.putImageData(data,0,0)
})
stone.wrapS=stone.wrapT=T.RepeatWrapping;stone.repeat.set(3,15)
shape(flat,new T.MeshBasicMaterial({map:stone}),0xffffff,0,.003,-5,15,75,1,-pi/2)
const pool=new T.MeshBasicMaterial({map:texture(512,512,(c,w,h)=>{
 let g=c.createRadialGradient(256,256,0,256,256,256)
 g.addColorStop(0,'#ff9b47bc');g.addColorStop(.48,'#ff803a56');g.addColorStop(1,'#ff742000');c.fillStyle=g;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='destination-out'
 for(let i=0;i<8000;i++){c.fillStyle='rgba(0,0,0,'+rand()*.55+')';c.fillRect(rand()*w,rand()*h,rand()*35,2)}
}),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
function light(x,z,w,h){shape(flat,pool,0xffffff,x,.012,z,w,h,1,-pi/2)}
const timber=0x41232a
const stalls=[],people=[]
const names=['金魚すくい','かき氷','太鼓遊び','りんご飴','たこ焼き','綿あめ','焼きもろこし','ラムネ']

const shadow=new T.MeshBasicMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#0b0614ee');g.addColorStop(.55,'#10081277');g.addColorStop(1,'#16091300')
 c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
const foam=[],swimmers=[],locals=[]
const silk=new T.MeshLambertMaterial({map:texture(256,256,c=>{
 c.fillStyle='#e9deda';c.fillRect(0,0,256,256)
 for(let i=0;i<12;i++){
  let x=22+i%4*60,y=40+Math.floor(i/4)*82+i%2*27
  for(let j=0;j<5;j++){
   let a=j*pi*.4;c.fillStyle='#9a91a5';c.beginPath();c.ellipse(x+13*sin(a),y+13*cos(a),8,14,-a,0,7);c.fill()
  }
  c.fillStyle='#fff';c.fillRect(x-3,y-3,6,6)
 }
})})
function garment(profile){
 const g=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),20)
 return g
}
const robe=garment([[.173,.17],[.206,.21],[.189,.66],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]])
const sleeve=garment([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]])
function person(x,z,angle,walk=false,vendor=false){
 const p=new T.Group()
 world.add(p);parent=p;p.position.set(x,0,z);p.rotation.y=angle
 shape(flat,shadow,0xffffff,0,.025,0,1.06,1.26,1,-pi/2)
 const fabric=vendor?0x28344a:[0x345681,0x642754,0x33635e,0xb34257,0x40314e,0xc18d7d][Math.floor(rand()*6)]
 const obi=vendor?0xeee0bb:rand()>.5?0xea9632:0xb32e2c
 const skin=rand()>.5?0xf5ba90:0xd59572,hair=rand()>.5?0x201523:0x36202a
 const group=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);parent=g;return g}
 const body=group(0,0,0),arms=[],legs=[]
 shape(robe,vendor?matte:silk,fabric,0,0,0,1,1,.69)
 for(let k of [-1,1]){
  shape(cube,matte,0xffedcd,k*.037,1.267,.121,.029,.287,.018,0,0,k*.55)
  shape(cube,matte,fabric,k*.047,1.243,.135,.032,.262,.017,0,0,k*.55)
 }
 shape(rod,matte,obi,0,.999,0,.199,.191,.146)
 shape(rod,matte,0xf5cd84,0,.997,0,.201,.018,.149)
 if(!vendor)for(let k of [-1,1])ball(obi,k*.074,1,-.168,.105,.091,.073)
 else box(0xebe1cd,0,.822,.143,.326,.41,.021)
 for(let k of [-1,1]){
  arms.push(group(.196*k,1.339,0))
  shape(sleeve,vendor?matte:silk,fabric,0,0,0,1,1,1.29,0,0,.084*k)
  ball(skin,k*.038,-.478,.05,.044,.083,.046)
  legs.push(group(.083*k,.39,0))
  pole(0xd19b76,0,-.2,0,.048,.254)
  ball(0x452822,0,-.335,.026,.065,.031,.127)
  ball(0xefddc6,0,-.302,.03,.05,.029,.091)
 }
 const head=group(0,1.544,0)
 pole(skin,0,-.132,0,.069,.125)
 ball(skin,0,0,0,.119,.154,.126)
 ball(hair,0,.058,-.04,.136,.132,.131)
 ball(hair,0,.102,.048,.117,.066,.078)
 for(let k of [-1,1]){
  ball(hair,k*.103,.056,.048,.028,.087,.052)
  ball(skin,k*.116,-.01,0,.022,.037,.025)
  ball(0x311c21,k*.048,-.008,.116,.012,.009,.008)
  ball(hair,k*.048,.02,.116,.023,.004,.005)
  ball(0xe4866a,k*.066,-.036,.102,.022,.009,.008)
 }
 ball(skin,0,-.036,.124,.012,.017,.014);ball(0x983a3c,0,-.073,.112,.021,.004,.005)
 if(vendor)shape(rod,matte,0xfff5d6,0,.073,.004,.137,.041,.145)
 else if(rand()<.64){
  ball(hair,0,.153,-.107,.08,.079,.083)
  for(let i=0;i<5;i++)ball(0xff8464,.12,.101+.028*sin(i*1.256),.03+.028*cos(i*1.256),.017,.018,.018)
 }
 p.scale.setScalar(vendor?1.013:.88+rand()*.14)
 const actor={p,body,head,arms,legs,vendor,walk,speed:.65+.035*rand(),dir:cos(angle),start:x,seed:rand()*12}
 locals.push(actor);if(walk)people.push(actor)
 parent=world
}
const vapor=new T.SpriteMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#ffedd6bb');g.addColorStop(1,'#fff6f200');c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
function streetLife(t,dt){
 for(const a of locals){
  const {p,body,arms,legs,walk,vendor,speed,dir,start,head,seed}=a
  const stride=sin(t*speed*8.6+seed)
  if(walk){
   p.position.z+=speed*dt*dir
   if(p.position.z>18)p.position.z=-21
   if(p.position.z< -21)p.position.z=18
   let dz=p.position.z-eye.position.z
   let side=Math.sign(start),avoid=Math.abs(dz)<1.55&&Math.abs(start-eye.position.x)<.56
   let goal=avoid?(eye.position.x*side>1.32?.67:1.91)*side:start
   p.position.x+=(goal-p.position.x)*Math.min(1,dt*4)
   body.position.y=.022*Math.abs(stride)
   body.rotation.y=.09*stride
   for(let i=0;i<2;i++)legs[i].rotation.x=(i?1:-1)*stride*.36
  }
  p.visible=!walk||Math.hypot(p.position.x-eye.position.x,p.position.z-eye.position.z)>.38
  const facing=vendor&&Math.abs(p.position.z-eye.position.z)<2.45
  head.rotation.y=facing?Math.atan((eye.position.z-p.position.z)/p.position.x):.25*sin(t*.76+seed)
  head.rotation.x=vendor&&!facing?.28+.08*sin(3*t+seed):.055*sin(t*2+seed)
  head.position.y=1.544+body.position.y
  arms[0].rotation.x=vendor?-.94+.31*sin(t*3+seed):walk?stride*.29:-.41
  arms[1].rotation.x=vendor?-.86+.19*cos(t*3+seed):walk?-stride*.29:-.52
 }
 for(let {sprite,x,z,k} of foam){
  let a=(t*.63+k*.317)%1
  sprite.position.set(x+.116*sin(t*2+k),1.17+.81*a,z+.15*cos(t+k))
  sprite.scale.set(.2+.43*a,.21+.55*a,1);sprite.material.opacity=.28*sin(pi*a)
 }
 for(let {p,x,z,k} of swimmers){
  const a=t*.62+k
  p.position.set(x+.31*sin(2*a),1.155,z+1.24*sin(a))
  p.rotation.y=Math.atan2(-1.24*cos(a),.62*cos(a*2))+.09*sin(11*a)
 }
}
function stall(s,z,id){
 stalls.push({s,z,id})
 for(let a of [-1,1]){
 glow(s*2.54,1.87,z+a*1.99,1.8)
 glow(s*3.72,1.95,z+a*1.27,2.7)
 light(s*2.48,z+a*1.9,3.5,4)
 }
 shape(flat,shadow,0xffffff,s*2.95,.02,z,1.9,6,1,-pi/2)
 light(s*2.9,z,6.5,6)
 person(s*4.47,z,-s*pi/2,false,true)
 if(id===0)for(let j=0;j<12;j++){
  const p=new T.Group();world.add(p);parent=p
  const col=j===0?0xffbd29:j%4?0xfa3817:0x242330
  ball(col,0,0,0,.069,.029,.032,lit)
  for(let k of [-1,1])shape(round,lit,col,-.081,0,k*.012,.038,.009,.017,0,.53*k)
  ball(0xffd9ba,.024,.022,0,.016,.011,.017,lit)
  swimmers.push({p,x:s*3.22,z,k:j*2.39})
  parent=world
 }
 if(id===4||id===6)for(let k=0;k<14;k++){
  let sprite=new T.Sprite(vapor.clone());world.add(sprite)
  foam.push({sprite,k,x:3.2*s,z:z+(rand()-.5)*2})
 }

}
for(let s of [-1,1]){

 ;(s<0?[0,4,2,5,7,3]:[3,1,6,0,4,2]).forEach((id,i)=>stall(s,12-i*6,id))
 for(let j=0;j<6;j++)person(s*(1.05+(j%2)*.57),11-j*5.6,j%2?0:pi,true)
 for(let j=0;j<4;j++)person(s*2.12,6-j*6+rand(),s*pi/2)
}
for(let z of [-22,20]){
 let side=z<0?1:-1
 panel(texture(128,192,c=>{c.fillStyle='#ffe3a3';c.font='bold 72px serif';c.fillText('奉',28,80);c.fillText('納',28,164)}),0,5.02,z+side*.24,.71,1,side>0?0:pi)
}
for(let i=-4;i<=4;i++)glow(i,3.65,-29.43,2)
for(let s of [-1,1])for(let z of [-26,-23,18]){
 glow(s*3.55,1.82,z,3);light(s*3.55,z,5,5)
}
for(let i=0;i<58;i++){
 let a=i*2.4,r=34+rand()*12,x=r*sin(a),z=r*cos(a),h=5+rand()*9
 pole(timber,x,h/2,z,.3,h)
 for(let j=0;j<3;j++)ball(0x152235,x+rand()*4,h+rand()*3,z,2+rand()*3,3,3)
}
// Flatten articulated parts into one GPU batch per material and shape.
const poses=new Map()
for(let {g,m,parent,list} of batches.values()){
 const k=g.uuid+m.uuid+(parent===world?'fixed':'live')
 if(!poses.has(k))poses.set(k,{g,m,instances:[]})
 const out=poses.get(k).instances
 for(let [matrix,col] of list)out.push({matrix,col,parent})
}
batches.clear()
const motion=[],transform=new T.Matrix4(),hiddenMatrix=new T.Matrix4().makeScale(0,0,0)
for(let {g,m,instances} of poses.values()){
 const mesh=new T.InstancedMesh(g,m,instances.length)
 instances.forEach(({matrix,col},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
 if(instances[0].parent!==world){
  motion.push({mesh,instances});mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 }
 world.add(mesh)
}
function animateBatches(){
 for(const {p} of locals)p.updateMatrixWorld()
 for(const {p} of swimmers)p.updateMatrixWorld()
 for(const {mesh,instances} of motion){
  instances.forEach(({matrix,parent},i)=>{
   const visible=parent.visible&&parent.parent.visible
   mesh.setMatrixAt(i,visible?transform.multiplyMatrices(parent.matrixWorld,matrix):hiddenMatrix)
  })
  mesh.instanceMatrix.needsUpdate=true
 }
}
// Overlapping shells leave a short fading trail behind each spark.
const shells=Array.from({length:6},()=>{
 const geo=new T.BufferGeometry(),pos=new Float32Array(180*6*3),rgb=new Float32Array(pos.length)
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 const mesh=new T.Points(geo,new T.PointsMaterial({size:.168,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 mesh.frustumCulled=false;mesh.visible=false;world.add(mesh)
 return {mesh,geo,pos,rgb,t:6}
})
let age=10,finale=0,shellNo=0
function fireworks(dt){
 age+=dt;finale=Math.max(0,finale-dt)
 if(age>(finale?(finale<4?.43:.86):6.5)){
  age=0
  const s=shells[shellNo++%shells.length]
  s.mesh.position.set(finale?sin(shellNo*2.4)*9:rand()*14-7,16+rand()*7,-45)
  s.t=0;s.radius=finale?6+rand()*5:7;s.shape=shellNo%3
  const color=new T.Color([0xffc455,0xff659c,0x65faff,0xab84ff,0xff8038][shellNo%5])
  for(let i=0;i<180;i++){
   const hue=i%6===0?new T.Color(0xffebbd):color
   for(let j=0;j<6;j++)hue.clone().multiplyScalar((1-j/6)**2).toArray(s.rgb,18*i+j*3)
  }
  s.geo.attributes.color.needsUpdate=true
  if(started&&!playing)tone(96,1.27,.18,28)
 }
 for(const s of shells){
  s.t+=dt;s.mesh.visible=s.t<2.8
  if(!s.mesh.visible)continue
  for(let i=0;i<180;i++){
   const v=i/90-1,a=i*2.39996,d=Math.sqrt(1-v*v)
   for(let j=0;j<6;j++){
    const t=Math.max(0,s.t-j*.042),r=s.radius*(1-Math.exp(-t*1.86))*(s.shape===1&&i%2?.59:1)
    const k=i*18+j*3
    s.pos[k]=r*cos(a)*(s.shape===2?1:d)
    s.pos[k+1]=(s.shape===2?sin(a):v)*r-t*t*1.02
    s.pos[k+2]=s.shape===2?0:r*d*sin(a)
   }
  }
  s.mesh.material.opacity=Math.min(1,(2.8-s.t)*.73)
  s.geo.attributes.position.needsUpdate=true
 }
}
let started=false,yaw=0,pitch=.08,bob=0,mx=0,my=0,look=null,stick=null,near=null
eye.position.set(0,1.56,17.8);eye.rotation.order='YXZ'
const keys=new Set(),pad=$('stick'),view=$('view')
function move(e){
 if(e.pointerId===stick){
 let b=pad.getBoundingClientRect(),x=e.clientX-b.left-56,y=e.clientY-b.top-56,k=Math.max(35,Math.hypot(x,y))
 mx=x/k;my=y/k;$('knob').style.transform='translate('+mx*35+'px,'+my*35+'px)'
 }else if(look&&look.id===e.pointerId){
 yaw-=(e.clientX-look.x)*.005;pitch=T.MathUtils.clamp(pitch-(e.clientY-look.y)*.004,-1.15,1.32)
 look.x=e.clientX;look.y=e.clientY
 }
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick=e.pointerId;move(e)}
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY}}
addEventListener('pointermove',move)
function release(e){
 if(!e||e.pointerId===stick){stick=null;mx=my=0;$('knob').style.transform=''}
 if(!e||look?.id===e.pointerId)look=null
}
for(let ev of ['pointerup','pointercancel'])addEventListener(ev,release)
addEventListener('blur',()=>{keys.clear();release()})
addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyE'&&!book.open&&!playing&&near)$('action').click();if(e.code==='Escape'&&playing)$('back').click()})
addEventListener('keyup',e=>keys.delete(e.code))
$('start').onclick=()=>{
 started=true;$('intro').hidden=true;$('hud').hidden=false;sound()
 $('hint').textContent=matchMedia('(pointer:fine)').matches?'WASD で歩く　・　ドラッグで視点移動　・　E で屋台へ':'左下で歩く　・　画面をなぞって見回す'
 setTimeout(()=>$('hint').hidden=true,6500)
}
$('action').onclick=()=>{
 if(!near)return
 release();keys.clear();$('hint').hidden=true
 if(near.id===9||near.id===10){
  const ema=near.id===9
  yaw=ema?-pi/2:pi/2;pitch=ema?-.12:-.39
  if(ema)plaque.visible=true
  if(ema)try{localStorage.yoiWish='1'}catch{}
  $('hint').textContent=ema?'絵馬に「また来年も」と書き添えた。':'ひんやりした水が、指先を伝った。'
  $('hint').hidden=false;setTimeout(()=>$('hint').hidden=true,3100)
  tone(ema?1180:380,.65,.085,ema?790:1150);return
 }
 if(near.id===8){yaw=0;pitch=.66;age=10;if(stamps.size===4)finale=15;tone(980,1.5,.07);return}
 openStall(near.id,names[near.id],()=>{keys.clear();if(stamps.size===4)age=5})
}
let lastText=''
const book=$('book')
$('place').onclick=()=>{
 release();keys.clear()
 $('list').replaceChildren()
 const p=eye.position
 const row=(title,done,dist)=>{
  const line=document.createElement('div')
  line.textContent=(done?'済　':'○　')+title+'　'+dist
  if(done)line.className='collected'
  $('list').appendChild(line)
 }
 for(const id of [0,1,2,4,3,5,6,7]){
  const best=stalls.filter(s=>s.id===id).sort((a,b)=>Math.abs(a.z-p.z)-Math.abs(b.z-p.z))[0]
  const z=best.z-p.z
  row(names[id],stamps.has(id)||snacks.has(id),(best.s<0?'西':'東')+'側・'+(Math.abs(z)<2.5?'この辺り':(z<0?'神社へ':'入口へ')+Math.round(Math.abs(z))+'m'))
 }
 book.showModal()
}
$('closeBook').onclick=()=>book.close()

function walk(dt){
 const key=k=>+keys.has(k)
 yaw+=dt*1.8*(key('ArrowLeft')-key('ArrowRight'))
 let u=mx+key('KeyD')-key('KeyA'),v=my+key('KeyS')+key('ArrowDown')-key('KeyW')-key('ArrowUp')
 let pace=Math.hypot(u,v),scale=dt*2.45/Math.max(1,pace),p=eye.position
 p.z=T.MathUtils.clamp(p.z+(v*cos(yaw)-u*sin(yaw))*scale,-27.3,19)
 let limit=p.z<-22.7&&p.z> -26.95?5.02:p.z< -20.7?1.94:2.28
 if(Math.abs(p.x)>1.94&&p.z< -22.44)p.z=T.MathUtils.clamp(p.z,-26.94,-22.71)
 limit=p.z< -22.7&&p.z> -26.95?5.02:p.z< -20.7?1.94:2.28
 let xx=T.MathUtils.clamp(p.x+(u*cos(yaw)+v*sin(yaw))*scale,-limit,limit)
 for(let z of [-23,-26])if(Math.abs(p.z-z)<.64&&Math.abs(Math.abs(xx)-3.55)<.63){
  if(Math.abs(Math.abs(p.x)-3.55)>=.63)xx=p.x
  else p.z=z+Math.sign(p.z-z||1)*.65
 }
 p.x=xx
 let prev=bob;bob+=pace*scale*4.7;p.y=1.56+.034*sin(bob)
 if(Math.floor(prev/(2*pi))!==Math.floor(bob/(2*pi)))tone(115,.085,.033,45)
 near=null;let best=4
 for(let a of stalls){
 let dx=a.s*2.76-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=(-dx*sin(yaw)-dz*cos(yaw))/d
 if(d<3.6&&Math.abs(dz)<2.67&&dot>-.16&&d-dot<best){near=a;best=d-dot}
 }
 if(p.z<-23)near={id:p.x>4?9:p.x< -4?10:8}
 ambience(p.x,p.z)
 let loc=p.z<-21?'境内':p.z<-9?'鳥居前':p.z<7?'夜店通り':'表参道'
 let text=loc+'　›<br>祭り帳　'+stamps.size+' / 4'
 if(text!==lastText){$('place').innerHTML=lastText=text}
 $('action').hidden=!near
 if(near){let label=near.id===9?'絵馬を奉納':near.id===10?'手を清める':near.id===8?(stamps.size===4?'大花火を上げる':'花火を眺める'):names[near.id]+'　〉';if($('action').textContent!==label)$('action').textContent=label}
}
let prev=performance.now(),slow=0
function frame(now){
 let dt=Math.min(.1,(now-prev)/1000);prev=now
 if(!playing&&dt>.045&&++slow===24&&renderer.getPixelRatio()>1)renderer.setPixelRatio(1)
 if(!playing){
 if(started&&!book.open)walk(dt)
 eye.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(eye.position)
 streetLife(now/1000,dt)
 lamp.position.set(eye.position.x*.8,2.39,eye.position.z-.9)
 animateBatches();fireworks(dt);renderer.render(world,eye)
 }
 requestAnimationFrame(frame)
}
// Keep baked detail in local space, so it moves with each linked mesh.
const grain=texture(256,256,c=>{
 c.fillStyle='#eacdb2';c.fillRect(0,0,256,256)
 for(let i=0;i<3400;i++){
  c.fillStyle=rand()<.52?'#47221c36':'#ffdfb82b'
  c.fillRect(rand()*256,rand()*256,rand()*72,1+rand()*2)
 }
})
grain.wrapS=grain.wrapT=T.RepeatWrapping
function surface(geo,src,m){
 if(['Cedar','Cypress','Hinoki','Shimenawa'].includes(src.name)){
  const pos=geo.getAttribute('position'),arr=[]
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   arr.push(y*.26+z*.43,x*2+y*.15+.04*sin(z*10+y*4))
  }
  geo.setAttribute('uv',new T.Float32BufferAttribute(arr,2));m.map=grain
 }
 if(src.name==='Washi'||src.name==='Beni'){
  const pos=geo.getAttribute('position'),arr=[]
  for(let i=0;i<pos.count;i++){
   const y=pos.getY(i),v=Math.max(0,1-19*y*y)
   arr.push(.38+.62*v,.24+.76*v,.19+.81*v)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(arr,3));m.vertexColors=true
 }
}
const lamp=new T.PointLight(0xff9248,3.85,5.9,1.6)
world.add(lamp)
const wish=texture(256,128,c=>{
 c.fillStyle='#d9a05b';c.fillRect(0,0,256,128)
 c.font='bold 31px serif';c.fillStyle='#361d15';c.fillText('また来年も',48,72)
})
const plaque=new T.Mesh(flat,new T.MeshBasicMaterial({map:wish}))
plaque.position.set(6.25,1.38,-24.688);plaque.rotation.y=-pi/2;plaque.scale.set(.298,.18,1)
plaque.visible=false
try{plaque.visible=!!localStorage.yoiWish}catch{}
world.add(plaque)

// Each linked Blender mesh is drawn once for all of its placements.
async function loadTown(){
 const {scene}=await new GLTFLoader().loadAsync('sando.glb?v=3')
 const groups=new Map()
 scene.updateMatrixWorld(true)
 scene.traverse(node=>{
  if(!node.isMesh)return
  const geo=node.geometry,src=node.material
  if(!groups.has(geo)){
   const light=src.emissiveIntensity
   const m=new T.MeshLambertMaterial({color:src.color,map:src.map,side:src.side,
    emissive:src.emissive,emissiveMap:src.emissiveMap,emissiveIntensity:light})
   surface(geo,src,m)
   if(m.map)m.map.anisotropy=4
   groups.set(geo,{m,matrices:[]})
  }
  groups.get(geo).matrices.push(node.matrixWorld)
 })
 for(const [geo,{m,matrices}] of groups){
  const mesh=new T.InstancedMesh(geo,m,matrices.length)
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  world.add(mesh)
 }
 $('start').textContent='参道を歩く　〉';$('start').disabled=false
 requestAnimationFrame(frame)
}
loadTown().catch(error=>{
 console.error(error)
 $('start').textContent='読み込みに失敗しました。再試行'
 $('start').onclick=()=>location.reload()
 $('start').disabled=false
})
