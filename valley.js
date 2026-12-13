import * as T from 'three'
const {PI,sin,cos,abs}=Math
export function valley({world,texture,gradient,rand,box,shape,ball,pole,cube,lit,glow,flat}){
 const canvas=texture(4096,1536,(c,w,h)=>{
  gradient(c,h,[[0,'#060c27'],[.28,'#102452'],[.385,'#434d98'],[.435,'#b46498'],[.47,'#ff9275'],[.49,'#ffc48a'],[.56,'#474276'],[1,'#15122e']])
  for(let i=0;i<4600;i++){
   let b=rand()*2.3;c.fillStyle='rgba(255,239,215,'+rand()*.88+')';c.fillRect(rand()*w,rand()*650,b,b)
  }
  for(let j=0;j<90;j++){
   let x=rand()*w,y=425+rand()*277,r=rand()*156+10
   for(let i=0;i<46;i++){
    let u=rand(),v=sin(u*PI)
    c.fillStyle=i<38?'#30285619':'#ff968323'
    c.beginPath();c.ellipse(x+r*u*2,y+(i<38?-rand()*r*.126*v:0),r*(.05+rand()*.4),rand()*r*.038*v+.6,-.035,0,7);c.fill()
   }
  }
  for(let n=0;n<4;n++){
   c.fillStyle=['#b86780','#814d77','#4e406d','#3d3761'][n]
   c.beginPath();c.moveTo(0,h)
   for(let i=0;i<=w;i++){
    let u=i*2*PI/w,y=726+n*20+sin(7*u+n)*17+sin(u*19+n*4)*9+sin(u*41+n*2)*7+sin(83*u)*4+rand()*4
    c.lineTo(i,y)
   }c.lineTo(w,h);c.fill()
  }
 })
 const sky=new T.Mesh(new T.SphereGeometry(204,72,48),new T.MeshBasicMaterial({map:canvas,side:T.BackSide,fog:false}));world.add(sky)
 const moon=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,fog:false,map:texture(256,256,c=>{
  let g=c.createRadialGradient(128,128,0,128,128,127)
  for(let [p,l] of [[0,'#fffce5'],[.213,'#ffefc1'],[.219,'#ffd89c99'],[.42,'#ffcc832b'],[1,'#ffdca900']])g.addColorStop(p,l)
  c.fillStyle=g;c.fillRect(0,0,256,256)
 })}))
 moon.scale.setScalar(58);world.add(moon)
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
 const leaves=new T.IcosahedronGeometry(1,0)
 const trees=new T.MeshLambertMaterial({flatShading:true})
 const ash=new T.DodecahedronGeometry(1,0)
 function pine(x,y,z,h){
  const yellow=rand()>.86
  const col=yellow?[0x963e32,0xbb5031,0xc46f37]:[0x10313e,0x174341,0x21584d]
  pole(0x331f28,x,y+h*.33,z,h*.027,h*.68)
  const close=abs(x)<14&&z>20
  for(let i=0;i<(close?9:5);i++){
   const a=2.399*i,len=i?(.08+rand()*.216)*h:0
   const u=x+len*sin(a),w=z+len*cos(a),v=y+h*.84-len*.71+rand()*.1*h
   const r=(.196+rand()*.12)*h
   shape(ash,trees,col[i%3],u,v,w,r,r*.66,r*.89,.2*sin(i),a,.14*cos(i))
   if(close){
    const dy=v-y-h*.32
    shape(cube,trees,0x492938,(x+u)/2,y+h*.32+dy*.5,(z+w)/2,.088,Math.hypot(len,dy),.091,Math.atan2(len,dy),a)
    for(let j=0;j<16;j++){
     const f=rand()*6.28
     shape(leaves,trees,col[(j+i)%3],u+cos(f)*r*.77,v+sin(f*4)*r*.34,w+sin(f)*r*.78,r*.44,r*.29,r*.37,0,f)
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
 for(let i=0;i<43;i++)pine(i*.65-14,10,60+rand()*6,6+rand()*11)
 for(let s of [-1,1]){
  for(let start of [22,38])for(let j=1;j<=11;j+=3)glow(s*3.21,(start===22?0:6)+j*.5+1.43,start+j+.35,3)
  for(let j=0;j<16;j+=3)for(let k of [-1,1])glow(s*(j+3.5),7.76,36+k*3.08,2)
 }
 const clock={value:0}
 const river=new T.Mesh(new T.PlaneGeometry(280,16),new T.ShaderMaterial({
  uniforms:{clock},vertexShader:`varying vec3 p;
  void main(){vec4 wp=modelMatrix*vec4(position,1.);p=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`varying vec3 p;uniform float clock;
  void main(){
   vec2 v=p.xz;
   float a=sin(v.y*33.+sin(v.x*5.+clock)+clock*2.)*.5+sin(v.y*18.+v.x*2.-clock)*.37;
   float b=sin(v.y*70.+v.x*5.-clock*2.);
   float shimmer=pow(max(0.,a+.18*b),3.);
   float d=abs(mod(v.x+.75+a*.32,3.)-1.5);
   vec3 color=mix(vec3(.026,.047,.128),vec3(.21,.16,.34),.5+.44*a);
   color+=vec3(1.,.35,.105)*exp(-d*3.)*(.26+shimmer*1.8);
   color+=vec3(.52,.36,.31)*shimmer;
   gl_FragColor=vec4(color,1.);
  }`
 }))
 river.position.set(0,4.04,36);river.rotation.x=-PI/2;world.add(river)
 const boats=[]
 for(let i=0;i<56;i++){
  const g=new T.Group()
  for(let [w,h,y,col] of [[.56,.06,0,0x3d1723],[.347,.475,.262,i%3?0xffb548:0xff6945],[.4,.04,.512,0x742338]]){
   let part=new T.Mesh(cube,new T.MeshBasicMaterial({color:col}));part.scale.set(w,h,w);part.position.y=y;g.add(part)
  }
  const s=new T.Sprite(new T.SpriteMaterial({map:textureGlow(),transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  s.scale.set(2.5,2.5,1);s.position.y=.27;g.add(s)
  g.position.set(rand()*122-61,4.09,rand()*13+29);world.add(g);boats.push(g)
 }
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
 return {sky,launch(){
  const g=boats[0];g.position.set(-23,4.1,29.96)
 },tick(t,eye,dt){
  clock.value=t;sky.position.copy(eye.position);moon.position.copy(eye.position).add(new T.Vector3(-26,21,-126))
  bugs.position.set(sin(t*.36),.43*cos(t*.72),sin(.59*t))
  boats.forEach((g,i)=>{
   g.position.x-=dt*(i===0?1.18:.44);if(g.position.x< -64)g.position.x=64
   g.rotation.y=t*.15+i;g.position.y=4.12+.046*sin(2*t+i);g.rotation.z=.06*sin(1.6*t+i)
  })
 }}
}
