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
const face=skin(42,56,(a,v)=>{
 const y=.31*v-.146,h=abs(a)
 const jaw=.81+.19*T.MathUtils.smoothstep(y,-.128,-.02)
 const radius=Math.sqrt(Math.max(0,1-((y-.009)/.155)**2))
 const x=.116*radius*jaw*sin(a),l=abs(x)
 let z=.127*radius*cos(a)+.037*T.MathUtils.smoothstep(-y,.034,.14)
 if(h<1.54){
  // Cheekbones, orbital hollows, brow, nasal bridge, philtrum and lips.
  z+=.012*bell(l-.061,y+.036,.032,.031)-.005*bell(l-.047,y-.001,.027,.015)
  z+=.005*bell(l-.046,y-.023,.031,.014)+.016*bell(x,y+.013,.013,.037)
  z+=.016*bell(x,y+.034,.016,.013)+.006*bell(l-.013,y+.04,.009,.006)
  z+=.008*bell(x,y+.068,.027,.016)-.003*bell(x,y+.052,.004,.008)
  z+=.008*bell(x,y+.11,.039,.023)
 }
 return [x,y,z]
})
function complexion(c,w,h,style){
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
 tint(0,133,1.48,42,'#6b322862')
 for(let i=0;i<950;i++){
  const x=1.15*sin(i*73.13),y=27+62*sin(i*3.781)
  ellipse(x,y,.002+(i%4)*.001,.49,i%2?'#a1473215':'#ffe8c52a')
 }
 tint(0,34,.164,16,'#e5746866')
 tint(0,87,.28,12,'#a85b463b')
 for(let side of [-1,1]){
  c.save();c.scale(side,1)
  tint(.65,38,.36,26,style?'#ed816c64':'#e4505468')
  tint(.425,-3,.29,24,'#8a423e94')
  tint(.17,29,.048,17,'#b770494e')
  ellipse(.084,42,.038,2.1,'#884537')
  c.beginPath();c.moveTo(.196,2);c.quadraticCurveTo(.4,-14,.65,-4);c.quadraticCurveTo(.48,15,.196,2)
  c.fillStyle='#fff8e5';c.fill();c.save();c.clip()
  ellipse(.411,0,.105,12,'#211824');ellipse(.411,2,.077,9,'#7a4837')
  ellipse(.411,-1,.058,8,'#171225');ellipse(.38,-3,.022,2.5,'#fff8ea')
  c.restore()
  c.beginPath();c.moveTo(.19,2);c.quadraticCurveTo(.41,-19,.7,-5);c.lineTo(.61,-2)
  c.quadraticCurveTo(.41,-11,.19,2);c.fillStyle='#321e25';c.fill()
  const brow=style?-26:-31
  c.beginPath();c.moveTo(.17,-26);c.quadraticCurveTo(.48,brow-7,.756,brow+5)
  c.quadraticCurveTo(.5,brow+1,.21,-21);c.fillStyle=style?'#412525':'#593535';c.fill()
  c.restore()
 }
 c.beginPath();c.moveTo(-.306,65);c.bezierCurveTo(-.12,70,-.06,60,0,65);c.bezierCurveTo(.08,60,.14,70,.306,65)
 c.quadraticCurveTo(0,84,-.306,65);c.fillStyle=style?'#b46151':'#c94e53';c.fill()
 c.beginPath();c.moveTo(-.306,65);c.quadraticCurveTo(0,69,.306,65);c.lineWidth=.017;c.strokeStyle='#632c2c';c.stroke()
}
// Crown, overlapping tapered locks and fine temple strands share one draw.
function haircut(style){
 function surface(a,v,extra=0){
  const side=T.MathUtils.smoothstep(abs(a),.64,1.5)
  const fringe=.056+.022*sin(3*a+style*2)+.004*cos(13*a)
  const edge=fringe*(1-side)+side*(style===2?-.188+.014*cos(a*17):-.082+.007*cos(5*a))
  const theta=v*PI*.5,y=edge+(.182-edge)*sin(theta)
  const b=a+v*(1-v)*(.52*sin(a+style)+.12*cos(a*3))
  let r=Math.sqrt(Math.max(0,1-((Math.max(-.035,y)-.028)/.154)**2))
  if(y<-.04)r*=1+(y+.04)*(style===2?.68:3.2)
  r*=1+.014*sin(18*b)+.009*sin(38*b)+extra
  return [.138*r*sin(b),y,.162*r*cos(b)-.013]
 }
 const base=skin(20,80,surface)
 const p=Array.from(base.attributes.position.array),uv=Array.from(base.attributes.uv.array),idx=Array.from(base.index.array)
 for(let i=0;i<60;i++){
  const strand=i>=40
  const a=strand?(i%2?1:-1)*(1.23+.14*sin(i*4.8)):PI*(i/20-1)
  const width=strand?.009:.103+.038*cos(14*i)
  const length=strand?.14+.075*sin(i*11):abs(a)>1.58?.008+.006*sin(i*13):.028+.018*sin(i*13)
  for(let j=0;j<=10;j++)for(let k=-1;k<=1;k++){
   const t=j/10,v=t*.81-length*(1-t)
   const u=a+k*width*Math.min(1,.026+4*t)+.065*sin(t*5+i)*(1-t)
   const [x,y,z]=surface(u,v,(.040-.024*abs(k))*(1-t))
   const n=p.length/3
   p.push(x,y,z)
   uv.push(.5+u/(2*PI),t)
   if(j&&k>-1)idx.push(n-4,n-3,n,n-4,n,n-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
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
 const hairMat=new T.MeshPhongMaterial({map:hairMap,side:T.DoubleSide,specular:0x402831,shininess:21})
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
    transformed.y+=front*(mood.y*(.007*cheek+.005*lip*abs(position.x)/.030)-.002*lip*mood.w);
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
    coord.y-=lipMask*(mood.y*.008*smoothstep(.0,.045,x)+mood.w*(coord.y-.251)*.31);
    vec4 skinTone=texture2D(map,coord);
    float mouth=lipMask*(1.-smoothstep(.002,.008,abs(coord.y-.249)))*(1.-smoothstep(.018,.035,x));
    skinTone.rgb=mix(skinTone.rgb,vec3(.084,.017,.016),mouth*mood.w);
    float crease=1.-smoothstep(.002,.007,abs(eyeY-.008*(x-.06)));
    skinTone.rgb=mix(skinTone.rgb,vec3(.063,.028,.019),eyeMask*crease*mood.x);
    diffuseColor*=skinTone;
   `)
  }
  return m
 })
 const solo=faces[0].clone()
 solo.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_lambert_pars_fragment>',light)}
 return {face,faces,hairGeo,hairMat,solo}
}

// Printed cotton, brocade and shibori. Each pattern wraps around the garment.
export function fabrics(texture){
 return [0,1,2,3].map(style=>{
  const map=texture(512,512,c=>{
   c.fillStyle='#f4eae3';c.fillRect(0,0,512,512)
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
