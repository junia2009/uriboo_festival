import {horizon,foliage,dusk,clock} from './atmosphere'
import {buildRiver} from './river'
import * as T from 'three'
const {PI,sin,cos,abs}=Math
export function valley({world,texture,gradient,rand,box,shape,ball,pole,cube,lit,glow,flat}){
 const sky=horizon(world)
 const walls=[]
 for(let i=0;i<4;i++){
  const tex=texture(384,256,(c,w,h)=>{
   c.fillStyle=['#512c37','#462438','#332036','#312139'][i];c.fillRect(0,0,w,h)
   for(let x=0;x<w;x+=16){c.fillStyle='#1c1829';c.fillRect(x,0,3,h)}
   for(let y of [23,146])for(let j=0;j<6;j++){
    const x=j*61+11;c.fillStyle='#160e1f';c.fillRect(x,y,61,91)
    gradientWindow(c,x,y)
   }
   function gradientWindow(c,x,y){
    let g=c.createLinearGradient(x,y,x,y+88)
    if(rand()<.33){g.addColorStop(0,'#312135');g.addColorStop(1,'#654047')}
    else{g.addColorStop(0,'#de6434');g.addColorStop(.68,'#ffc467');g.addColorStop(1,'#a64821')}
    c.fillStyle=g;c.fillRect(x+3,y+6,55,74)
    c.fillStyle='#331c2a';for(let j=1;j<4;j++)c.fillRect(x+j*14,y,2,84)
    for(let j of [20,53])c.fillRect(x,y+j,60,3)
   }
  });walls.push(new T.MeshBasicMaterial({map:tex}))
 }
 const roofs=new T.MeshLambertMaterial({map:texture(128,128,c=>{
  c.fillStyle='#aaa4b5';c.fillRect(0,0,128,128)
  for(let i=0;i<16;i++){c.fillStyle='#594968';c.fillRect(i*8,0,3,128);c.fillStyle='#d0c8df';c.fillRect(i*8+3,0,1,128)}
 })})
 function cottage(x,z,y,w,d,h){
  shape(cube,walls[Math.floor(rand()*4)],0xffffff,x,y+h/2,z,w,h,d)
  for(let k of [-1,1]){
   shape(cube,roofs,0x473c56,x,y+h+.42,z+k*d*.258,w+1,.23,d*.63,k*.38)
   box(0x281e34,x,y+h*.5,z+k*d*.49,w+.38,.16,.74,k*.19)
  }
  box(0x27233c,x,y+h+.58+d*.094,z,w+1.14,.23,.29)
 }
 for(let x=-112;x<=112;x+=7)for(let z=-103;z<112;z+=7){
  if(abs(x)<12&&z> -41&&z<66||z>25&&z<47||abs(x)<25&&z>13&&z<24||abs(x)<11&&z>49)continue
  const base=z>47?6+rand()*4:0
  cottage(x+rand()*.66,z+rand(),base,4.4+rand()*1.7,4+rand()*1.54,3+rand()*5)
 }
 for(let s of [-1,1])for(let i=-4;i<=4;i++)for(let k of [-1,1]){
  shape(cube,roofs,0x3e344c,s*8.14+k*1.4,6.31,i*6,3.13,.21,6.01,0,0,-k*.35)
 }
 box(0x141a2e,0,-.26,0,310,.42,310)
 box(0x191c2d,0,2.86,78,300,6.15,69)
 // Conifers on the upper bank, sculpted pines framing the paths.
 const [leaves,leafMat]=foliage()
 const trees=new T.MeshLambertMaterial()
 const ash=new T.IcosahedronGeometry(1,1)
 function pine(x,y,z,h){
  const yellow=rand()>.86
  const col=yellow?[0x963e32,0xbb5031,0xc46f37]:[0x10313e,0x174341,0x21584d]
  pole(0x331f28,x,y+h*.33,z,h*.027,h*.68)
  const close=abs(x)<14&&z>20
  for(let i=0;i<(close?9:5);i++){
   const a=2.399*i,len=i?(.08+rand()*.216)*h:0
   const u=x+len*sin(a),w=z+len*cos(a),v=y+h*.84-len*.71+rand()*.1*h
   const r=(.196+rand()*.12)*h
   shape(ash,trees,col[i%3],u,v,w,r*.76,r*.48,r*.68,.2*sin(i),a,.14*cos(i))
   if(close){
    const dy=v-y-h*.32
    shape(cube,trees,0x492938,(x+u)/2,y+h*.32+dy*.5,(z+w)/2,.088,Math.hypot(len,dy),.091,Math.atan2(len,dy),a)
    for(let j=0;j<6;j++){
     const f=rand()*6.28
     shape(leaves,leafMat,col[(j+i)%3],u+cos(f)*r*.77,v+sin(f*4)*r*.34,w+sin(f)*r*.78,r*.65,r*.56,r*.63,0,f)
    }
   }
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<92;j++){
   let z=rand()*98-55,x=s*(10+rand()*64)
   if(z>25||z>10&&s>0&&x<21)continue
   pine(x,0,z,3+rand()*6)
  }
  for(let i=0;i<31;i++)pine(s*(4+rand()*6),0,-36+rand()*8,2+rand()*6)
  for(let z=22;z<60;z+=1.41){
   if(z>28&&z<49)continue
   let y=Math.min(12,(z-22)*.5)
   if(z>38)y=Math.min(12,6+(z-38)*.5)
   pine(s*(z>49?10+rand()*6:6+rand()*4),y-.59,z,2+rand()*3)
  }
 }
 for(let i=0;i<43;i++)pine(i*.65-14,10,84+rand()*6,6+rand()*11)
 for(let s of [-1,1]){
  for(let start of [22,38])for(let j=1;j<=11;j+=3)glow(s*3.21,(start===22?0:6)+j*.5+1.43,start+j+.35,3)
  for(let j=0;j<16;j+=3)for(let k of [-1,1])glow(s*(j+3.5),7.76,36+k*3.08,2)
 }
 const river=buildRiver(world,texture,rand,cube,flat)
 function textureGlow(){
  return textureGlow.value??=texture(64,64,c=>{
   let g=c.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#ffc653cf');g.addColorStop(.4,'#ff67303b');g.addColorStop(1,'#ff561000')
   c.fillStyle=g;c.fillRect(0,0,64,64)
  })
 }
 const motes=new T.BufferGeometry(),xyz=[]
 for(let j=0;j<1200;j++){
  let z=rand()*93-35
  xyz.push(rand()*44-22,rand()*10+Math.max(0,Math.min(12,(z-22)*.43)),z)
 }
 motes.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 const firefly=textureGlow();const bugs=new T.Points(motes,new T.PointsMaterial({map:firefly,size:.139,color:0xffd486,transparent:true,opacity:.83,depthWrite:false,blending:T.AdditiveBlending}))
 world.add(bugs)
 return {sky,river,tick(t,eye,dt,night){
  dusk.value=night;sky.position.copy(eye.position)
  clock.value=t
  bugs.position.set(sin(t*.36),.43*cos(t*.72),sin(.59*t))
  bugs.material.opacity=.62+night*.37
  river.tick(t,eye,dt,night)
 }}
}
