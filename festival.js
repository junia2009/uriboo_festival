import * as T from 'three'
import {openStall,playing,stamps,tone,sound} from './stalls'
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
world.fog=new T.FogExp2(0x534565,.024)
world.add(new T.HemisphereLight(0xffecdc,0xb09ac0,1.35))
const sun=new T.DirectionalLight(0xffd697,1.65);sun.position.set(3,5,2);world.add(sun)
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
const paper=new T.MeshBasicMaterial({map:texture(64,256,(c,w,h)=>{
 gradient(c,h,[[0,'#8f341c'],[.2,'#ff9960'],[.48,'#fffac8'],[.8,'#ffa34e'],[1,'#b23418']])
 for(let y=0;y<h;y+=10){c.fillStyle='#80210058';c.fillRect(0,y,w,2)}
})})
function lantern(x,y,z,r=.2,red=false){
 ball(red?0xff6540:0xffefbc,x,y,z,r,r*1.36,r,paper)
 for(let a of [-1,1])pole(0x291621,x,y+a*r*1.28,z,r*.61,r*.26)
 glow(x,y,z,r*8)
}
for(let z=-20;z<=22;z+=7){
 for(let i=-6;i<=6;i++){
 let y=4.02+i*i*.029,x=i*.85
 box(0x211623,x,y,z,.89,.026,.026,0,0,i*.068)
 pole(0x251720,x,y-.12,z,.009,.24)
 lantern(x,y-.43,z,.205,i%2===0)
 }
}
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
shape(flat,new T.MeshBasicMaterial({map:stone}),0xffffff,0,0,-5,15,75,1,-pi/2)
const pool=new T.MeshBasicMaterial({map:texture(512,512,(c,w,h)=>{
 let g=c.createRadialGradient(256,256,0,256,256,256)
 g.addColorStop(0,'#ff9b47bc');g.addColorStop(.48,'#ff803a56');g.addColorStop(1,'#ff742000');c.fillStyle=g;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='destination-out'
 for(let i=0;i<8000;i++){c.fillStyle='rgba(0,0,0,'+rand()*.55+')';c.fillRect(rand()*w,rand()*h,rand()*35,2)}
}),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
function light(x,z,w,h){shape(flat,pool,0xffffff,x,.012,z,w,h,1,-pi/2)}
const timber=0x41232a,roof=0x242133
function house(s,z){
 box(0x452a2c,s*8,3,z,4,6,5.94)
 for(let y of [1.45,4.35]){
 box(rand()<.35?0x985538:0xffb865,s*5.98,y,z,.05,1.85,5.42,0,0,0,lit)
 for(let j=-15;j<=15;j++)box(timber,s*5.9,y,z+j*.18,.1,2,.041)
 for(let j=-3;j<=3;j++)box(timber,s*5.85,y+j*.32,z,.15,.048,5.8)
 for(let j of [-2.8,0,2.8])box(timber,s*5.8,y,z+j,.28,3,.17)
 box(roof,s*6,y+1.33,z,2.5,.16,6,0,0,s*.23)
 for(let j=-16;j<=16;j++)box(0x393044,s*6,y+1.44,z+j*.181,2.55,.065,.085,0,0,s*.23)
 }
}
function banner(name,bg){
 return texture(1024,180,(c,w,h)=>{
 c.fillStyle=bg;c.fillRect(0,0,w,h)
 c.fillStyle='#ffe4a0';c.fillRect(0,6,w,3);c.fillRect(0,h-10,w,3)
 c.textAlign='center';c.textBaseline='middle';c.font='bold 126px "Yu Mincho","Noto Serif CJK JP",serif'
 c.shadowColor='#380f13';c.shadowOffsetY=5
 Array.from(name).forEach((a,i)=>c.fillText(a,512+(i-(name.length-1)/2)*145,86))
 c.font='68px serif';c.fillText('❖',70,90);c.fillText('❖',954,90)
 for(let i=0;i<w;i+=5){c.fillStyle='rgba(40,12,16,'+(.06+.055*sin(i*.051))+')';c.fillRect(i,0,5,h)}
 })
}
const stalls=[],people=[]
const names=['金魚すくい','かき氷','太鼓遊び','りんご飴','たこ焼き','綿あめ','焼きもろこし','ラムネ']
const shades=['#ad2925','#11618a','#5b2b57','#c33731','#8a301b','#b54c70','#ae5920','#176967']
const cloth=new T.CylinderGeometry(.205,.24,.93,12)
const shadow=new T.MeshBasicMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#0b0614ee');g.addColorStop(.55,'#10081277');g.addColorStop(1,'#16091300')
 c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
function person(x,z,angle,walk=false){
 let p=new T.Group();world.add(p);parent=p;p.position.set(x,0,z);p.rotation.y=angle
 shape(flat,shadow,0xffffff,0,.02,0,1.12,1.55,1,-pi/2)
 let fabric=[0x263552,0x532441,0x334751,0xa7575c,0x39304f,0x958095][Math.floor(rand()*6)]
 let obi=rand()>.5?0xda8441:0x8d252c
 shape(cloth,matte,fabric,0,.62,0,.85,1,.64)
 box(fabric,0,1.2,0,.39,.38,.25)
 for(let i of [-1,1]){
 box(fabric,i*.234,1.1,0,.16,.5,.26,-.13,0,i*.1)
 box(0xf6d2ac,i*.06,1.29,.131,.035,.26,.018,0,0,i*-.5)
 pole(0x362027,i*.096,.09,0,.062,.18)
 box(0x492627,i*.096,.045,.03,.125,.07,.235)
 }
 box(obi,0,1,.0,.412,.174,.3);box(obi,0,1,-.18,.29,.2,.135)
 pole(0xc6815b,0,1.415,0,.076,.17)
 ball(0xe3a078,0,1.55,0,.132,.172,.14)
 ball(0x211821,0,1.615,-.037,.15,.157,.147)
 if(rand()<.6)ball(0x22171f,0,1.735,-.122,.089,.089,.092)
 for(let i=0;i<9;i++)ball(0xdcae83,.14*sin(i*3.81),.26+i*.075,.145*cos(i*3.81),.022,.022,.022)
 for(let a of [-1,1])ball(0x2c1721,a*.05,1.56,.131,.012,.009,.008)
 p.scale.setScalar(.88+rand()*.14)
 if(walk)people.push({p,speed:.51,dir:cos(angle),start:x})
 parent=world
}
function stall(s,z,id){
 let x=s*4.08,front=s*2.79
 stalls.push({s,z,id})
 const color=new T.Color(shades[id])
 box(color,x,2.91,z,2.98,.085,4.53,0,0,s*.21)
 box(0xffcc84,x,2.83,z,2.94,.045,4.43,0,0,s*.21,lit)
 box(0xffce81,x,2.53,z,.16,.08,3.1,0,0,0,lit)
 box(0xa5512c,s*5.34,1.5,z,.08,3,4.31)
 for(let a of [-1,1]){
 for(let b of [front,s*5.26])pole(0x96633e,b,b===front?1.32:1.59,z+a*2.09,.041,b===front?2.64:3.18)
 box(timber,x,2.7,z+a*2.09,2.68,.08,.07,0,0,s*.21)
 lantern(s*2.54,1.87,z+a*1.99,.214,id%2===0)
 glow(s*3.72,1.95,z+a*1.27,2.7)
 light(s*2.48,z+a*1.9,3.5,4)
 }
 panel(banner(names[id],shades[id]),s*2.58,2.46,z,4.55,.77,-s*pi/2)
 shape(flat,shadow,0xffffff,s*2.95,.02,z,1.9,6,1,-pi/2)
 box(color,s*3.3,.45,z,1.03,.9,4.1)
 box(0xd88c44,s*3.29,.93,z,1.26,.086,4.25)
 box(0xffc471,s*2.65,.935,z,.03,.05,4.2,0,0,0,lit)
 light(s*2.9,z,6.5,6)
 person(s*4.32,z,-s*pi/2)
 for(let i=-7;i<=7;i++){
 let zz=z+i*.254
 if(id===0){
 if(i===0){box(0x22959c,s*3.23,1,z,1,.08,3.94,0,0,0,lit)
 for(let a of [-1,1])box(0xc34423,s*3.23+a*.51,1.038,z,.043,.15,4)}
 ball(0xff4725,s*3.23+rand()*.68-.34,1.05,zz,.091,.028,.048,lit)
 }else if(id===2){
 if(i%5===0){pole(0xae3e1a,s*3.19,1.225,zz,.42,.5)
 pole(0xffd89d,s*3.19,1.484,zz,.42,.03)
 for(let j=0;j<14;j++)ball(0x25141c,s*3.19+.419*sin(j*.45),1.435,zz+.419*cos(j*.45),.02,.02,.02)}
 }else if(id===4){
 box(0x29202a,s*3.21,1,zz,.88,.08,.255)
 for(let j=-2;j<=2;j++)ball(0xdf883f,s*3.21+j*.16,1.06,zz,.072,.072,.072)
 }else if(id===7){pole(0x5ccfc7,s*3.1,1.1,zz,.069,.25);pole(0x9ee9dd,s*3.1,1.25,zz,.034,.12)}
 else{
 let y=id===5?1.56:id===3?1.29:1.17
 pole(id===1?0xeee4ca:0xe1a662,s*3.18,(y+.97)/2,zz,id===1?.103:.013,y-.97)
 ball(id===1?(i%2?0xfe8982:0xa4ecff):id===3?0xf01b11:id===6?0xffbf15:(i%2?0xffd6ee:0xffefdc),s*3.18,y,zz,id===6?.063:.112,id===5?.196:id===6?.157:.111,.113)
 }
 }
}
for(let s of [-1,1]){
 for(let j=-4;j<=4;j++)house(s,j*6)
 ;(s<0?[0,4,2,5,7,3]:[3,1,6,0,4,2]).forEach((id,i)=>stall(s,12-i*6,id))
 for(let j=0;j<6;j++)person(s*(1.05+(j%2)*.57),11-j*5.6,j%2?0:pi,true)
 for(let j=0;j<4;j++)person(s*2.12,6-j*6+rand(),s*pi/2)
}
function torii(z){
 for(let s of [-1,1]){
 pole(0xba3118,s*2.42,2.98,z,.267,6,0,s*.034)
 pole(0x221a24,s*2.5,.42,z,.31,.84)
 box(0x726566,s*2.52,.12,z,.88,.24,.88)
 }
 box(0xc3391a,0,4.67,z,6.85,.28,.28)
 box(0xb13418,0,5.64,z,7.6,.37,.52)
 for(let i=-9;i<=9;i++)box(0x201925,i*.42,5.92+i*i*.004,z,.44,.21,.72,0,0,i*.019)
 box(0x49222a,0,5.18,z,.79,1.13,.39)
 panel(texture(128,192,c=>{c.fillStyle='#ffe3a3';c.font='bold 72px serif';c.fillText('奉',28,80);c.fillText('納',28,164)}),0,5.18,z+.2,.76,1.1)
}
torii(-22);torii(20)
for(let i=0;i<6;i++)box(0x746471,0,.095+i*.17,-28-i*.4,10,.19,.405)
box(timber,0,2.63,-32,9,3.4,4)
for(let i=-4;i<=4;i++){
 box(0xb13419,i,2.7,-29.87,.18,3.5,.2)
 lantern(i,3.65,-29.43,.245,true)
}
for(let i=-13;i<=13;i++)box(roof,i*.44,4.5+i*i*.006,-32,.46,.34,6.9,.23,0,i*.026)
for(let s of [-1,1])for(let z of [-26,-23,18]){
 box(0x635968,s*3.55,.82,z,.44,1.64,.44)
 box(0xffca75,s*3.55,1.82,z,.61,.63,.61,0,0,0,lit)
 box(roof,s*3.55,2.22,z,.97,.18,.97)
 glow(s*3.55,1.82,z,3);light(s*3.55,z,5,5)
}
for(let i=0;i<58;i++){
 let a=i*2.4,r=34+rand()*12,x=r*sin(a),z=r*cos(a),h=5+rand()*9
 pole(timber,x,h/2,z,.3,h)
 for(let j=0;j<3;j++)ball(0x152235,x+rand()*4,h+rand()*3,z,2+rand()*3,3,3)
}
for(let {g,m,parent,list} of batches.values()){
 const mesh=new T.InstancedMesh(g,m,list.length)
 list.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
 parent.add(mesh)
}
batches.clear()
const sparks=new T.BufferGeometry(),xyz=new Float32Array(240*3)
sparks.setAttribute('position',new T.BufferAttribute(xyz,3))
const burst=new T.Points(sparks,new T.PointsMaterial({size:.21,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
burst.frustumCulled=false;world.add(burst)
let age=10
function fireworks(dt){
 age+=dt
 if(age>4.8){
 age=0;burst.position.set(rand()*20-10,16+rand()*6,-43)
 burst.material.color.set([0xffc455,0xff879c,0xa5faff][Math.floor(rand()*3)])
 if(started&&!playing)tone(96,.85,.15,28)
 }
 burst.visible=age<2.7
 if(!burst.visible)return
 let r=8*(1-Math.exp(-age*2))
 for(let i=0;i<240;i++){
 let v=i/120-1,d=Math.sqrt(1-v*v)*r
 xyz[i*3]=d*cos(i*2.4);xyz[i*3+1]=v*r-age*age*.9;xyz[i*3+2]=d*sin(i*2.4)
 }
 sparks.attributes.position.needsUpdate=true;burst.material.opacity=Math.min(1,(2.7-age)*.64)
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
addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyE'&&!playing&&near)$('action').click();if(e.code==='Escape'&&playing)$('back').click()})
addEventListener('keyup',e=>keys.delete(e.code))
$('start').onclick=()=>{
 started=true;$('intro').hidden=true;$('hud').hidden=false;sound()
 $('hint').textContent=matchMedia('(pointer:fine)').matches?'WASD で歩く　・　ドラッグで視点移動　・　E で屋台へ':'左下で歩く　・　画面をなぞって見回す'
 setTimeout(()=>$('hint').hidden=true,6500)
}
$('action').onclick=()=>{
 if(!near)return
 release();keys.clear();$('hint').hidden=true
 if(near.id===8){yaw=0;pitch=.56;age=5;tone(980,1.5,.07);return}
 openStall(near.id,names[near.id],()=>{if(stamps.size===3)age=5})
}
let lastText=''
function walk(dt){
 const key=k=>+keys.has(k)
 yaw+=dt*1.8*(key('ArrowLeft')-key('ArrowRight'))
 let u=mx+key('KeyD')-key('KeyA'),v=my+key('KeyS')+key('ArrowDown')-key('KeyW')-key('ArrowUp')
 let pace=Math.hypot(u,v),scale=dt*2.45/Math.max(1,pace),p=eye.position
 p.z=T.MathUtils.clamp(p.z+(v*cos(yaw)-u*sin(yaw))*scale,-27.3,19)
 let limit=p.z<-20.7?2:2.28
 p.x=T.MathUtils.clamp(p.x+(u*cos(yaw)+v*sin(yaw))*scale,-limit,limit)
 let prev=bob;bob+=pace*scale*4.7;p.y=1.56+.034*sin(bob)
 if(Math.floor(prev/(2*pi))!==Math.floor(bob/(2*pi)))tone(115,.085,.033,45)
 near=null;let best=4
 for(let a of stalls){
 let dx=a.s*2.76-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=(-dx*sin(yaw)-dz*cos(yaw))/d
 if(d<3.6&&Math.abs(dz)<2.67&&dot>-.16&&d-dot<best){near=a;best=d-dot}
 }
 if(p.z<-23)near={id:8}
 let loc=p.z<-21?'境内':p.z<-9?'鳥居前':p.z<7?'夜店通り':'表参道'
 let text=loc+'<br>祭り印　'+stamps.size+' / 3'
 if(text!==lastText){$('place').innerHTML=lastText=text}
 $('action').hidden=!near
 if(near){let label=near.id===8?'花火を眺める':names[near.id]+'　〉';if($('action').textContent!==label)$('action').textContent=label}
}
let prev=performance.now(),slow=0
function frame(now){
 let dt=Math.min(.1,(now-prev)/1000);prev=now
 if(!playing&&dt>.045&&++slow===24&&renderer.getPixelRatio()>1)renderer.setPixelRatio(1)
 if(!playing){
 if(started)walk(dt)
 eye.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(eye.position)
 for(let {p,speed,dir,start} of people){
 p.position.z+=speed*dt*dir
 if(p.position.z>18)p.position.z=-21
 if(p.position.z<-21)p.position.z=18
 p.rotation.z=.019*sin(now*.004+start)
 }
 fireworks(dt);renderer.render(world,eye)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
