import {koi} from './koi'
import {riverSurface} from './water'
import * as T from 'three'
const {sin,cos,PI}=Math
// Drifting paper lanterns share draw calls. The departing lantern has its own inscription.
export function buildRiver(world,texture,rand,cube,flat){
 const clock={value:0},dusk={value:0}
 const school=koi(world)
 const reflect=riverSurface(world,texture,clock,dusk)
 const falloff=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [u,col] of [[0,'#ffebaf'],[.28,'#ff762577'],[1,'#f5280000']])g.addColorStop(u,col)
  c.fillStyle=g;c.fillRect(0,0,128,128)
  // Extinguish the billboard above the waterline. The water shader handles light below.
  const cutoff=c.createLinearGradient(0,63,0,77)
  cutoff.addColorStop(0,'#ffffff');cutoff.addColorStop(1,'#ffffff00')
  c.globalCompositeOperation='destination-in';c.fillStyle=cutoff;c.fillRect(0,0,128,128)
 })
 // Boats in the same current keep their spacing, even across the wrap.
 const boats=Array.from({length:62},(_,i)=>{
  const x=(Math.floor(i/2)+.14+.72*rand())*4-62
  const z=36+(i%2?1:-1)*(3.35+rand()*(i%2?4.13:1.16))
  return {x,z,speed:i%2?.39:.34,size:.46+.09*rand()}
 })
 const pieces=[],temp=new T.Object3D(),tilt=new T.Quaternion(),offset=new T.Vector3()
 function batch(geo,y,w,h,d,col,halo=false){
  const m=new T.MeshBasicMaterial({color:col,side:T.DoubleSide})
  if(halo)Object.assign(m,{map:falloff,transparent:true,depthWrite:false,opacity:.27,blending:T.AdditiveBlending})
  const mesh=new T.InstancedMesh(geo,m,boats.length)
  if(!halo)mesh.layers.enable(1)
  mesh.frustumCulled=false;world.add(mesh);pieces.push({mesh,y,w,h,d,halo})
  return mesh
 }
 batch(cube,0,.57,.06,.57,0x623222)
 const windows=batch(cube,.26,.344,.47,.344,0xffffff)
 const colors=[0xffe3a8,0xff9061,0xffc86e].map(c=>new T.Color(c))
 windows.material.map=texture(128,128,c=>{
  const g=c.createRadialGradient(64,72,8,64,72,85)
  g.addColorStop(0,'#ffffff');g.addColorStop(.65,'#fff0cf');g.addColorStop(1,'#bf8056')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  c.lineWidth=8;c.strokeStyle='#733021';c.strokeRect(0,0,128,128)
  c.lineWidth=2;c.strokeStyle='#c47737';c.strokeRect(10,10,108,108)
  c.fillStyle='#b54a2c'
  for(let j=0;j<5;j++){
   c.save();c.translate(64,64);c.rotate(j*2*PI/5)
   c.beginPath();c.ellipse(0,-18,8,13,0,0,2*PI);c.fill();c.restore()
  }
 })
 batch(cube,.508,.405,.028,.405,0x7d3822)
 batch(flat,.24,1.7,1.7,1,0xffffff,true)
 const glow=new T.Color()
 const vessel=new T.Group();world.add(vessel);vessel.visible=false
 vessel.scale.setScalar(.36) // 32.4 cm cedar float, body 23 cm wide
 function wood(x,y,z,w,h,d,col){
  const m=new T.Mesh(cube,new T.MeshBasicMaterial({color:col}));vessel.add(m);m.position.set(x,y,z);m.scale.set(w,h,d)
 }
 wood(0,0,0,.9,.063,.9,0x652425);wood(0,.04,0,.849,.029,.849,0xcb843f)
 // Recess the translucent top, with a slim lacquered rim and a gilded inner edge.
 for(const k of [-1,1]){
  wood(0,.83,k*.334,.723,.043,.047,0x652425)
  wood(k*.334,.83,0,.047,.043,.623,0x652425)
  wood(0,.851,k*.316,.65,.009,.012,0xe1a04b)
  wood(k*.316,.851,0,.012,.009,.622,0xe1a04b)
 }
 const lid=new T.Mesh(flat,new T.MeshBasicMaterial({map:texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,4,64,64,74)
  g.addColorStop(0,'#ffedaf');g.addColorStop(.68,'#ffb44f');g.addColorStop(1,'#b95226')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  c.fillStyle='#88391288';c.fillRect(0,61,128,6);c.fillRect(61,0,6,128)
 })}))
 lid.position.y=.812;lid.scale.set(.63,.63,1);lid.rotation.x=-PI/2;vessel.add(lid)
 for(let k of [-1,1])for(let l of [-1,1])wood(k*.32,.43,l*.32,.026,.81,.026,0x762823)
 let ctx
 const print=texture(512,640,c=>ctx=c)
 const panel=new T.MeshBasicMaterial({map:print})
 for(let j=0;j<4;j++){
  const side=new T.Mesh(flat,panel);side.scale.set(.634,.761,1);side.rotation.y=j*PI/2
  side.position.set(.319*sin(j*PI/2),.436,.319*cos(j*PI/2));vessel.add(side)
 }
 vessel.traverse(m=>m.layers.enable(1))
 const aura=new T.Sprite(new T.SpriteMaterial({map:falloff,transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending}))
 aura.position.set(0,.43,0);aura.scale.setScalar(2.8);vessel.add(aura)
 let elapsed=0
 return {
  reflect(renderer,eye){reflect(renderer,eye,vessel)},
  launch(message){
   elapsed=0
   const c=ctx,fill=c.createRadialGradient(256,326,0,256,326,421)
   fill.addColorStop(0,'#fffcd6');fill.addColorStop(.62,'#ffdc85');fill.addColorStop(1,'#f48143')
   c.fillStyle=fill;c.fillRect(0,0,512,640)
   // Short translucent fibres in the handmade paper. Keep town RNG independent.
   for(let i=0;i<4400;i++){
    const x=(i*157.315)%512,y=(i*43.827)%640
    c.strokeStyle=i%3?'#85411d19':'#ffffff48'
    c.beginPath();c.moveTo(x,y);c.lineTo(x+5*cos(i),y+8*sin(i*7));c.stroke()
   }
   c.strokeStyle='#b24a29';c.lineWidth=4;c.strokeRect(20,22,472,596);c.strokeRect(29,31,454,578)
   c.fillStyle='#862728';c.textAlign='center';c.textBaseline='middle';c.font='bold 35px serif'
   c.fillText('✿　うりぼう夏まつり　✿',256,87)
   const chars=Array.from(message)
   const split=Math.ceil(chars.length/2)
   const lines=chars.length<=6?[chars]:[chars.slice(0,split),chars.slice(split)]
   c.font='bold 73px serif';c.fillStyle='#2b1017'
   lines.forEach((a,i)=>a.forEach((ch,j)=>c.fillText(ch,lines.length===1?256:334-i*156,353+(j-(a.length-1)/2)*79,83)))
   print.needsUpdate=true;vessel.visible=true
  },
  get finished(){return elapsed>43},
  watch(eye){
   const s=T.MathUtils.smoothstep(elapsed,1.25,11),p=vessel.position
   eye.position.set(p.x+1.46+s*2.47,4.67+s*1.10,p.z+.39+s*.37)
   eye.lookAt(p.x-s*2.6,4.23+.68*s,p.z)
  },
  tick(t,eye,dt,night){
   clock.value=t;dusk.value=night;school(t)
   boats.forEach((g,i)=>{
    g.x-=dt*g.speed;if(g.x< -62)g.x+=124
    // Follow the narrowed channel without clipping the bridge posts.
    const z=g.z+Math.max(0,32.06-g.z)*(1-T.MathUtils.smoothstep(Math.abs(g.x),9.5,15))
    const y=4.04+.013*g.size+.005*sin(1.9*t+i)
    temp.rotation.set(.027*sin(t+i),i+.28*sin(t*.36+i),.024*cos(t+i))
    tilt.copy(temp.quaternion)
    windows.setColorAt(i,glow.copy(colors[i%3]).multiplyScalar(.94+.048*sin(7*t+i)+.03*sin(11*t+3*i)))
    for(const {mesh,y:dy,w,h,d,halo} of pieces){
     offset.set(0,dy*g.size,0).applyQuaternion(tilt)
     temp.position.set(g.x,y,z).add(offset)
     temp.scale.set(w,h,d).multiplyScalar(g.size)
     if(halo)temp.quaternion.copy(eye.quaternion)
     else temp.quaternion.copy(tilt)
     temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix)
    }
   })
   windows.instanceColor.needsUpdate=true
   for(const p of pieces)p.mesh.instanceMatrix.needsUpdate=true
   if(vessel.visible){
    elapsed+=dt;vessel.position.set(-23-elapsed*.6,4.044+.004*sin(2*t),29.39+.12*sin(.45*elapsed))
    vessel.rotation.set(.027*sin(t*1.4),1.19+.104*sin(.72*elapsed),.033*cos(t))
    const flame=.96+.032*sin(8*t)+.025*sin(13.7*t)
    panel.color.setRGB(flame,flame*.98,flame*.94)
    aura.material.opacity=.15*flame
    if(elapsed>43)vessel.visible=false
   }
  }
 }
}
