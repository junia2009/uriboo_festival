import * as T from 'three'
const {sin,cos,PI}=Math
// Drifting paper lanterns share draw calls. The departing lantern has its own inscription.
export function buildRiver(world,texture,rand,cube,flat){
 const clock={value:0},dusk={value:0}
 const water=new T.Mesh(new T.PlaneGeometry(280,16.45),new T.ShaderMaterial({
  uniforms:{clock,dusk},vertexShader:`varying vec3 p;
  void main(){vec4 wp=modelMatrix*vec4(position,1.);p=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`varying vec3 p;uniform float clock,dusk;
  void main(){
   vec2 v=p.xz;
   float wave=sin(v.y*33.+sin(v.x*5.+clock)+clock*2.)*.38+sin(v.y*18.+v.x*2.-clock)*.24+sin(v.x*21.+sin(v.y*12.-clock)*2.+clock)*.31+sin(v.y*7.+v.x*36.-clock)*.15;
   float b=sin(v.y*70.+v.x*5.-clock*2.);
   float shimmer=pow(max(0.,wave+.18*b),3.);
   float stripe=abs(mod(v.x+3.+wave*.46,6.)-3.);
   float lantern=abs(stripe-2.46);
   float edge=1.-smoothstep(0.,5.,8.-abs(v.y-36.));
   vec3 color=mix(vec3(.012,.026,.079),vec3(.17,.12,.27),.5+.46*wave);
   color*=1.-dusk*.61;
   color+=vec3(.88,.27,.07)*exp(-lantern*3.8)*(.16+shimmer*2.)*edge;
   color+=vec3(.35,.24,.28)*shimmer;
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`
 }))
 water.position.set(0,4.04,36);water.rotation.x=-PI/2;world.add(water)
 const falloff=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [u,col] of [[0,'#ffebaf'],[.28,'#ff762577'],[1,'#f5280000']])g.addColorStop(u,col)
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 const reflections=texture(128,256,c=>{
  for(let y=0;y<256;y++){
   const width=(1-Math.abs(128-y)/128)*(.18+rand()*.82)
   c.fillStyle='rgba(255,124,43,'+width*.91+')';c.fillRect(64+rand()*17-9-66*width,y,132*width,1)
  }
 })
 const boats=Array.from({length:62},(_,i)=>({x:rand()*120-60,z:36+(i%2?1:-1)*(3.35+rand()*(i%2?4.13:1.16)),speed:rand()*.27+.26}))
 const pieces=[],temp=new T.Object3D()
 function batch(geo,y,w,h,d,col,map,angle=0){
  const m=new T.MeshBasicMaterial({color:col,map:map||null,transparent:!!map,depthWrite:!map,blending:map?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide})
  const mesh=new T.InstancedMesh(geo,m,boats.length)
  mesh.frustumCulled=false;world.add(mesh);pieces.push({mesh,y,w,h,d,angle,map})
  if(y===.26)boats.forEach((_,i)=>mesh.setColorAt(i,new T.Color([0xffd492,0xff673b,0xffaf40][i%3])))
 }
 batch(cube,0,.57,.06,.57,0x371b28)
 batch(cube,.26,.344,.47,.344,0xffffff)
 batch(cube,.52,.405,.042,.405,0x7d2630)
 batch(flat,.25,2,2,1,0xffffff,falloff)
 batch(flat,-.062,.91,2.2,1,0xffffff,reflections,-PI/2)
 const vessel=new T.Group();world.add(vessel);vessel.visible=false
 function wood(x,y,z,w,h,d,col){
  const m=new T.Mesh(cube,new T.MeshBasicMaterial({color:col}));vessel.add(m);m.position.set(x,y,z);m.scale.set(w,h,d)
 }
 wood(0,0,0,.9,.063,.9,0x652425);wood(0,.04,0,.849,.029,.849,0xcb843f)
 wood(0,.854,0,.74,.052,.74,0x591920);wood(0,.82,0,.7,.02,.7,0xf7ad49)
 for(let k of [-1,1])for(let l of [-1,1])wood(k*.32,.43,l*.32,.026,.81,.026,0x762823)
 let ctx
 const print=texture(512,640,c=>ctx=c)
 const panel=new T.MeshBasicMaterial({map:print})
 for(let j=0;j<4;j++){
  const side=new T.Mesh(flat,panel);side.scale.set(.634,.761,1);side.rotation.y=j*PI/2
  side.position.set(.319*sin(j*PI/2),.436,.319*cos(j*PI/2));vessel.add(side)
 }
 const reflection=new T.Mesh(flat,new T.MeshBasicMaterial({map:reflections,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 reflection.scale.set(1.69,3.88,1);reflection.rotation.x=-PI/2;world.add(reflection);reflection.visible=false
 const aura=new T.Sprite(new T.SpriteMaterial({map:falloff,transparent:true,opacity:.51,depthWrite:false,blending:T.AdditiveBlending}))
 aura.position.set(0,.43,0);aura.scale.setScalar(3.8);vessel.add(aura)
 let elapsed=0
 return {
  launch(message){
   elapsed=0
   const c=ctx,fill=c.createRadialGradient(256,326,0,256,326,421)
   fill.addColorStop(0,'#fffcd6');fill.addColorStop(.62,'#ffdc85');fill.addColorStop(1,'#f48143')
   c.fillStyle=fill;c.fillRect(0,0,512,640)
   c.strokeStyle='#b24a29';c.lineWidth=4;c.strokeRect(20,22,472,596);c.strokeRect(29,31,454,578)
   c.fillStyle='#862728';c.textAlign='center';c.textBaseline='middle';c.font='bold 35px serif'
   c.fillText('✿　宵 祭 り　✿',256,87)
   const chars=Array.from(message)
   const lines=chars.length<=6?[chars]:[chars.slice(0,6),chars.slice(6)]
   c.font='bold 64px serif';c.fillStyle='#48232b'
   lines.forEach((a,i)=>a.forEach((ch,j)=>c.fillText(ch,lines.length===1?256:326-i*140,346+(j-(a.length-1)/2)*72,83)))
   print.needsUpdate=true;vessel.visible=reflection.visible=true
  },
  get finished(){return elapsed>43},
  watch(eye){
   const t=Math.min(1,elapsed/9),s=t*t*(3-2*t),p=vessel.position
   eye.position.set(p.x+2.35+s*3.7,5.25+s*1.8,p.z+.74+s*.17)
   eye.lookAt(p.x-s*5.16,4.79+.57*s,p.z)
  },
  tick(t,eye,dt,night){
   clock.value=t;dusk.value=night
   boats.forEach((g,i)=>{
    g.x-=dt*g.speed;if(g.x< -62)g.x=62
    const y=4.117+.012*sin(1.9*t+i)
    for(const {mesh,y:dy,w,h,d,map,angle} of pieces){
     temp.position.set(g.x,y+dy,g.z)
     temp.scale.set(w,h,d)
     if(map&&!angle)temp.quaternion.copy(eye.quaternion)
     else temp.rotation.set(angle,angle?0:.17*t+i,0)
     temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix)
    }
   })
   for(const p of pieces)p.mesh.instanceMatrix.needsUpdate=true
   if(vessel.visible){
    elapsed+=dt;vessel.position.set(-23-elapsed*.6,4.12+.019*sin(2*t),29.39+.16*sin(.74*elapsed))
    vessel.rotation.set(.027*sin(t*1.4),1.18+.138*sin(elapsed),.033*cos(t))
    reflection.position.set(vessel.position.x,4.063,vessel.position.z)
    if(elapsed>43)vessel.visible=reflection.visible=false
   }
  }
 }
}
