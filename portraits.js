import * as T from 'three'
const {PI,cos,sin,exp,abs}=Math
const bell=(a,b,w,h)=>exp(-(a*a/(w*w)+b*b/(h*h)))
// Closed horizontal sections with shared normals across the back seam.
function skin(rows,columns,point){
 const p=[],uv=[],index=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
  const u=i/columns,v=j/rows,n=p.length/3
  p.push(...point((u-.5)*PI*2,v));uv.push(u,v)
  if(i*j)index.push(n-columns-2,n-columns-1,n,n-columns-2,n,n-1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(index);geo.computeVertexNormals()
 return geo
}
// Head and roots share one scalp. The lower jaw tapers independently of the
// cranium, with the underside of the chin sitting forward of the neck.
function skull(a,y){
 const r=Math.sqrt(Math.max(0,1-((y-.009)/.155)**2))
 const jaw=T.MathUtils.smoothstep(-y,.018,.142)
 const x=.114*r*(1-.207*jaw)*sin(a)
 return [x,y,.129*r*cos(a)+.047*jaw+.02*jaw**9]
}
// Heights are local to the unscaled body. Keep a single pivot for the skull,
// ears, hair and ornaments, with the neck attached to the shoulders.
export const headHeight=1.558
export const adultHead=.735
export const childHead=.94
function neck(){
 const shade=[]
 const geo=skin(18,36,(a,t)=>{
  const y=1.345+.167*t
  const root=1-T.MathUtils.smoothstep(t,.05,.52)
  const radius=.041+.042*root+.009*t*t
  const occlusion=1-.42*T.MathUtils.smoothstep(t,.48,.94)-.17*root
  shade.push(occlusion,occlusion*.955,occlusion*.933)
  const tendon=.0021*bell(abs(a)-.71-.48*t,0,.18,1)
  return [(radius+tendon)*sin(a),y,(radius*.957+tendon)*cos(a)-.009+.011*t]
 })
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 return geo
}
// The sagittal curve changes direction at the brow, radix, nose, upper and
// lower lips, labiomental crease and chin. Blend into the cheeks by width.
const contour=[
 [-.146,.067],[-.136,.095],[-.12,.11],[-.108,.113],[-.091,.111],
 [-.077,.121],[-.069,.12],[-.063,.124],[-.052,.12],[-.046,.126],
 [-.039,.141],[-.034,.148],[-.028,.147],[-.009,.132],[.006,.125],[.024,.132],
 [.051,.125],[.077,.116]
]
function profile(y){
 const i=contour.findIndex(p=>y<=p[0])
 if(i<=0)return contour[0][1]
 const [a,x]=contour[i-1],[b,z]=contour[i]
 const t=(y-a)/(b-a)
 const l=contour[Math.max(i-2,0)],r=contour[Math.min(i+1,contour.length-1)]
 const m=(z-l[1])/(b-l[0]),n=(r[1]-x)/(r[0]-a)
 return x+(z-x)*t*t*(3-2*t)+(b-a)*t*(1-t)*(m*(1-t)-n*t)
}
const face=skin(96,88,(a,v)=>{
 const y=.31*v-.146
 let [x,,z]=skull(a,y)
 if(abs(a)<1.55&&y<.077){
  const l=abs(x)
  const nose=bell(0,y+.023,1,.035)
  const width=.048-.032*nose
  const front=1-T.MathUtils.smoothstep(y,.048,.077)
  const delta=profile(y)-skull(0,y)[2]
  z+=front*delta*bell(x,0,width,1)*(1-T.MathUtils.smoothstep(abs(a),.89,1.55))
  z+=.005*bell(l-.063,y+.029,.028,.031)
  z-=.009*bell(l-.046,y-.003,.029,.018)
  z+=.007*bell(l-.043,y+.002,.021,.01)+.004*bell(l-.044,y-.023,.038,.014)
  z+=.007*bell(l-.015,y+.041,.008,.006)
 }
 return [x,y,z]
})
// Keep the hairline and neck joint fixed while reshaping the lower face.
function sculptPortrait(){
 const g=face.clone(),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=abs(x)
  const jaw=T.MathUtils.smoothstep(-y,.026,.125)
  const front=T.MathUtils.smoothstep(z,.016,.094)
  const cheek=bell(l-.052,y+.029,.035,.026)
  const tip=bell(x,y+.034,.017,.013)
  const chin=bell(x,y+.115,.055,.027)
  const smile=bell(l-.029,y+.067,.014,.012)
  // Taper the sides below the cheekbones, leaving the lips and chin intact.
  const taper=.066*bell(0,y+.078,1,.044)*T.MathUtils.smoothstep(l,.034,.082)
   *T.MathUtils.smoothstep(-y,.019,.055)*T.MathUtils.smoothstep(z,-.051,.009)
  p.setXYZ(i,x*(1-.078*jaw*front-taper),
   y+.006*jaw*jaw+.003*smile*front,
   z+front*(.0015*cheek-.005*tip-.005*chin+.002*smile))
 }
 g.computeVertexNormals()
 return g
}
function complexion(c,w,h,style,hero=false){
 c.fillStyle='#fff3ea';c.fillRect(0,0,w,h)
 // Paint in angular coordinates, with zero at the centre of the face.
 c.translate(w*.5,h*.164/.31);c.scale(w/(2*PI),h/.31/1000)
 function tint(x,y,rx,ry,color){
  c.save();c.translate(x,y);c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 const ellipse=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);c.fill()}
 // Soft occlusion under the hairline and the jaw, pigment around the temples.
 tint(0,-81,1.74,59,'#59312a81')
 tint(0,133,1.48,31,'#6b322862')
 for(let i=0;i<950;i++){
  const x=1.15*sin(i*73.13),y=27+62*sin(i*3.781)
  ellipse(x,y,.002+(i%4)*.001,.49,i%2?'#a1473215':'#ffe8c52a')
 }
 tint(0,34,.164,16,'#e5746866')
 tint(0,87,.28,12,'#a85b463b')
 for(let side of [-1,1]){
  c.save();c.scale(side,1)
  tint(.57,26,.35,22,style?'#ef907b4d':'#f0787967')
  tint(.4,-8,.31,15,'#aa665055')
  tint(.124,40,.074,7,'#c46d5459')
  ellipse(.092,44,.032,1.6,'#985443')
  // Irises share a light direction even though the outlines are mirrored.
  if(hero){
   tint(.43,-6,.36,17,'#9d505568')
   tint(.49,13,.28,6,'#ffede08a')
   c.translate(.393,-1);c.scale(1.12,1.09);c.translate(-.378,0)
  }
  const lid=style?15:17
  c.beginPath();c.moveTo(.158,2)
  c.bezierCurveTo(.275,-lid*.81,.51,-lid*.72,.612,0)
  c.bezierCurveTo(.502,12,.295,12,.158,2)
  c.fillStyle='#fffaf1';c.fill();c.save();c.clip()
  ellipse(.378,0,.115,12,'#271724')
  ellipse(.378,1,.092,10,'#774335')
  ellipse(.378,3,.079,8,'#a06942')
  ellipse(.378,-1,.059,7,'#211421')
  ellipse(.378-side*.04,-3,.031,3.1,'#ffffff')
  ellipse(.378+side*.055,4,.012,1.1,'#ffe7c6')
  if(hero){
   ellipse(.378,-1,.077,8,'#251424')
   ellipse(.378-side*.044,-3,.034,3.25,'#ffffff')
   ellipse(.378+side*.047,4,.018,1.4,'#ffeac4')
  }
  c.restore()
  c.beginPath();c.moveTo(.158,2)
  c.bezierCurveTo(.26,-lid,.54,-lid*.94,.649,-3)
  c.lineTo(.602,-.4)
  c.bezierCurveTo(.5,-lid*.7,.282,-lid*.66,.158,2)
  c.fillStyle='#362026';c.fill()
  c.beginPath();c.moveTo(.202,-7);c.quadraticCurveTo(.387,-25,.608,-8)
  c.quadraticCurveTo(.375,-22,.202,-7);c.fillStyle='#97594e87';c.fill()
  if(hero){
   c.beginPath();c.moveTo(.35,-11);c.quadraticCurveTo(.52,-11,.68,-6)
   c.quadraticCurveTo(.62,0,.58,0);c.quadraticCurveTo(.51,-8,.35,-11)
   c.fillStyle='#291623';c.fill()
   for(let j=0;j<6;j++){
    const x=.47+.024*j,y=-9+j*1.5
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.05,y-1,x+.069,y-5)
    c.quadraticCurveTo(x+.045,y,x,y+2);c.fill()
   }
  }
  const brow=hero?-27:style?-30:-32
  c.beginPath();c.moveTo(.165,brow-1)
  c.bezierCurveTo(.31,brow-4,.54,brow-6,.706,brow+10)
  c.bezierCurveTo(.52,brow-1,.38,brow+1,.18,brow+(style?6:4))
  c.fillStyle=hero?'#48242ae0':style?'#523130ce':'#653c37c0';c.fill()
  c.restore()
 }
 if(hero){
  tint(0,68,.37,16,'#e9566866')
  c.beginPath();c.moveTo(-.318,63)
  c.bezierCurveTo(-.13,68,-.11,58,0,63)
  c.bezierCurveTo(.11,58,.13,68,.318,63)
  c.bezierCurveTo(.11,81,-.11,81,-.318,63)
  c.fillStyle='#cd5361';c.fill()
  c.beginPath();c.moveTo(-.318,63);c.quadraticCurveTo(0,71,.318,63)
  c.quadraticCurveTo(0,76,-.318,63);c.fillStyle='#79273e';c.fill()
  tint(-.036,72,.136,2.4,'#ffdfcece')
  return
 }
 tint(0,69,.31,13,'#db6f6c65')
 c.beginPath();c.moveTo(-.268,66);c.bezierCurveTo(-.14,67,-.09,61,0,64)
 c.bezierCurveTo(.09,61,.14,67,.268,66)
 c.quadraticCurveTo(0,85,-.268,66);c.fillStyle=style?'#ca8170':'#db726f';c.fill()
 c.beginPath();c.moveTo(-.268,66);c.quadraticCurveTo(0,70,.268,66)
 c.quadraticCurveTo(0,74,-.268,66);c.fillStyle='#883e40';c.fill()
 ellipse(0,72,.064,.87,'#ffbb9f')
}
// Roots follow the skull, lifting into volume only above the hairline.
// Leave the ear exposed, then narrow at the nape.
function haircut(style){
 const bob=style===2, short=style===1
 function line(a){
  const u=abs(a)
  const temple=T.MathUtils.smoothstep(u,.54,1.42)
  const back=T.MathUtils.smoothstep(u,1.65,2.56)
  return .077-.060*temple-.024*bell(u-.79,0,.38,1)-.119*back-.034*bell(u-1.22,0,.111,1)
    +.002*sin(7*a)+.001*sin(23*a)
 }
 function surface(a,v){
  const edge=line(a)
  const theta=Math.asin((edge-.009)/.155)
  const y=.009+.155*sin(theta+(PI/2-theta)*v)
  const [x,,z]=skull(a,y)
  const lift=T.MathUtils.smoothstep(v,0,.18)
  const depth=(short?.095:.123)*lift+.009*sin(17*a+2*v)*lift
  return [x*(.996+depth),y+.017*v,z*(.996+depth)-.012*lift*(1-cos(a))]
 }
 const base=skin(22,88,surface)
 const p=Array.from(base.attributes.position.array),uv=Array.from(base.attributes.uv.array),idx=Array.from(base.index.array)
 // Tapered convex ribbons. Angular paths start above the part and curve
 // across the forehead or behind the ears. Each lock has its own UV range.
 function lock(path,width,seed){
  const steps=14
  for(let j=0;j<=steps;j++){
   const t=j/steps,[a,y,depth]=path(t)
   const size=width*(.026+.974*Math.pow(sin(PI*t),.61))
   for(let k=-2;k<=2;k++){
    const u=k*.5,b=a+u*size
    const [x,,z]=skull(b,Math.max(y,bob?-.026:-.112))
    const volume=depth+(.006*(1-u*u)+.001*sin(12*t+seed))*sin(PI*t)
    const r=short?volume*(1-.72*bell(y-.069,0,.038,1)):volume
    const n=p.length/3
    p.push(x+sin(b)*r,y,z+cos(b)*r)
    uv.push(.5+.32*sin(seed*81)+u*width*.19,1-t)
    if(j&&k>-2)idx.push(n-6,n,n-5,n-6,n-1,n)
   }
  }
 }
 const part=short?-.24:bob?-.13:.34
 for(const sign of [-1,1]){
  for(let i=0;i<13;i++){
   const f=i/12,tip=sign*((bob?.055:.49)+(bob?1.3:.88)*f+.043*sin(i*7))
   const end=bob?.035+.006*sin(21*f+sign)-.06*f**5:(short?.023:.032)+.023*sin(f*PI)-.048*f*f+.009*sin(i*13+sign)
   lock(t=>{
    const a=part+(tip-part)*t**1.05+sign*.042*sin(PI*t)
    const y=.146+.005*f-(.146+.005*f-end)*t+.008*sin(PI*t)
    return [a,y,.004+.013*sin(PI*t)+.002*cos(i*3)+.002*t]
   },i%4?.139:.024,sign*i)
  }
  for(let i=0;i<9;i++){
   const a=1.06+.021*i
   lock(t=>[sign*(a+.11*sin(PI*t)+.029*sin(7*t+i)),.085-((short?.088:.126)+.024*cos(i*8))*t,
    .009+.008*sin(PI*t)+.004*t],i<3?.046:.009,sign*i)
  }
  if(!bob)for(let i=0;i<25;i++){
   const a=sign*(1.85+i*.052)
   lock(t=>{
    const b=a+sign*.094*sin(PI*t)
    return [b,.034+(line(a)-.046-.009*sin(i*43))*t,.008+.006*sin(PI*t)]
   },i%3?.015:.047,i)
  }
  if(bob)for(let i=0;i<23;i++){
   const b=1.27+i*.084
   lock(t=>[sign*(b+.07*sin(t*5+i)),.118-(.315+.012*sin(i*5))*t,
    .014+.016*sin(PI*t)-.013*t**7],.136,i)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
// One continuous twisted coil, gathered behind the crown.
function chignon(){
 const points=[]
 for(let j=0;j<=130;j++){
  const t=j/130,a=t*PI*5.6,r=.063-.046*t
  points.push(new T.Vector3(r*cos(a),.82*r*sin(a),-.051*t+.007*sin(3*a)))
 }
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),128,.031,16)
 const pos=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<pos.count;i++){
  const u=uv.getX(i),v=uv.getY(i),center=points[Math.round(u*130)]
  const amount=.035*sin(PI*(12*v+6*u))-.77*Math.pow(abs(u*2-1),16)
  const q=new T.Vector3().fromBufferAttribute(pos,i)
  q.addScaledVector(q.clone().sub(center),amount)
  pos.setXYZ(i,q.x,q.y,q.z);uv.setXY(i,v,u)
 }
 g.computeVertexNormals()
 return g
}
// The hachimaki follows the taper at the forehead and sits lower at the knot.
function hachimaki(){
 return skin(6,80,(a,v)=>{
  const y=.044+.035*v+.004*cos(a)+.003*sin(a)
  const [x,,z]=skull(a,y)
  const roll=.002*sin(PI*v)+.0009*cos(3*PI*v)
  return [x*1.15+roll*sin(a),y,z*1.144+roll*cos(a)-.012*(1-cos(a))+.005*bell(a,0,.88,1)]
 })
}
export function portraits(texture){
 const hairGeo=[0,1,2].map(haircut)
 const hairMap=texture(512,256,c=>{
  c.fillStyle='#b6a2a2';c.fillRect(0,0,512,256)
  for(let i=-20;i<540;i++){
   c.strokeStyle=i%3?'#180b1c68':'#ffe5c455';c.lineWidth=.45+sin(i*43)*.25
   c.beginPath();c.moveTo(i,0);c.bezierCurveTo(i+12,100,i-12,170,i+17,256);c.stroke()
  }
 })
 const hairMat=new T.MeshPhongMaterial({map:hairMap,side:T.DoubleSide,specular:0x21171b,shininess:27})
 // Approximate scattering by broadening the red diffuse lobe near the
 // terminator. Keep a narrow highlight on wet eyes and a broader one on skin.
 const light=T.ShaderChunk.lights_lambert_pars_fragment
  .replace('vec3 irradiance = dotNL * directLight.color;',`
    float mu=dot( geometryNormal, directLight.direction );
    vec3 wrap=vec3(.44,.21,.13);
    vec3 irradiance=mix(vec3(dotNL),max(vec3(0.),(mu+wrap)/(1.+wrap)),.58)*directLight.color;
    float h=saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
    float wet=(1.-smoothstep(.012,.03,abs(vMapUv.y-.471)))*
        (1.-smoothstep(.016,.044,abs(abs(vMapUv.x-.5)-.066)));
    reflectedLight.directDiffuse+=directLight.color*dotNL*(.012*pow(h,22.)+.115*wet*pow(h,92.));
  `)
 const faces=[0,1].map(i=>{
  const m=new T.MeshLambertMaterial({map:texture(1024,512,(c,w,h)=>complexion(c,w,h,i)),emissive:0x1b0c0a})
  // Per-person controls survive visible-instance compaction and reflections.
  m.onBeforeCompile=s=>{
   s.vertexShader='attribute vec4 expression; varying vec4 mood;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    mood=expression;
    float cheek=exp(-dot((position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026),
                         (position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026)));
    float lip=exp(-pow(abs(position.y+.069)/.018,2.)-pow(abs(position.x)/.037,2.));
    float front=smoothstep(.04,.088,position.z);
    transformed.y+=front*(mood.y*(.004*cheek+.002*lip*abs(position.x)/.030)-.002*lip*mood.w);
    transformed.z+=.004*front*cheek*mood.y;
   `)
   s.fragmentShader='varying vec4 mood;\n'+s.fragmentShader.replace('#include <lights_lambert_pars_fragment>',light).replace('#include <map_fragment>',`
    vec2 coord=vMapUv;
    float x=abs(coord.x-.5),eyeY=coord.y-.471;
    float eyeMask=smoothstep(.024,.043,x)*(1.-smoothstep(.085,.114,x));
    float opening=1.-smoothstep(.019,.044,abs(eyeY));
    float closeEye=min(.97,mood.x+.05*mood.y);
    coord.x-=.009*mood.z*opening*eyeMask;
    coord.y+=eyeY*closeEye*4.8*opening*eyeMask;
    coord.y-=.006*mood.y*eyeMask*(1.-smoothstep(.016,.055,abs(eyeY-.088)));
    float lipMask=(1.-smoothstep(.038,.057,x))*(1.-smoothstep(.014,.055,abs(coord.y-.251)));
    coord.y-=lipMask*(mood.y*.004*smoothstep(.0,.045,x)+mood.w*(coord.y-.251)*.31);
    vec4 skinTone=texture2D(map,coord);
    float mouth=lipMask*(1.-smoothstep(.002,.008,abs(coord.y-.249)))*(1.-smoothstep(.018,.035,x));
    skinTone.rgb=mix(skinTone.rgb,vec3(.084,.017,.016),mouth*mood.w);
    float crease=1.-smoothstep(.002,.007,abs(eyeY-.008*(x-.06)));
    skinTone.rgb=mix(skinTone.rgb,vec3(.063,.028,.019),eyeMask*crease*mood.x);
    diffuseColor*=skinTone;
    float whites=eyeMask*(1.-smoothstep(.014,.031,abs(eyeY)))*smoothstep(.55,.87,skinTone.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,skinTone.rgb,whites*.84);
   `)
  }
  return m
 })
 const solo=faces[0].clone()
 solo.map=texture(2048,1024,(c,w,h)=>complexion(c,w,h,0,true))
 const blink={value:0}
 solo.onBeforeCompile=s=>{
  s.uniforms.blink=blink
  s.fragmentShader='uniform float blink;\n'+s.fragmentShader.replace('#include <lights_lambert_pars_fragment>',light).replace('#include <map_fragment>',`
   vec2 uvFace=vMapUv;
   float dx=abs(uvFace.x-.5),dy=uvFace.y-.474;
   float eye=smoothstep(.018,.034,dx)*(1.-smoothstep(.096,.118,dx));
   float region=eye*(1.-smoothstep(.035,.075,abs(dy)));
   uvFace.y+=blink*region*clamp(dy*5.,-.049,.049);
   vec3 pigment=texture2D(map,uvFace).rgb;
   float sclera=region*(1.-smoothstep(.016,.03,abs(dy)))*smoothstep(.52,.88,pigment.g);
   pigment=mix(pigment,vec3(.049,.012,.015),blink*eye*(1.-smoothstep(.002,.009,abs(dy))));
   diffuseColor.rgb*=pigment*mix(vec3(1.,1.09,1.22),vec3(1.,1.9,2.55),sclera);
  `)
 }
 return {neck:neck(),face,portrait:sculptPortrait(),blink,faces,hairGeo,hairMat,solo,bun:chignon(),band:hachimaki()}
}

// Printed cotton, brocade and shibori. Each pattern wraps around the garment.
export function fabrics(texture){
 return [0,1,2,3,4].map(style=>{
  const map=texture(512,512,c=>{
   c.fillStyle='#f4eae3';c.fillRect(0,0,512,512)
   if(style===4){
    c.fillStyle="#716777";for(let i=0;i<512;i+=16){c.fillRect(i,0,3,512);c.fillRect(i+6,0,1,512)}
    return
   }
   c.strokeStyle=style===2?'#754120':'#483f64aa';c.lineWidth=1.6
   for(let j=-1;j<14;j++)for(let i=-1;i<10;i++){
    c.save();c.translate(i*64+(j%2)*32,42.667*j)
    if(style===0||style===2){
     for(let r=6;r<=31;r+=6){c.beginPath();c.arc(0,0,r,PI,PI*2);c.stroke()}
    }else if(style===1){
     c.rotate(i+j)
     for(let k=0;k<5;k++){
      c.rotate(PI*.4);c.beginPath();c.ellipse(0,9,5,9,0,0,7)
      c.fillStyle=(i+j)%2?'#755274':'#ffbf89';c.fill();c.stroke()
     }
    }else{
     for(let k=0;k<6;k++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(9,13);c.lineTo(0,28);c.lineTo(0,0);c.stroke()}
    }
    c.restore()
   }
   c.fillStyle='#522c3b25'
   for(let i=0;i<512;i+=3){c.fillRect(i,0,1,512);c.fillRect(0,i,512,1)}
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(1,style===2?.44:1)
  return new T.MeshPhongMaterial({map,specular:style===2?0x603a15:0x151013,shininess:14})
 })
}

// Draped lapel following the shoulder, chest and waist of the robe.
export function lapel(){
 const g=new T.PlaneGeometry(1,1,4,20)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const u=p.getX(i),t=.5-p.getY(i)
  const x=.073-.207*t+.048*u
  const y=1.39-.302*t-.023*u
  const z=.075+.079*sin(Math.min(1,t*3)*PI*.5)-.068*t*t+.004*cos(u*6)
  p.setXYZ(i,x,y,z)
 }
 g.computeVertexNormals()
 return g
}
