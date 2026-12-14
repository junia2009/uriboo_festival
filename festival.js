import {headHeight,adultHead,childHead} from './portraits'
import {parties,companionPath,parade,makeParty} from './visitors'
import {resolution} from './exposure'
import {sanctuary} from './sanctuary'
import {palm,flutter,cotton} from './atelier'
import {advance,gait,sleeveMesh,sleeveMaterial,wrist,approach} from './movement'
import {koi} from './koi'
import {market,replaced} from './market'
import {portraits,fabrics,lapel} from './portraits'
import {cinema} from './cinema'
import {rain,patina} from './rain'
import {prepare,listen,step,resolve,thunder} from './acoustics'
import {nightWalk} from './nightWalk'
import {memories} from './memories'
import {lanternRun} from './lanternRun'
import {finish} from './finish'
import {valley} from './valley'
import {traveler} from './traveler'
import {followRange} from './follow'
import {stairs,height,slide,fixtures,landing,clearance} from './route'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import {historyFor,openStall,playing,stamps,tone,sound,snacks} from './stalls'
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos}=Math
let seed=72
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:false}),world=new T.Scene(),eye=new T.PerspectiveCamera(66,1,.047,235)
const quality=resolution()
function resize(){
 renderer.setPixelRatio(quality.reset(innerWidth,innerHeight,devicePixelRatio))
 renderer.setSize(innerWidth,innerHeight,false)
 eye.aspect=innerWidth/innerHeight;eye.fov=eye.aspect<.85?72:57;eye.updateProjectionMatrix()
}
resize();addEventListener('resize',resize)
world.fog=new T.FogExp2(0x7b8796,.0086)
const hemi=new T.HemisphereLight(0xc7dbff,0x958481,1.06);world.add(hemi)
const sun=new T.DirectionalLight(0xffcc97,1.72);sun.position.set(-3,4,-4);world.add(sun)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.needsUpdate=true
sun.position.set(-28,35,-17)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-31,right:31,top:33,bottom:-33,near:1,far:105})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(1536,1536)
sun.shadow.normalBias=.025;sun.shadow.bias=-.00024
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t
}
function gradient(c,h,colors){
 const g=c.createLinearGradient(0,0,0,h);for(let [a,b] of colors)g.addColorStop(a,b)
 c.fillStyle=g;c.fillRect(0,0,c.canvas.width,h)
}
const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,16,11),rod=new T.CylinderGeometry(1,1,1,20),flat=new T.PlaneGeometry()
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
const wetStreet=rain(world,stone)
const pool=new T.MeshBasicMaterial({map:texture(512,512,(c,w,h)=>{
 let g=c.createRadialGradient(256,256,0,256,256,256)
 g.addColorStop(0,'#ff9b47bc');g.addColorStop(.48,'#ff803a56');g.addColorStop(1,'#ff742000');c.fillStyle=g;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='destination-out'
 for(let i=0;i<8000;i++){c.fillStyle='rgba(0,0,0,'+rand()*.55+')';c.fillRect(rand()*w,rand()*h,rand()*35,2)}
}),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
function light(x,z,w,h){shape(flat,pool,0x563526,x,.012,z,w,h,1,-pi/2)}
const timber=0x41232a
const pennants=['奉納','夏祭り','納涼'].map(label=>texture(128,448,c=>{
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=c.strokeStyle='#ffedbf'
 c.lineWidth=4;c.beginPath();c.arc(64,66,44,0,2*pi);c.stroke()
 c.font='bold 67px serif';c.fillText('祭',64,68)
 c.font='bold 96px serif'
 Array.from(label).forEach((ch,j)=>c.fillText(ch,64,265+(j-(label.length-1)/2)*109))
 c.fillRect(10,428,108,4);c.fillRect(10,440,108,4)
}))
for(let s of [-1,1])for(let j=0;j<6;j++)panel(pennants[(j+1+s)%3],s*3.224,2.17,j*6-15,.53,1.81,-s*pi/2)
const stalls=[],people=[]
const names=['金魚すくい','かき氷','太鼓遊び','りんご飴','たこ焼き','綿あめ','焼きもろこし','ラムネ']

const shadow=new T.MeshBasicMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#0b0614ee');g.addColorStop(.55,'#10081277');g.addColorStop(1,'#16091300')
 c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
const foam=[],locals=[],goldfish=koi(world,true)
const faces=portraits(texture),cloth=fabrics(texture)
const lapels=lapel(),trim=new T.MeshLambertMaterial({side:T.DoubleSide,map:texture(64,256,c=>{
 c.fillStyle='#343044';c.fillRect(0,0,64,256)
 c.fillStyle='#fff5d5';c.fillRect(0,0,14,256);c.fillRect(55,0,3,256)
 c.fillStyle='#dbac63';for(let j=0;j<256;j+=14)c.fillRect(20,j,2,7)
})})
const band=new T.MeshLambertMaterial({map:texture(512,64,c=>{
 c.fillStyle='#fff3d2';c.fillRect(0,0,512,64)
 c.fillStyle='#302d56'
 for(let x=0;x<512;x+=12)for(let y=6;y<64;y+=12){
  c.beginPath();c.arc(x+(y%24===6?5:0),y,2.7,0,7);c.fill()
 }
})})
const finger=new T.SphereGeometry(1,8,6)
function garment(profile){
 const g=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),32)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),y=p.getY(i)
  const s=1+.047*sin(9*a+3*y)+.017*cos(13*a-5*y)
  p.setXYZ(i,p.getX(i)*s,y,p.getZ(i)*s)
 }
 g.computeVertexNormals()
 return g
}
const drape=sleeveMesh(),woven=cloth.map(m=>sleeveMaterial(m))
const robes=cloth.map(m=>cotton(m))
const handSkin=new T.MeshLambertMaterial({vertexColors:true})
const palms=[palm(-1),palm(1),palm(1,true)]
const robe=garment([[.173,.17],[.206,.21],[.201,.29],[.196,.4],[.19,.53],[.189,.66],[.193,.78],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]])
const sleeve=garment([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]])
const crest=new T.MeshLambertMaterial({map:texture(192,192,c=>{
 c.fillStyle='#f9edcd';c.beginPath();c.arc(96,96,92,0,pi*2);c.fill()
 c.fillStyle='#1c2841';c.font='bold 132px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('祭',96,103)
}),alphaTest:.4})
const rim=new T.TorusGeometry(.034,.0027,5,26)
const shorts=garment([[.099,0],[.105,.04],[.093,.25],[.098,.39]])
const yoBand=new T.TorusGeometry(.108,.006,5,30)
const candy=new T.MeshPhongMaterial({specular:0xffe2b6,shininess:55})
const visitors=[]
function person(x,z,angle,walk=false,vendor=false,carry=false,guest=null){
 const coat=guest?.coat,kid=guest?.child,elder=guest?.elder
 const short=coat==='jinbei'||coat==='happi',mens=short||coat==='plain'
 const prop=guest?.prop,thighs=[]
 let balloon
 const p=new T.Group()
 world.add(p);parent=p;p.position.set(x,0,z);p.rotation.y=angle
 shape(flat,shadow,0xffffff,0,.025,0,1.06,1.26,1,-pi/2)
 const fabric=guest?.color??(carry?0x1c3765:[0x294d69,0x742831,0x224a4b,0x393354,0x2b435c][locals.length%5])
 const obi=mens?0x493637:vendor?0xeee0bb:rand()>.5?0xea9632:0xb32e2c
 const skin=rand()>.5?0xf5ba90:0xd59572,hair=elder?0xeae2d4:rand()>.5?0x251a22:0x4d3026
 const group=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);parent=g;return g}
 const style=locals.length, silk=cloth[mens?(kid?3:4):style%3===2?3:style%3]
 const body=group(0,0,0),arms=[],legs=[],hands=[],ankles=[]
 body.userData.folds=new T.Vector4()
 shape(robe,robes[vendor||carry?3:cloth.indexOf(silk)],fabric,0,carry?.62:short?.54:0,0,1,carry?.56:short?.614:1,.69)
 for(let k of [-1,1]){
  shape(lapels,trim,0xffffff,0,0,k===1?.008:0,k,1,1)
 }
 if(mens){
  shape(rod,cloth[2],obi,0,.912,0,.201,.104,.148)
  shape(rod,matte,0xf6d798,0,.932,0,.204,.007,.15)
  box(obi,.035,.915,-.156,.132,.087,.065,0,0,.14)
  if(coat==='happi'){
   shape(flat,crest,0xffffff,0,1.172,-.154,.296,.296,1,0,pi)
   for(let k of [-1,1])box(0x172739,k*.092,1.158,.143,.059,.367,.019,0,0,k*.16)
  }
 }else{
 shape(rod,cloth[2],obi,0,.999,0,.211,.198,.155)
 for(let y of [.909,1.087])shape(rod,matte,0xffcf87,0,y,0,.212,.006,.157)
 shape(rod,matte,0xf5cd84,0,.997,0,.214,.014,.161)
 ball(0xfbc577,0,.997,.163,.032,.019,.012)
 if(carry){
  shape(rod,matte,0xffffff,0,1,.01,.207,.12,.152)
  shape(rod,matte,0xb22924,0,1,.01,.21,.045,.155)
 }else if(!vendor){
  for(let k of [-1,1]){
   shape(round,cloth[2],obi,k*.082,1.022,-.176,.112,.088,.061,.14,0,k*.39)
   shape(sleeve,cloth[2],obi,k*.062,.99,-.189,.82,.49,.32,.13,0,k*.21)
  }
  ball(0xffb04e,0,1,-.205,.051,.055,.046)
 }
 else box(0xebe1cd,0,.822,.143,.326,.41,.021)
 }
 for(let k of [-1,1]){
  arms.push(group(.177*k,1.319,0))
  if(carry){
   shape(sleeve,matte,fabric,0,0,0,1,.61,1.18,-.97,0,.024*k)
   pole(0xf8ebe0,0,-.02,.258,.047,.25,.146)
   ball(skin,0,.107,.283,.055,.059,.05)
  }else{
   shape(drape,woven[vendor?3:cloth.indexOf(silk)],fabric,0,0,0,1,1,1)
   const hand=new T.Group();parent.add(hand);hands.push(hand);parent=hand
   const fan=k===1&&prop==='fan'
   shape(palms[prop&&k===1?2:k===1?1:0],handSkin,skin,0,0,0,1,1,1)
   if(k===1&&prop==='yo'){
    balloon=new T.Group();parent.add(balloon);balloon.position.set(-.02,-.054,0);parent=balloon
    pole(0xf8edcd,0,-.142,0,.004,.284)
    shape(round,candy,guest.name==='ゆい'?0xec4176:0x199cef,0,-.381,0,.111,.132,.111)
    for(const j of [-1,0,1])shape(yoBand,matte,j===0?0xffbc45:0xfff8db,0,-.38+.029*j,0,1,1,1,pi*.5+j*.24)
   }
   if(k===1&&(prop==='apple'||prop==='floss')){
    pole(0xe2ab70,-.024,.067,.066,.009,.34,.51)
    if(prop==='apple'){
     shape(round,candy,0xdf2016,-.024,.238,.163,.086,.098,.089)
     ball(0xffdfb8,-.07,.273,.227,.012,.024,.012)
    }else for(let j=0;j<11;j++){
     ball(j%2?0xffe8eb:0xffcedd,-.025+.068*cos(j*2.4),.184+j*.022,.145+j*.011+.063*sin(j*2.4),.105,.119,.101)
    }
   }
   if(fan){
    pole(0xc18d52,-.025,.012,.038,.009,.225,.51)
    ball(0xffe9c4,-.025,.157,.13,.128,.127,.015)
    ball(0xde392d,-.025,.157,.145,.073,.072,.009)
   }
  }
  legs.push(group(.083*k,.39,0))
  if(carry){
   pole(0x172038,0,.135,0,.081,.485)
   pole(0xf1e2d8,0,-.19,0,.061,.243)
   pole(0x263250,0,-.113,0,.067,.052)
   ball(0x452822,0,-.335,.026,.065,.031,.127)
   ball(0xefddc6,0,-.302,.03,.05,.029,.091)
  }else{
   pole(skin,0,.5,0,.047,1)
   if(short){
    thighs.push(group(.084*k,.38,0))
    shape(shorts,silk,coat==='happi'?0x28324a:fabric,0,0,0,.94,1,1.18)
   }
   ankles.push(group(k*.088,0,0))
   ball(0x452822,0,.032,.024,.061,.025,.121)
   ball(skin,0,.067,.022,.052,.031,.098)
   for(let j of [-1,1])shape(finger,matte,obi,j*.025,.092,.044,.01,.009,.05,0,-j*.52)
  }
 }
 parent=body
 shape(faces.neck,handSkin,skin,0,0,0,1,1,1)
 const head=group(0,headHeight,.011)
 const cut=guest?(mens?1:coat==='bob'?2:0):carry||vendor&&style%3!==0?1:(style%4===0?2:0)
 const breadth=kid?1.08:mens?1.04+.014*(style%4):.94+.033*(style%4)
 head.scale.setScalar(kid?childHead:adultHead)
 if(elder){
  for(const k of [-1,1]){
   shape(rim,matte,0x443428,k*.05,-.003,.131,1,.78,1,0,k*.31)
   box(0x443428,k*.103,.001,.065,.005,.006,.119,0,-.29*k)
  }
  box(0x443428,0,0,.142,.04,.005,.005)
 }
 shape(faces.face,faces.faces[cut===1?1:0],skin,0,0,0,breadth,1,1)
 shape(faces.hairGeo[cut],faces.hairMat,hair,0,0,0,breadth,1,1)
 for(let k of [-1,1]){
  ball(skin,k*.114*breadth,-.015,.001,.019,.034,.022)
  ball(0xb76a54,k*.122*breadth,-.015,.016,.01,.022,.008)
  if(cut!==1)ball(0xffda9f,k*.121*breadth,-.052,.014,.008,.012,.008)
 }
 if(guest?.ties){
  for(const k of [-1,1]){
   shape(faces.bun,faces.hairMat,hair,.107*k,.048,-.083,.66,.75,.7,0,-k*.72)
   ball(0xff7951,.147*k,.067,-.048,.021,.022,.019)
  }
 }
 if(carry||vendor&&cut===1||coat==='happi'){
  shape(faces.band,band,0xffffff,0,0,0,breadth,1,1)
  for(let j of [-1,1])shape(sleeve,band,0xffffff,.052,.057,-.151,.197,.38,.08,.21,0,j*.46)
 }else if(cut===0){
  shape(faces.bun,faces.hairMat,hair,0,.119,-.108,1,1,1)
  for(let i=0;i<6;i++)ball(0xff8464,.12,.101+.027*sin(i*1.047),.03+.027*cos(i*1.047),.017,.018,.018)
  ball(0xfac845,.137,.101,.03,.012,.012,.012)
 }
 p.scale.setScalar(vendor?.966+.023*(style%5):.88+rand()*.14)
 if(carry)p.scale.setScalar(1)
 if(guest){
  p.scale.setScalar(guest.scale)
  if(mens&&!kid)p.scale.x*=1.13
 }
 head.userData.expression=new T.Vector4()
 const actor={home:angle,guest,balloon,thighs,hello:0,fan:prop==='fan',carry,p,body,head,arms,legs,ankles,hands,gait:gait(style*.38196),watch:0,lookTime:0,vendor,walk,pause:0,seed:rand()*12}
 locals.push(actor);if(guest)people.push(actor)
 parent=world;return actor
}
const vapor=new T.SpriteMaterial({map:texture(64,64,c=>{
 const g=c.createRadialGradient(32,32,1,32,32,32)
 g.addColorStop(0,'#ffedd6bb');g.addColorStop(1,'#fff6f200');c.fillStyle=g;c.fillRect(0,0,64,64)
}),transparent:true,depthWrite:false})
const up=new T.Vector3(0,1,0),shin=new T.Vector3()
function streetLife(t,dt){
 for(const g of visitors)g.greeting=Math.max(0,g.greeting-dt)
 for(const g of visitors){g.previous=g.distance;g.wait=false}
 parade(visitors,dt)
 for(const a of locals){
  if(a.carry)continue
  const {p,walk,party,guest}=a
  a.hello=Math.max(0,a.hello-dt)
  const hello=T.MathUtils.smoothstep(a.hello,0,.53)
  if(walk){
   const {x,z,angle}=companionPath(party,a.inner)
   const pause=party.stop>0
   const aisle=Math.abs(z)<16.7
   const avoid=aisle&&Math.abs(player.x)<.8?.29*(1-T.MathUtils.smoothstep(Math.abs(z-player.z),.8,2.65)):0
   const lateral=pause?.194:avoid
   a.nextX=approach(p.position.x,x+Math.sign(x)*lateral,9,dt)
   a.nextZ=z
   // Keep companions together when one of them has to yield.
   if(!race.active&&Math.hypot(a.nextX-player.x,z-player.z)<a.block.r)party.wait=true
   a.pause=party.stop
   a.facing=pause?Math.sign(x)*pi*.5:angle
  }
  if(guest){
   const face=hello>0?Math.atan2(eye.position.x-p.position.x,eye.position.z-p.position.z):a.facing??a.home
   const delta=face-p.rotation.y
   p.rotation.y+=Math.atan2(sin(delta),cos(delta))*Math.min(1,dt*5.3)
  }
 }
 for(const a of locals){
  if(a.carry)continue
  if(a.walk){
   if(a.party.wait)a.party.distance=a.party.previous
   else a.p.position.set(a.nextX,0,a.nextZ)
  }
  const {p,body,arms,legs,walk,vendor,head,seed,guest,friend}=a
  const hello=T.MathUtils.smoothstep(a.hello,0,.53)
  const chat=friend&&!a.hello ? .5+.5*sin(t*1.29+a.party.id*2.5) : 0
  const talking=chat*chat
  const lookAtFriend=friend?Math.atan2(friend.p.position.x-p.position.x,friend.p.position.z-p.position.z)-p.rotation.y:0
  const glance=T.MathUtils.clamp(Math.atan2(sin(lookAtFriend),cos(lookAtFriend)),-1,1)*talking
  p.visible=vendor||!race.active
  const gaitState=advance(a.gait,p.position,p.rotation.y,p.scale.x,1,dt)
  flutter(body.userData.folds,gaitState,t+seed,dt)
  const {weight,swing,shift,lift}=gaitState
  const breath=sin(t*1.87+seed)
  const dx=eye.position.x-p.position.x,dz=eye.position.z-p.position.z
  const angle=Math.atan2(dx,dz)-p.rotation.y
  const turn=Math.atan2(sin(angle),cos(angle))
  const dist=Math.hypot(dx,dz)
  const interested=dist<(vendor?3.65:2.85)&&Math.abs(turn)<(vendor?1.18:.98)
  a.lookTime=interested?a.lookTime+dt:0
  const notice=interested&&(vendor||a.lookTime<1.6||sin(t*.94+seed)>.7)
  a.watch=approach(a.watch,notice?1:0,notice?5:2.6,dt)
  const attention=Math.max(a.watch,hello),welcome=vendor&&a.lookTime<1.5?sin(a.lookTime*pi/1.5)**2:0
  const task=sin(t*(1.47+.046*seed)+seed)
  const target=attention*turn*.71+(1-attention)*(.13*task+.69*glance)
  head.rotation.y=approach(head.rotation.y,target,6,dt)
  const tilt=Math.atan2(p.position.y+1.54*p.scale.y-eye.position.y,Math.max(.6,dist))
  head.rotation.x=approach(head.rotation.x,
    (1-attention)*(vendor?.29+.084*task:guest?.child?-.095-.24*talking:friend?.guest.child?.06+.21*talking:.036)+attention*T.MathUtils.clamp(tilt,-.23,.23)+welcome*.158,7,dt)
  head.rotation.z=.032*sin(.96*t+seed)-attention*.047
  const blink=Math.pow(Math.max(0,cos(t*(1.39+.04*seed)+seed+sin(t*.87+seed)*.36)),190)
  const smile=(vendor?.13:.07)+attention*(vendor?.83:.42)+.28*talking+.29*hello+.045*breath
  const gaze=T.MathUtils.clamp(1.9*(turn-head.rotation.y),-1,1)*attention+.085*sin(t*3.3+seed)
  head.userData.expression.set(blink,smile,gaze,Math.max(welcome,hello,a.inner?talking:0)*(.5+.5*sin(17*t)))
  body.rotation.y=-.091*swing+(vendor?.12*task:0)+.19*attention*turn+.15*glance
  body.rotation.x=(vendor?.063+.07*welcome:.026*weight)
  body.rotation.z=.014*breath+.48*shift
  body.position.set(shift,.0045*breath+lift,.0)
  head.position.set(0,headHeight,.011).applyQuaternion(body.quaternion).add(body.position)
  for(let i=0;i<2;i++){
   const k=i?1:-1,f=gaitState.feet[i]
   const shoe=a.ankles[i]
   shoe.position.set(f.x,f.y,f.z)
   shoe.rotation.x=f.pitch
   const leg=legs[i]
   leg.position.copy(shoe.position);leg.position.y+=.071
   shin.set(k*.084+shift,(a.thighs.length?.46:.35)+lift,.34*f.z+.031*weight).sub(leg.position)
   leg.scale.y=shin.length()
   leg.quaternion.setFromUnitVectors(up,shin.normalize())
   if(a.thighs.length){
    const knee=a.thighs[i]
    knee.position.set(k*.084+shift,.389+lift,.34*f.z+.031*weight)
    knee.rotation.x=-.75*f.z
   }
   const arm=arms[i]
   arm.position.set(.179*k,1.311,.004).applyQuaternion(body.quaternion).add(body.position)
   const serve=vendor?sin(t*(1.47+.046*seed)+seed+i*2.13):0
   const fan=!vendor&&a.fan&&i===1?(1-weight)*(.5+.5*sin(t*3.4+seed)):0
   const wave=i===0 ? hello*T.MathUtils.smoothstep(2.45-a.hello,0,.32) : 0
   const snack=i===1&&(guest?.prop==='apple'||guest?.prop==='floss')
   const bend=snack?-.97-.24*task:vendor?-.89-.23*serve+.24*welcome:-.23-.14*(1-weight)-.64*fan-.08*k*swing
   arm.rotation.set(vendor?-.32-.21*serve+.17*welcome:-.29*k*swing-.085-.22*fan,
    body.rotation.y-(vendor?.24*k:0),k*(.119+.043*breath+(vendor?.09*serve:0)),'YXZ')
   arm.rotation.z-=wave*(.79+.19*sin(t*12))
   arm.rotation.x-=wave*.8
   if(snack)arm.rotation.x=-.24+.08*task
   arm.userData.bend=bend-1.61*wave
   wrist(a.hands[i],arm.userData.bend,.085*task+.44*fan)
  }
  if(a.balloon){
   a.hands[1].getWorldQuaternion(a.balloon.quaternion).invert()
   a.balloon.rotation.z+=.19*sin(t*4+seed)
   a.balloon.scale.y=.86+.14*sin(t*7+seed)
  }
 }
 for(let {sprite,x,z,k} of foam){
  let a=(t*.63+k*.317)%1
  sprite.position.set(x+.116*sin(t*2+k),1.17+.81*a,z+.15*cos(t+k))
  sprite.scale.set(.082+.22*a,.16+.46*a,1);sprite.material.opacity=.109*sin(pi*a)
 }
 goldfish(t)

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
 if(id===4||id===6)for(let k=0;k<14;k++){
  let sprite=new T.Sprite(vapor.clone());world.add(sprite)
  foam.push({sprite,k,x:3.2*s,z:z+(rand()-.5)*2})
 }

}
for(let s of [-1,1]){

 ;(s<0?[0,4,2,5,7,12]:[3,1,6,13,14,15]).forEach((id,i)=>stall(s,12-i*6,id))
}
for(const [id,pair] of parties.entries()){
 const moving=id<7,side=id%2?-1:1
 const group=makeParty(id)
 if(moving)visitors.push(group)
 const duo=pair.map((guest,i)=>{
  const {x,z,angle}=moving?companionPath(group,i):{x:side*2.055,z:[12,6,0,-12][id-7]+(i?-.56:.49),angle:side*pi/2}
  const actor=person(x,z,angle,moving,false,false,guest)
  actor.party=group;actor.inner=i
  return actor
 })
 duo[0].friend=duo[1];duo[1].friend=duo[0]
}
stall(-1,17.38,16)
const displayGoods=market(world,stalls,texture,shadow)
for(let z of [-22,20]){
 let side=z<0?1:-1
 panel(texture(128,192,c=>{c.fillStyle='#ffe3a3';c.font='bold 72px serif';c.fillText('奉',28,80);c.fillText('納',28,164)}),0,5.02,z+side*.24,.71,1,side>0?0:pi)
}
for(let i=-4;i<=4;i++)glow(i,3.65,-29.43,2)
for(let s of [-1,1])for(let z of [-26,-23,18]){
 if(z===18&&s<0)continue
 glow(s*3.55,1.82,z,3);light(s*3.55,z,5,5)
}
const grove=nightWalk(world,texture,glow,tone)
const carriers=[]
for(const side of [-1,1])for(const offset of [-1.98,-1.24,1.24,1.98]){
 const actor=person(offset,35,pi/2,false,false,true)
 carriers.push({actor,offset,side})
}
let mikoshi,festivalTime=-5,beatIndex=-1,viewing=false,viewpoint=0,cheer=0
// The two beams and their bearers move as one body. Leave the north
// side of the bridge open even when the procession is waiting.
const convoy={x:15.87*sin(festivalTime*.075),z:34.78,w:2.17,d:.64,r:.68}
const blocks=[...fixtures(),convoy]
for(const a of people){
 a.block={get x(){return a.p.position.x},get z(){return a.p.position.z},r:.305+.29*a.p.scale.x}
 blocks.push(a.block)
}
let processionClock=0
function procession(dt){
 processionClock+=dt
 const next=15.87*sin((festivalTime+dt)*.075)
 if(race.active||clearance(player.x-next+convoy.x,player.z,convoy)>=0)festivalTime+=dt
 const t=festivalTime,phase=t*.075
 const x=15.87*sin(phase),z=34.78+.056*sin(4*t),dir=cos(phase)>0?1:-1
 convoy.x=x
 const beat=processionClock*pi/.48,bounce=.047*sin(2*beat)+cheer*.105
 cheer=Math.max(0,cheer-dt*2.3)
 mikoshi.visible=!race.active
 mikoshi.position.set(x,6+bounce,z)
 mikoshi.rotation.set(.046*sin(beat),0,.018*cos(beat))
 for(const {actor,offset,side} of carriers){
  const {p,body,arms,legs,head}=actor
  p.visible=mikoshi.visible;p.position.set(x+offset,6,z+.676*side)
  const target=dir*pi/2
  p.rotation.y+=(target-p.rotation.y)*Math.min(1,dt*7)
  const step=sin(beat+.2*offset)*(.12+.35*Math.abs(cos(phase)))
  const lift=bounce+offset*mikoshi.rotation.z-side*.49*mikoshi.rotation.x
  body.position.y=lift;head.position.y=headHeight+lift
  head.rotation.y=.15*sin(beat+offset);head.rotation.x=.08*cos(beat)
  for(let k=0;k<2;k++){
   legs[k].rotation.x=k?step:-step
   arms[k].position.y=1.339+lift
   const supporting=(k?1:-1)===side*dir
   arms[k].rotation.x=supporting?0:1.38+.22*step
   arms[k].rotation.y=supporting?0:.16*(k?1:-1)
  }
 }
 const beatNo=Math.floor(processionClock/.48)
 if(beatNo!==beatIndex){
  beatIndex=beatNo
  const volume=viewing?1:Math.max(0,1-Math.hypot(player.x-x,player.z-z)/15)
  if(started&&!race.active&&!watching&&volume>.01){
   tone(beatNo%2?161:108,.31,.15*volume,49)
   if(beatNo%4===0)tone(1440,.53,.034*volume,1430)
  }
 }
 if(!viewing)return
 const scale=eye.aspect<.85?1.65:1
 if(viewpoint===0)eye.position.set(x+3.95*scale,8.54,z+3.54)
 if(viewpoint===1)eye.position.set(x+6.38*scale,7.44,z+1.11)
 if(viewpoint===2)eye.position.set(x-5.52*scale,12.51,z+6.85*scale)
 eye.lookAt(x,7.86,z)
}
const valleyScene=valley({world,texture,gradient,rand,box,shape,ball,pole,cube,lit,glow,flat})
sanctuary(world)
// Flatten articulated parts into one GPU batch per material and shape.
const poses=new Map()
for(let {g,m,parent,list} of batches.values()){
 const k=g.uuid+m.uuid+(parent===world?'fixed':'live')
 if(!poses.has(k))poses.set(k,{g,m,instances:[]})
 const out=poses.get(k).instances
 let actor=parent
 while(actor!==world&&actor.parent!==world)actor=actor.parent
 for(let [matrix,col] of list)out.push({matrix,col,parent,actor})
}
batches.clear()
const motion=[],transform=new T.Matrix4(),bounds=new T.Sphere(new T.Vector3(),1.63),frustum=new T.Frustum()
for(let {g,m,instances} of poses.values()){
 const dynamic=g===robe||g===faces.face||g===drape
 const mesh=new T.InstancedMesh(dynamic?g.clone():g,m,instances.length)
 if(dynamic){
  const width=g===drape?1:4
  mesh.geometry.setAttribute(g===drape?'elbow':g===robe?'folds':'expression',new T.InstancedBufferAttribute(new Float32Array(instances.length*width),width).setUsage(T.DynamicDrawUsage))
 }
 if(m.isMeshLambertMaterial)mesh.receiveShadow=true
 if(instances[0].parent!==world&&!m.transparent)mesh.layers.enable(3)
 instances.forEach(({matrix,col},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
 if(instances[0].parent!==world){
  motion.push({mesh,instances});mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.instanceColor.setUsage(T.DynamicDrawUsage)
 }
 world.add(mesh)
}
function animateBatches(){
 // Compact animated batches so hidden actors incur no vertex cost.
 frustum.setFromProjectionMatrix(transform.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse))
 for(const {p} of locals){
  bounds.center.copy(p.position);bounds.center.y+=.86
  p.userData.draw=p.visible&&frustum.intersectsSphere(bounds)
  if(p.userData.draw)p.updateMatrixWorld()
 }
 for(const {mesh,instances} of motion){
  let count=0
  const {elbow,expression,folds}=mesh.geometry.attributes
  for(const {matrix,parent,col,actor} of instances){
   if(!actor.userData.draw||!parent.visible)continue
   if(folds)parent.userData.folds.toArray(folds.array,count*4)
   if(expression)parent.userData.expression.toArray(expression.array,count*4)
   if(elbow)elbow.setX(count,parent.userData.bend)
   mesh.setMatrixAt(count,transform.multiplyMatrices(parent.matrixWorld,matrix))
   mesh.setColorAt(count++,col)
  }
  if(folds)folds.needsUpdate=true
  if(expression)expression.needsUpdate=true
  if(elbow)elbow.needsUpdate=true
  mesh.count=count
  mesh.instanceMatrix.needsUpdate=true
  mesh.instanceColor.needsUpdate=true
 }
}
// Overlapping shells leave a short fading trail behind each spark.
const shells=Array.from({length:6},()=>{
 const geo=new T.BufferGeometry(),pos=new Float32Array(180*6*3),rgb=new Float32Array(pos.length)
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 const mesh=new T.Points(geo,new T.ShaderMaterial({
  vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  uniforms:{life:{value:0},pixels:{value:1}},
  vertexShader:`varying vec3 flame;uniform float life,pixels;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    float id=floor(float(gl_VertexID)/6.);
    float k=fract(id*.618034);
    float fade=1.-smoothstep(1.06+k*.82,2.14+.66*k,life);
    float spark=.74+.26*sin(life*21.+id*73.);
    flame=color*fade*spark+vec3(.72,.48,.22)*exp(-life*6.)*fade;
    gl_PointSize=clamp(pixels*(.23+.23*k)/max(1.,-p.z),2.2,13.);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`varying vec3 flame;
   void main(){
    vec2 q=gl_PointCoord-.5;
    float d=dot(q,q);
    gl_FragColor=vec4(flame*(1.6*exp(-64.*d)+.21*exp(-14.*d)),1.);
    #include <colorspace_fragment>
   }`
 }))
 mesh.frustumCulled=false;mesh.visible=false;world.add(mesh)
 return {mesh,geo,pos,rgb,t:6}
})
let age=10,finale=0,shellNo=0,rainbow=0
function fireworks(dt){
 rainbow=Math.max(0,rainbow-dt)
 age+=dt;finale=Math.max(0,finale-dt)
 if(age>(finale?(finale<4?.43:.86):(!started&&!touring?2.35:6.5))){
  age=0
  const s=shells[shellNo++%shells.length]
  s.mesh.position.set(finale?sin(shellNo*2.4)*(touring?Math.min(11,eye.aspect*12):15):rand()*24-12,21+rand()*9,-45)
  s.t=started||touring?0:.81;s.radius=finale?6+rand()*5:7;s.shape=finale&&stamps.size>=8&&shellNo%2===0?3:shellNo%3
  const festive=rainbow>0&&!touring&&!race.active
  if(festive)s.shape=3
  const color=new T.Color([0xffc455,0xff659c,0x65faff,0xab84ff,0xff8038][shellNo%5])
  for(let i=0;i<180;i++){
   const hue=festive?new T.Color().setHSL((i*2.39996/(2*pi)+shellNo*.11)%1,.91,.64):i%6===0?new T.Color(0xffebbd):color
   for(let j=0;j<6;j++)hue.clone().multiplyScalar((1-j/6)**2).toArray(s.rgb,18*i+j*3)
  }
  s.geo.attributes.color.needsUpdate=true
  if((started||touring)&&!playing)thunder(s.mesh.position,eye.position.distanceTo(s.mesh.position))
 }
 for(const s of shells){
  s.t+=dt;s.mesh.visible=s.t<2.8
  if(!s.mesh.visible)continue
  for(let i=0;i<180;i++){
   const v=i/90-1,a=i*2.39996,d=Math.sqrt(1-v*v)
   for(let j=0;j<6;j++){
    const t=Math.max(0,s.t-j*.042),r=s.radius*(.935+.084*sin(87.43*i)+.032*cos(i*33.1))*(1-Math.exp(-t*1.86))*(s.shape===1&&i%2?.59:1)
    const k=i*18+j*3
    if(s.shape===3){
     const flower=r*(.74+.26*cos(5*a))
     s.pos[k]=flower*cos(a);s.pos[k+1]=flower*sin(a)-t*t*.69;s.pos[k+2]=0
     continue
    }
    s.pos[k]=r*cos(a)*(s.shape===2?1:d)
    s.pos[k+1]=(s.shape===2?sin(a):v)*r-t*t*1.02
    s.pos[k+2]=s.shape===2?0:r*d*sin(a)
   }
  }
  s.mesh.material.uniforms.life.value=s.t
  s.mesh.material.uniforms.pixels.value=renderer.domElement.height
  s.geo.attributes.position.needsUpdate=true
 }
}
const travelerModel=traveler(world,texture,shadow,faces)
const player=travelerModel.root.position
player.set(0,12,50.61)
let started=false,yaw=0,pitch=-.207,bob=0,mx=0,my=0,look=null,stick=null,near=null
let heading=0,vx=0,vz=0,first=false,manual=false,run=false,forget=0,fromAbove=false
eye.rotation.order='YXZ'
const keys=new Set(),pad=$('stick'),view=$('view')
function notice(str,ms=3600){
 clearTimeout(forget);$('hint').textContent=str;$('hint').hidden=false;forget=setTimeout(()=>$('hint').hidden=true,ms)
}
function scenic(){
 if(!started||race.active||playing||book.open)return
 const hidden=$('hud').classList.toggle('clear')
 $('scenic').setAttribute('aria-pressed',String(hidden))
 release();keys.clear()
}
$('scenic').onclick=scenic
function toggle(){
 first=!first;$('lens').textContent=first?'追従':'主観'
 pitch=first?0:-.154;manual=false
}
$('lens').onclick=toggle
$('run').onclick=()=>{run=!run;$('run').textContent=run?'歩く':'走る';$('run').classList.toggle('fast',run)}
function move(e){
 if(e.pointerId===stick){
  let b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,k=Math.max(34,Math.hypot(x,y))
  mx=x/k;my=y/k;$('knob').style.transform='translate('+mx*34+'px,'+my*34+'px)'
 }else if(look&&look.id===e.pointerId){
  if(!look.dragging&&Math.hypot(e.clientX-look.x,e.clientY-look.y)<6)return
  look.dragging=true
  yaw-=(e.clientX-look.x)*.0054;pitch=T.MathUtils.clamp(pitch-(e.clientY-look.y)*.0045,-1.13,1.22)
  manual=true;look.x=e.clientX;look.y=e.clientY
 }
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick=e.pointerId;move(e)}
view.onpointerdown=e=>{if(look)return;grove.stop();view.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY}}
addEventListener('pointermove',move)
const greeted=new Set()
try{
 for(const id of JSON.parse(localStorage.yoiGreetings||'[]'))if(parties[id]&&Number.isInteger(id))greeted.add(id)
}catch{}
const ray=new T.Raycaster(),lo=new T.Vector3(),hi=new T.Vector3()
function greet(e){
 if(!started||playing||touring||viewing||watching||race.active||book.open||album.busy||$('hud').classList.contains('clear'))return
 const rect=view.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},eye)
 let hit=null,best=Infinity
 for(const a of people){
  const p=a.p
  if(!p.userData.draw||p.position.distanceTo(player)>8)continue
  lo.copy(p.position);lo.y=.24*p.scale.y
  hi.copy(p.position);hi.y=1.56*p.scale.y
  const dist=ray.ray.origin.distanceTo(hi)
  const gap=Math.sqrt(ray.ray.distanceSqToSegment(lo,hi))
  if(gap>Math.max(.25*p.scale.x,.026*dist))continue
  const score=dist+gap*3
  if(score<best){hit=a;best=score}
 }
 if(!hit)return
 const {guest,party}=hit
 hit.hello=2.45;party.greeting=2.65
 const count=greeted.size
 greeted.add(party.id)
 if(count!==greeted.size){
  try{localStorage.yoiGreetings=JSON.stringify([...greeted])}catch{}
  tone(630+count*30,.29,.055)
 }
 const extra=count===2&&greeted.size===3?'虹の花火が咲くよ。月見台か境内へ！':greeted.size<3?'ごあいさつ　'+greeted.size+' / 3 組':''
 notice(guest.name+'「'+guest.line+'」'+(extra?'\n'+extra:''),4500)
}
function release(e){
 if(e?.type==='pointerup'&&look?.id===e.pointerId&&!look.dragging&&Math.hypot(e.clientX-look.x,e.clientY-look.y)<7)greet(e)
 if(!e||e.pointerId===stick){stick=null;mx=my=0;$('knob').style.transform=''}
 if(!e||look?.id===e.pointerId)look=null
}
for(let ev of ['pointerup','pointercancel'])addEventListener(ev,release)
addEventListener('blur',()=>{keys.clear();release()})
addEventListener('keydown',e=>{
 if(touring&&e.code==='Escape'){$('exitFilm').click();return}
 if(!started||book.open||race.active||album.busy)return
 if(viewing){
  if(e.code==='Escape')$('leaveParade').click()
  if(e.code==='KeyP')album.requestShot()
  if(e.code==='Space'&&!e.repeat){e.preventDefault();$('cheer').click()}
  return
 }
 if(watching){if(e.code==='Escape')$('bank').click();if(e.code==='KeyP')album.requestShot();return}
 if(playing){if(e.code==='Escape')$('back').click();return}
 keys.add(e.code)
 if(e.repeat)return
 if(e.code==='KeyE'&&near)$('action').click()
 if(e.code==='KeyV')toggle()
 if(e.code==='KeyP')album.requestShot()
 if(e.code==='KeyT')$('clock').click()
 if(e.code==='KeyH')scenic()
 if(e.code==='KeyM')$('place').click()
 if(e.code==='KeyR')resetAngle()
})
function resetAngle(){grove.stop();release();first=false;$('lens').textContent='主観';yaw=0;manual=false;pitch=-.12}
$('north').onclick=resetAngle
addEventListener('keyup',e=>keys.delete(e.code))
$('start').onclick=()=>{
 started=true;$('intro').hidden=true;$('hud').hidden=false;sound()
 notice(matchMedia('(pointer:fine)').matches?'WASD 移動　Shift 走る　ドラッグ 視点　E 調べる　M 地図':'左下で歩く　右側をなぞって見回す',5500)
}
let touring=false,night=0,nightTarget=0,watching=false
const film=cinema(()=>{age=9;finale=9},resolve)
$('tour').onclick=()=>{
 sound();freeze();touring=true;film.start();$('intro').hidden=true
}
$('exitFilm').onclick=()=>{
 touring=false;film.stop();grove.stop();resetAngle();finale=0
 nightTarget=night>.5?1:0;$('clock').textContent=nightTarget?'夕へ':'夜へ'
 $('start').click()
}
const evening=new T.Color(0x7b8796),midnight=new T.Color(0x192941)
const sunset=new T.Color(0xffcc97),cool=new T.Color(0x9cb8ff)
function freeze(){release();keys.clear();vx=vz=0}
const album=memories(view,tone,freeze)
$('clock').onclick=()=>{
 nightTarget=1-nightTarget
 $('clock').textContent=nightTarget?'夕へ':'夜へ'
 notice(nightTarget?'夜の帳が下りる。':'夕暮れの町へ。',1900)
}
$('leaveParade').onclick=()=>{
 freeze();viewing=false;$('parade').hidden=true;$('hud').hidden=false
}
$('cheer').onclick=()=>{cheer=1;tone(228,.23,.08,66);tone(1260,.52,.039,1310)}
$('paradeShot').onclick=album.requestShot
$('switchView').onclick=()=>{viewpoint=(viewpoint+1)%3}
$('bank').onclick=()=>{
 freeze();watching=false;$('watch').hidden=true;$('hud').hidden=false
}
function lightScene(dt){
 night+=(nightTarget-night)*(1-Math.exp(-dt*1.64))
 hemi.intensity=1.06-.54*night
 sun.color.copy(sunset).lerp(cool,night);sun.intensity=1.72-1.06*night
 world.fog.color.copy(evening).lerp(midnight,night)
 lamp.intensity=3.85+night*1.35
}
let sent=false
try{sent=localStorage.yoiRiver==='1'}catch{}
$('action').onclick=()=>{
 if(!near)return
 release();keys.clear();vx=vz=0;$('hint').hidden=true
 if(near.id===17){
  viewing=true;viewpoint=0;$('parade').hidden=false;$('hud').hidden=true;return
 }
 if(near.id===18){grove.call();$('hint').hidden=true;yaw=pi;pitch=-.25;manual=true;return}
 if(near.id===19){yaw=heading=pi;manual=false;pitch=-.12;notice('竹林の先に、蛍の池があります。');return}
 if(near.id===11||near.id===9){
  const boat=near.id===11
  album.compose(boat,message=>{
   if(boat){
    sent=watching=true;try{localStorage.yoiRiver='1'}catch{}
    valleyScene.river.launch(message);$('watch').hidden=false;$('hud').hidden=true
    tone(880,1.8,.06,650)
   }else{
    inscribe(message);plaque.visible=true
    try{localStorage.yoiWish='1'}catch{}
    player.z=-24.69;player.x=4.91;yaw=-pi/2;pitch=-.214;manual=true
    notice('願いを絵馬に託した。',2300);tone(1180,.65,.085,790)
   }
  });return
 }
 if(near.id===10){
  yaw=pi/2;pitch=-.39;manual=true
  notice('ひんやりした水が、指先を伝った。');tone(380,.65,.085,1150);return
 }
 if(near.id===8){
  yaw=0;pitch=player.z>30?.118:.66;manual=true;age=10
  if(stamps.size>=4)finale=stamps.size>=8?36:18
  if(greeted.size>=3){rainbow=6;finale=Math.max(finale,6)}
  tone(980,1.5,.07);return
 }
 openStall(near.id,names[near.id],()=>{keys.clear();if(stamps.size>=4)age=5})
}
Object.assign(names,{16:'射的',12:'輪投げ',13:'ヨーヨー釣り',14:'スマートボール',15:'花火合わせ'})
const calls=['餌で集めて、一気にすくおう','三杯、きれいに仕上げてね','太鼓の音に合わせておいで','ぱりっと、ひと口どうぞ','焼きたてが一番だよ','ふわふわ、できたてだよ','醤油の焦げたいい匂い','冷えてるよ、一本どうぞ']
Object.assign(calls,{16:'金のだるまは五点だよ',12:'動く的を狙って七投勝負',13:'紙ひもが切れないようにね',14:'真ん中に落ちたら八点だよ',15:'四角くつないで一斉開花'})
let lastText=''
const book=$('book')
$('place').onclick=()=>{
 release();keys.clear();vx=vz=0
 $('list').replaceChildren()
 const p=player
 const row=(title,done,dist)=>{
  const line=document.createElement('div')
  line.textContent=(done?'済　':'○　')+title+'　'+dist
  if(done)line.className='collected'
  $('list').appendChild(line);return line
 }
 for(const id of [16,12,13,14,15,0,1,2,4,3,5,6,7]){
  const best=stalls.filter(s=>s.id===id).sort((a,b)=>Math.abs(a.z-p.z)-Math.abs(b.z-p.z))[0]
  const z=best.z-p.z
  const done=stamps.has(id)||snacks.has(id)
  const btn=document.createElement('button')
  btn.className='shopLink'+(done?' collected':'')
  const label=document.createElement('b'),detail=document.createElement('span')
  label.textContent=(done?'済　':'')+names[id]
  detail.textContent=(best.s<0?'西':'東')+Math.round(Math.hypot(best.s*2.76-p.x,z))+'m　'+([3,5,6,7].includes(id)?'味見':historyFor(id))+' 〉'
  btn.append(label,detail)
  btn.onclick=()=>{
   book.close();freeze();player.set(best.s*.84,0,best.z);landing(player,blocks);heading=yaw=-best.s*pi/2
   manual=false;pitch=-.09;near=best;$('hud').classList.remove('clear')
   $('action').click()
  }
  $('list').appendChild(btn)
 }
 row('灯籠流し',sent,'橋の西端')
 row('絵馬',plaque.visible,'境内の東')
 book.showModal()
}
$('arcades').onclick=()=>{if(!started)$('start').click();$('place').click()}
function visit(x,z,angle){
 book.close();freeze();$('hud').classList.remove('clear')
 player.set(x,height(z,x),z);travelerModel.root.rotation.y=yaw=heading=angle;manual=false;pitch=-.12;near=null
 $('hint').hidden=true;lastText=''
}
$('toGrove').onclick=()=>visit(0,57.8,pi)
$('toBridge').onclick=()=>{visit(0,36.94,0);near={id:17};$('action').click()}
$('closeBook').onclick=()=>book.close()
const race=lanternRun(world,bloom,tone)
function beginRun(){
 if(!started)$('start').click()
 $('hud').classList.remove('clear')
 keys.clear();release();resetAngle();first=false;run=false
 $('run').classList.remove('fast');$('run').textContent='走る';$('lens').textContent='主観'
 player.set(0,12,50.61);heading=vx=vz=0;travelerModel.root.rotation.y=0;pitch=-.27
 $('feedback').getAnimations().forEach(a=>a.cancel())
 $('hud').hidden=true;$('hint').hidden=true
 if(book.open)book.close()
 race.start()
}
$('challenge').onclick=$('again').onclick=$('raceBook').onclick=beginRun
$('stop').onclick=$('free').onclick=()=>{
 race.stop();landing(player,blocks);$('hud').hidden=false;resetAngle();keys.clear();lastText=''
}

function walk(dt){
 const key=k=>+keys.has(k)
 yaw+=dt*1.93*(key('ArrowLeft')-key('ArrowRight'))
 const u=mx+key('KeyD')-key('KeyA'),v=my+key('KeyS')+key('ArrowDown')-key('KeyW')-key('ArrowUp')
 const scale=(run||key('ShiftLeft')||key('ShiftRight')?5.48:2.86)/Math.max(1,Math.hypot(u,v))
 const accel=1-Math.exp(-dt*13)
 vx+=((u*cos(yaw)+v*sin(yaw))*scale-vx)*accel
 vz+=((v*cos(yaw)-u*sin(yaw))*scale-vz)*accel
 const p=player,x=p.x,z=p.z
 slide(p,vx*dt,vz*dt,blocks)
 const dist=Math.hypot(x-p.x,z-p.z)
 if(dist>.001)heading=Math.atan2(x-p.x,z-p.z)
 bob+=dist*4.9
 near=null;let best=4
 for(let a of stalls){
  let dx=a.s*2.76-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=(-dx*sin(yaw)-dz*cos(yaw))/d
  if(d<3.6&&Math.abs(dz)<2.67&&dot>-.16&&d-dot<best){near=a;best=d-dot}
 }
 if(p.z<-23)near={id:p.x>4?9:p.x< -4?10:8}
 if(p.z>50.3&&p.z<56)near={id:8}
 if(p.z>=56&&p.z<59.9&&cos(yaw)>0)near={id:19}
 if(p.z>72.1)near={id:18}
 if(p.z>34&&p.z<38)near={id:17}
 if(p.x< -19.5)near={id:11}
 if(p.x>18.5)near={id:2}

 let loc=p.z>72.1?'蛍の池':p.z>59.9?'風鈴の小径':p.z>50?'月見台':p.x< -19?'灯籠河岸':p.x>19?'櫓広場':p.z>33.94&&p.z<38.06?'朱の橋':p.z>21?'月見坂':p.z<-21?'境内':p.z<-9?'鳥居前':p.z<7?'夜店通り':'表参道'
 if(lastText!==loc){
  lastText=loc
  if(loc==='風鈴の小径')notice('風鈴の音をたどって、奥の池へ。')
  if(loc==='蛍の池')notice('足を止めて、蛍を呼んでみよう。')
  if(loc==='朱の橋')notice('← 灯籠流し　　↑ 夜店通り　　太鼓櫓 →',5100)
  if(loc==='表参道')notice(greeted.size<3?'近くの人をタップ。３組にあいさつすると虹の花火！':'行きたい屋台の方を向くと、店に入れます。')
 }
 $('where').textContent=loc
 $('count').textContent='祭り帳　'+stamps.size+' / 9'
 $('action').hidden=!near
 if(near){
  let label=near.id===17?'神輿を追う':near.id===18?'蛍を呼ぶ':near.id===19?'竹林を向く':near.id===11?'灯籠を流す':near.id===9?'絵馬を奉納':near.id===10?'手を清める':near.id===8?(greeted.size>=3?'虹の花火を眺める':stamps.size>=8?'花火大会を始める':stamps.size>=4?'大花火を上げる':'花火を眺める'):names[near.id]+'　〉'
  const call=calls[near.id]||''
  if($('action').dataset.call!==call)$('action').dataset.call=call
  if($('action').textContent!==label)$('action').textContent=label
 }
 return dist/Math.max(.001,dt)
}
let armLength=0
function camera(dt,t,speed){
 const p=player,high=height(p.z,p.x)
 if(!manual){
  const down=stairs(p.z,p.x)
  const aim=!started?-.207:first?(down?-.29:0):down?-.375:p.z>50?-.25:-.135
  pitch+=(aim-pitch)*(1-Math.exp(-dt*4))
 }
 if(first){
  armLength=0
  eye.position.set(p.x,high+1.68+.018*sin(bob),p.z)
 }else{
  const limit=followRange(p.x,p.z,yaw)
  // Pull in for obstacles, ease back out instead of snapping at each bend.
  armLength=armLength?approach(armLength,limit,limit<armLength?22:6,dt):limit
  const range=Math.min(limit+.12,armLength)
  const x=p.x+sin(yaw)*range,z=p.z+cos(yaw)*range
  const aim=race.active?1.47:Math.min(1.17,.90+.075*range)
  const y=high+aim-range*Math.tan(pitch)
  eye.position.set(x,Math.max(y,height(z,x)+.36),z)
 }
 eye.rotation.set(pitch,yaw,0,'YXZ')
 travelerModel.root.visible=!first
 if(travelerModel.update(t,dt,speed,heading,stairs(p.z,p.x))&&started&&!touring)step(p)
 procession(dt)
 if(viewing)travelerModel.root.visible=false
 if(touring){
  film.tick(eye,dt)
  travelerModel.root.visible=false
  night=nightTarget=film.night
 }
 grove.tick(dt,touring?eye.position:p,night)
 if(p.z>72.1&&(speed>.14||keys.has('ArrowLeft')||keys.has('ArrowRight')))grove.stop()
 if(first&&!viewing&&!touring&&grove.follow(eye,p))travelerModel.root.visible=false
 lightScene(dt);valleyScene.tick(t,eye,dt,night)
 if(watching&&valleyScene.river.finished)$('bank').click()
 if(watching){travelerModel.root.visible=false;valleyScene.river.watch(eye);valleyScene.sky.position.copy(eye.position)}
}
const drawScene=finish(renderer)
let prev=performance.now()
function frame(now){
 const elapsed=Math.max(0,(now-prev)/1000);prev=now
 let dt=Math.min(touring?.5:.1,elapsed)
 if(touring&&film.done)$('exitFilm').click()
 if(!playing&&!book.open&&!$('compose').open&&!$('print').open){
 const ratio=quality.tick(elapsed)
 if(ratio)renderer.setPixelRatio(ratio)
 const wasDone=race.done
 const speed=race.active?race.update(player,dt):started&&!watching&&!viewing?walk(dt):0
 if(race.active){
  if(race.done){if(!wasDone){resolve();age=12;finale=18;pitch=.71;manual=true}}
  else{pitch+=(-.28-(stairs(player.z)?.23:0)-pitch)*Math.min(1,5*dt);manual=true}
 }
 camera(dt,now/1000,speed||0)
 eye.updateMatrixWorld();listen(eye,race.done)
 streetLife(now/1000,dt)
 if(viewing)lamp.position.set(mikoshi.position.x+1,8.4,36.38)
 else if(touring)lamp.position.set(eye.position.x,eye.position.y+1.1,eye.position.z-.8)
 else lamp.position.set(player.x,player.y+2.39,player.z-.9)
 displayGoods(eye)
 const side=eye.position.x<0?-1:1
 const stallZ=side<0&&eye.position.z>14.7?17.38:Math.round(eye.position.z/6)*6
 counterLight.position.set(side*3.34,2.25,stallZ)
 counterLight.intensity=stallZ>=-18&&stallZ<=17.38?3.8*(1-T.MathUtils.smoothstep(Math.abs(stallZ-eye.position.z),1.54,2.67))*T.MathUtils.smoothstep(Math.abs(eye.position.x),.26,1.6):0
 animateBatches();fireworks(dt)
 wetStreet(renderer,eye,now/1000)
 valleyScene.river.reflect(renderer,eye)
 grove.reflect(renderer,eye)
 drawScene(world,eye,dt);album.afterRender(viewing?'神輿渡御':watching?'灯籠流し':lastText)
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
// Both sets of blocks on the river wall share wet stone and a waterline.
const riverStone=texture(512,256,c=>{
 let state=103
 const rnd=()=> (state=state*16807%2147483647)/2147483647
 c.fillStyle='#6f625e';c.fillRect(0,0,512,256)
 for(let j=0;j<60000;j++){
  const r=1+Math.pow(1-j/60000,11)*22
  c.fillStyle=rnd()<.5?'#b8b3a525':'#161e282c'
  c.fillRect(512*rnd(),256*rnd(),r*1.5,r)
 }
})
riverStone.wrapS=riverStone.wrapT=T.RepeatWrapping
function surface(geo,src,m,name){
 if(name.startsWith('Kawadoko')&&['Andesite','Granite'].includes(src.name)){
  const pos=geo.getAttribute('position'),uv=[],colors=[]
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),wet=T.MathUtils.smoothstep(y,.48,.85)
   uv.push(x*.48,y)
   colors.push(.24+.43*wet,.38+.32*wet,.44+.28*wet)
  }
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  m.color.set(0xffffff);m.map=riverStone;m.vertexColors=true
  return
 }
 if(src.name==='Andesite'){
  const pos=geo.getAttribute('position'),arr=[]
  for(let i=0;i<pos.count;i++)arr.push(pos.getX(i)/5,pos.getZ(i)/5+pos.getY(i)*.1)
  const pavement=stone.clone();pavement.repeat.set(1,1);pavement.needsUpdate=true
  geo.setAttribute('uv',new T.Float32BufferAttribute(arr,2));m.map=pavement;m.color.set(0xffedee)
 }
 if(['Deck','Cedar','Cypress','Hinoki','Shimenawa'].includes(src.name)){
  const pos=geo.getAttribute('position'),arr=[]
  const deck=/^(Hashi|Crossing)/.test(name)
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   if(deck)arr.push(x*.18,z*1.9+.024*sin(x*5+z*7))
   else arr.push(y*.26+z*.43,x*2+y*.15+.04*sin(z*10+y*4))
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
const counterLight=new T.PointLight(0xffdeb1,0,4,1.8)
world.add(counterLight)
const lamp=new T.PointLight(0xff9248,3.85,5.9,1.6)
world.add(lamp)
const wish=texture(512,300,()=>{})
function inscribe(message){
 const c=wish.image.getContext('2d')
 c.fillStyle='#eab06a';c.fillRect(0,0,512,300)
 c.strokeStyle='#813722';c.lineWidth=6;c.strokeRect(12,12,488,276)
 c.font='bold 54px serif';c.fillStyle='#361d15';c.textAlign='center'
 const glyphs=Array.from(message)
 c.fillText(glyphs.slice(0,6).join(''),256,glyphs.length>6?132:170,458)
 if(glyphs.length>6)c.fillText(glyphs.slice(6).join(''),256,209,458)
 wish.needsUpdate=true
}
inscribe('奉 納')
const plaque=new T.Mesh(flat,new T.MeshBasicMaterial({map:wish}))
plaque.position.set(6.25,1.38,-24.688);plaque.rotation.y=-pi/2;plaque.scale.set(.402,.236,1)
plaque.visible=false
try{plaque.visible=!!localStorage.yoiWish}catch{}
world.add(plaque)

// Each linked Blender mesh is drawn once for all of its placements.
async function loadTown(){
 $('progress').value=18
 const {scene}=await new GLTFLoader().loadAsync('sando.glb?v=9',e=>{$('progress').value=18+Math.min(70,e.loaded/(e.total||2560376)*70)})
 mikoshi=scene.getObjectByName('Mikoshi')
 world.add(mikoshi)
 for(const obj of [hemi,sun,valleyScene.sky]){obj.layers.enable(1);obj.layers.enable(2);obj.layers.enable(3)}
 mikoshi.traverse(o=>o.layers.enable(1))
 const groups=new Map()
 scene.updateMatrixWorld(true)
 scene.traverse(node=>{
  if(!node.isMesh)return
  const geo=node.geometry,src=node.material
  if(replaced(node.name)||node.name.startsWith("Kingyo_Minamo"))return
  if(!groups.has(geo)){
   const light=src.emissiveIntensity
   const m=new T.MeshLambertMaterial({color:src.color,map:src.map,side:src.side,
    emissive:src.emissive,emissiveMap:src.emissiveMap,emissiveIntensity:light})
   surface(geo,src,m,node.name)
   patina(m,src.name,node.name)
   if(m.map)m.map.anisotropy=4
   groups.set(geo,{m,matrices:[],street:Math.abs(node.matrixWorld.elements[14])<32||node.name.startsWith("Chochin"),pond:/^(Bamboo|HotaruIke|Andon)/.test(node.name),reflective:/^(Kawadoko|Machiya|Chochin|Taikobashi|Hashi|Crossing|Tsukimi|Yagura|Andon)/.test(node.name)})
  }
  groups.get(geo).matrices.push(node.matrixWorld)
 })
 for(const [geo,{m,matrices,reflective,pond,street}] of groups){
  const mesh=new T.InstancedMesh(geo,m,matrices.length)
  mesh.castShadow=!m.emissive.getHex();mesh.receiveShadow=true
  if(street)mesh.layers.enable(3)
  if(reflective)mesh.layers.enable(1)
  if(pond)mesh.layers.enable(2)
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  world.add(mesh)
 }
 $('progress').value=95
 frame(performance.now())
 $('progress').value=100
 $('start').textContent='お祭りに行く　→';$('start').disabled=$('challenge').disabled=$('arcades').disabled=$('tour').disabled=false;document.body.classList.add('ready')
}
prepare()
loadTown().catch(error=>{
 console.error(error);$('loading').hidden=true
 $('start').textContent='読み込みに失敗しました。再試行'
 $('start').onclick=()=>location.reload()
 $('start').disabled=false
})
