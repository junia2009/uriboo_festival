import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {field,clock} from './atmosphere'
const {sin,cos,PI}=Math
const menu={
 0:['金魚すくい','出目金','琉金'],1:['かき氷','いちご','宇治金時'],2:['太鼓遊び','お囃子','早打ち'],
 3:['りんご飴','紅玉','姫りんご'],4:['たこ焼き','舟盛り','ねぎだこ'],5:['綿あめ','いちご','空色'],
 6:['焼きもろこし','焦がし醤油','バター'],7:['ラムネ','冷えてます','瓶ラムネ'],
 12:['輪投げ','三本勝負','特賞'],13:['ヨーヨー釣り','水風船','お好きな色'],
 14:['スマートボール','大当り','景品'],15:['花火合わせ','菊花','柳'],16:['射的','特等','大当り']
}
// Replace the coarse display meshes while retaining the authored timber frames.
export const replaced=name=>/^(Ringo|Tako|Kibi|Cloud|YoYo|Soda|Kakigori|Taiko|Wata|Cooler|Hanabi)(_|$)/.test(name)
const phong=(specular,shininess,opts={})=>new T.MeshPhongMaterial({specular,shininess,...opts})
function lacquer(power){
 const m=phong(0x543326,56)
 m.customProgramCacheKey=()=>String(power)
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float line=exp(-135.*pow(abs(r.y-.74),2.))*(.32+.68*smoothstep(.2,.8,abs(r.x)));
   float pin=pow(max(0.,dot(r,normalize(vec3(-.21,.62,.78)))),90.);
   float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(1.,.82,.61)*(line*.69+pin+.23*fres)*${power.toFixed(2)};
   #include <opaque_fragment>
  `)
 }
 return m
}
function lathe(profile,n=32){
 const g=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),n)
 g.computeVertexNormals()
 return g
}
function sweep(points,r){
 return new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),points.length*3,r,6,false)
}
function organic(amplitude){
 const g=new T.SphereGeometry(1,32,22),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const r=1+amplitude*(sin(x*12+y*7)*cos(z*19)+sin(y*18+x*21)*.48+cos(z*39+y*29)*.24)
  p.setXYZ(i,r*x,r*y,r*z)
 }
 g.computeVertexNormals();return g
}
export function market(world,stalls,texture,shadow){
 let seed=44
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const matte=phong(0x130f0c,13),gloss=lacquer(.85),sauce=lacquer(.36),metal=lacquer(.65)
 const grain=phong(0x321e0c,27,{bumpMap:field,bumpScale:.0016})
 const ice=phong(0x786975,36,{bumpMap:field,bumpScale:.003})
 const cube=new T.BoxGeometry(),rounded=new RoundedBoxGeometry(1,1,1,2,.12),flat=new T.PlaneGeometry()
 const ball=new T.SphereGeometry(1,18,12),small=new T.SphereGeometry(1,9,6),stick=new T.CylinderGeometry(1,1,1,26)
 const rim=new T.TorusGeometry(1,.035,6,36),fruit=organic(.008),fritter=organic(.038),frost=organic(.064)
 const apron=texture(512,256,c=>{
  c.fillStyle='#1c3048';c.fillRect(0,0,512,256)
  c.strokeStyle='#f5e5ad';c.lineWidth=4
  for(const y of [12,24,232,244]){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke()}
  c.beginPath();c.arc(256,128,81,0,PI*2);c.stroke()
  c.fillStyle='#fff0ba';c.font='bold 116px serif';c.textAlign='center';c.fillText('祭',256,168)
  for(const x of [58,121,391,454])for(let j=0;j<5;j++){
   c.save();c.translate(x,128);c.rotate(j*PI*.4);c.beginPath();c.ellipse(0,13,6,13,0,0,7);c.fill();c.restore()
  }
 })
 const dye=phong(0x181421,9,{map:apron})
 const labels={}
 function tag(word){
  if(labels[word])return labels[word]
  const map=texture(144,544,c=>{
   c.fillStyle='#ffebb9';c.fillRect(0,0,144,544)
   for(let i=0;i<3200;i++){c.fillStyle='#693e201a';c.fillRect(random()*144,random()*544,2,1)}
   c.strokeStyle='#a2321c';c.lineWidth=3;c.strokeRect(7,7,130,530)
   c.textAlign='center';c.font='bold '+Math.min(95,410/word.length)+'px serif';c.fillStyle='#39211d'
   Array.from(word).forEach((ch,j)=>c.fillText(ch,72,266+(j-(word.length-1)/2)*Math.min(101,421/word.length)))
   c.fillStyle='#ad3227';c.fillRect(48,463,48,48);c.fillStyle='#fff0bc';c.font='bold 37px serif';c.fillText('祭',72,501)
  })
  return labels[word]=new T.MeshLambertMaterial({map,emissiveMap:map,emissive:0x906a42})
 }
 const decals=new Map()
 function label(word){
  if(!decals.has(word)){
   const map=texture(384,128,c=>{
    c.fillStyle='#fff2cc';c.fillRect(0,0,384,128)
    c.textAlign='center';c.fillStyle=c.strokeStyle=word==='ラムネ'?'#184686':'#972d27'
    c.lineWidth=5;c.strokeRect(6,6,372,116)
    c.font='bold 81px serif';c.fillText(word,192,94,314)
   })
   decals.set(word,phong(0x151310,12,{map}))
  }
  return decals.get(word)
 }
 const bottleSlip=new T.CylinderGeometry(.096,.096,.112,32,1,true,-PI/2-1.26,2.52)
 const shops=[],temp=new T.Object3D(),cup=lathe([[0,0],[.079,0],[.084,.022],[.126,.105],[.151,.159],[.151,.167],[.142,.169],[.134,.157],[.109,.11]])
 const syrup=lathe([[0,0],[.078,0],[.09,.016],[.09,.292],[.087,.34],[.046,.404],[.04,.48],[0,.48]])
 for(const {s,z,id} of stalls){
  const root=new T.Group(),groups=new Map()
  world.add(root);root.position.set(0,0,z);root.rotation.y=s<0?PI:0
  shops.push({root,z,s})
  function add(g,m,color,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0){
   const key=g.id+'_'+m.id
   if(!groups.has(key))groups.set(key,{g,m,items:[]})
   temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz,'YXZ');temp.scale.set(w,h,d);temp.updateMatrix()
   groups.get(key).items.push([temp.matrix.clone(),new T.Color(color)])
  }
  const box=(col,x,y,z,w,h,d,m=matte)=>add(cube,m,col,x,y,z,w,h,d)
  const ring=(x,y,z,r,col,m=metal)=>add(rim,m,col,x,y,z,r,r,r,-PI/2)
  const contact=(x,y,z,r)=>add(flat,shadow,0xffffff,x,y,z,r,r,1,-PI/2)
  const board=(word,x,y,z,w,h)=>add(flat,tag(word),0xffffff,x,y,z,w,h,1,0,-PI/2)
  // Slatted rear wall, printed split curtain, cedar order slips and hanging cords.
  for(let k=-9;k<=9;k++)box(0x42231b,5.21,1.8,k*.222,.045,1.36,.025)
  for(let k=-2;k<=2;k++){
   add(flat,dye,id%2?0xfff2e1:0xf7ceac,5.1,2.222,k*.774,.757,.455,1,0,-PI/2,k*.013)
   box(0xba803c,5.075,2.47,k*.774,.038,.039,.78)
  }
  for(const sign of [-1,1]){
   for(let i=0;i<2;i++){
    const u=sign*(.8+i*.302)
    box(0x96613b,5.064,1.654,u,.038,.74,.214)
    board(sign===-1?menu[id][1+i]:[id===0?'金魚':id===7?'清涼':id<8&&id!==2?'名物':'腕だめし','夏祭り'][i],5.041,1.655,u,.192,.714)
    add(stick,matte,0xc09b61,5.06,2.047,u,.005,.154,.005)
   }
   const x=2.763,u=sign*2.09
   for(let i=0;i<7;i++)add(stick,matte,i%2?0xa97d47:0xc39560,x,1.27+i*.012,u,.063,.011,.063)
   add(ball,metal,0xce8942,2.713,1.11,u,.02,.02,.02)
   // Stacks of enamel dishes on the back counter.
   for(let i=0;i<6;i++){
    const y=1.149+i*.024
    add(cup,gloss,i%2?0x325680:0xf7ddaa,4.976,y,1.52*sign,.82,.42,.82)
    ring(4.976,y+.069,1.52*sign,.124,0xf8dcc2)
   }
   box(0x9e592e,4.99,1.115,sign*1.52,.43,.069,.74)
  }
  board(menu[id][0],2.68,1.609,-2.083,.183,.65)
  box(0x6d371c,2.7,1.609,-2.083,.035,.69,.207)
  if(id===0){
   box(0x154552,3.22,.991,0,.94,.06,2.98)
   const water=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:clock,noiseMap:{value:field}},
    vertexShader:`varying vec2 v;
     void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float time;uniform sampler2D noiseMap;
     void main(){
      vec2 p=v*vec2(.94,2.96);
      vec2 w=texture2D(noiseMap,p*.079+vec2(.003*time,0.)).rg-.5;
      vec2 q=p+.076*w;
      float a=length(q-vec2(.4,1.2)),b=length(q-vec2(.71,2.3));
      float light=pow(max(.0,sin(a*70.-time*4.)*.42+.27*sin(45.*b-time*6.)+w.g),6.);
      float stripe=exp(-2300.*pow(abs(q.x-.57),2.))*smoothstep(.28,.71,v.y);
      gl_FragColor=vec4(vec3(.021,.28,.35)+vec3(.71,.53,.26)*(light+stripe),.24+.36*stripe);
      #include <colorspace_fragment>
     }`})
   add(flat,water,0xffffff,3.22,1.146,0,.94,2.96,1,-PI/2)
   for(let k=0;k<4;k++){
    const x=3.43+.095*k
    ring(x,1.029,1.683,.098,0xdc4526)
    add(stick,matte,0xe5ce9b,x,1.026,1.683,.098,.004,.098)
    box(0x9e3620,x,1.029,1.883,.014,.014,.217)
   }
  }
  if(id===2){
   const barrel=lathe([[.23,0],[.26,.035],[.283,.108],[.297,.22],[.289,.35],[.264,.423],[.254,.435]])
   const drumSkin=texture(256,256,c=>{
    c.fillStyle='#f3d296';c.fillRect(0,0,256,256)
    for(let i=0;i<7000;i++){c.fillStyle='#77391318';c.fillRect(random()*256,random()*256,2,2)}
    c.translate(128,128);c.strokeStyle=c.fillStyle='#64332a';c.lineWidth=3
    for(let r of [118,112,77]){c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke()}
    for(let k=0;k<3;k++){
     c.rotate(2*PI/3);c.beginPath();c.arc(0,-42,26,0,PI*2);c.fill()
     c.beginPath();c.moveTo(-24,-51);c.quadraticCurveTo(50,-104,68,0);c.quadraticCurveTo(46,-51,12,-24);c.fill()
    }
   })
   const hide=phong(0x37281b,18,{map:drumSkin})
   const skin=new T.CircleGeometry(.262,48)
   for(let i=-2;i<=2;i++){
    const u=i*.746,r=i===0?1.13:.95,x=3.31
    contact(x,.977,u,.93)
    add(barrel,sauce,0x982217,x,.977,u,r,r,r)
    for(let y of [.034,.407]){
     add(stick,matte,0x191322,x,.977+y*r,u,.275*r,.067*r,.275*r)
     for(let j=0;j<24;j++){
      const a=PI*j/12
      add(small,metal,0xd09146,x+.275*r*sin(a),.977+y*r,u+.275*r*cos(a),.015,.015,.015)
     }
    }
    const top=.977+.445*r
    ring(x,top,u,.264*r,0xe6b173)
    add(skin,hide,0xffffff,x,top,u,r,r,r,-PI/2)
    for(let side of [-1,1])add(stick,matte,0xde9a58,x,top+.035,u+.047*side,.017,.53,.017,0,side*.44,PI/2)
   }
  }
  if(id===5){
   const basin=lathe([[0,0],[.279,0],[.343,.1],[.425,.24],[.451,.336],[.448,.371],[.435,.381],[.421,.36],[.387,.25],[.306,.145],[0,.122]],56)
   add(basin,metal,0x8e9295,3.27,.976,0)
   ring(3.27,1.344,0,.445,0xe4c098)
   add(stick,metal,0x252634,3.27,1.164,0,.103,.149,.103)
   ring(3.27,1.235,0,.104,0xd0b363)
   for(let k=0;k<10;k++)ring(3.27,1.22+k*.01,0,.351+.005*k,0xf4c7cf,matte)
   for(let k of [-1,1])add(rounded,matte,0xb54a54,3.28,1.083,k*1.31,.64,.22,1.42)
  }
  if(id===7)for(let k of [-1,1]){
   add(rounded,metal,0x166070,3.24,1.112,k*.97,.984,.274,1.82)
   add(rounded,gloss,0x207c85,3.24,1.251,k*.97,.945,.036,1.744)
   for(let j=0;j<44;j++){
    const a=random()
    add(rounded,gloss,0xb6d8de,2.879+.109*random(),1.257+.018*a,k*(.173+j*.037),.062+a*.037,.044+.038*random(),.068,.22*a,j,random()-.5)
   }
  }
  if(id===15){
   const pattern=texture(512,256,c=>{
    c.fillStyle='#eee7ce';c.fillRect(0,0,512,256)
    for(let k=0;k<12;k++){
     c.strokeStyle=k%2?'#87573c':'#401d32';c.lineWidth=2;c.beginPath()
     c.moveTo(k*43,0);c.bezierCurveTo(k*43+47,91,k*43-47,160,k*43,256);c.stroke()
    }
    for(let y of [119,126,133]){c.fillStyle='#fed67c';c.fillRect(0,y,512,4)}
   })
   const paper=phong(0x353838,22,{map:pattern})
   for(let j=-4;j<=4;j++)for(let i=0;i<2;i++){
    const x=2.95+i*.48,u=j*.41
    add(stick,matte,0x291825,x,1.035,u,.151,.116,.151)
    ring(x,1.083,u,.151,0xc39552)
    add(fruit,paper,[0xa5262a,0x176690,0xe7a632,0x26645a,0xd56372][(j+i+5)%5],x,1.246,u,.186,.186,.186,0,i+j)
    add(stick,metal,0xa37131,x,1.445,u,.046,.065,.046)
    add(rim,metal,0xc89c66,x,1.491,u,.05,.05,.05,0,PI/2)
   }
  }
  if(id===12||id===14||id===16){
   // Festival prize cords and tiny folded paper stars above each game.
   for(let i=-5;i<=5;i++){
    const u=i*.342,h=1.99+.073*(i%2),r=.05+random()*.024
    add(stick,matte,0xc78553,3.48,(h+2.54)/2,u,.004,2.54-h,.004)
    for(let j=0;j<5;j++)add(small,metal,j%2?0xf5bc52:0xc54a35,3.48,h+r*.55*cos(j*1.257),u+r*.55*sin(j*1.257),r*.37,r*.54,r*.39,-j*1.257)
   }
  }
  if(id===4){
   const cream=sweep(Array.from({length:26},(_,i)=>{
    const angle=i/25*2.18-1.09,x=.071*sin(angle),z=.032*cos(i*.83)
    return [x,.071*Math.sqrt(Math.max(0,1-(x*x+z*z)/.0065))+.008,z]
   }),.0039)
   for(let j=-5;j<=5;j++)for(let k=0;k<4;k++){
    const x=2.94+k*.212,u=j*.21,y=1.126,r=.95+random()*.068
    add(stick,metal,0x211820,x,y,u,.098,.009,.098)
    ring(x,y+.005,u,.093,0x48352e)
    add(fritter,grain,[0xc2742a,0xe69743,0xb95b1c][(k+j+6)%3],x,y,u,.088*r,.082*r,.088*r,0,random()*6)
    add(fritter,sauce,0x692209,x,y+.025,u,.082*r,.059*r,.081*r,.1*random(),random()*5)
    add(cream,matte,0xffe9bb,x,y+.024,u,r,r,r,0,random()*.72+.23)
    for(let a=0;a<29;a++){
     const angle=random()*6.28,d=.066*Math.sqrt(random()),h=.025+.061*Math.sqrt(1-d*d/.00672)
     const flake=a%3===0
     add(cube,matte,flake?0xe5a569:random()<.6?0x436127:0x254a19,
       x+cos(angle)*d,y+h+(flake?.007:.002),u+sin(angle)*d,flake?.026:.009,.002,flake?.008:.005,random()-.5,random()*6,random()-.5)
    }
   }
  }
  if(id===3){
   const apple=lathe([[0,-.079],[.047,-.1],[.074,-.094],[.096,-.076],[.113,-.031],[.118,.023],[.112,.067],[.094,.092],[.064,.106],[.032,.096],[.011,.075],[0,.073]],44)
   const p=apple.attributes.position
   for(let i=0;i<p.count;i++){
    const a=Math.atan2(p.getZ(i),p.getX(i)),f=1+.026*sin(a*5)
    p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f)
   }
   apple.computeVertexNormals()
   for(let j=0;j<3;j++)for(let i=0;i<11;i++){
    const x=2.9+.36*j,u=(i-5)*.342,r=.7+random()*.27,y=1.086+.13*j
    const a=(random()-.5)*.2,b=(random()-.5)*.18
    add(stick,matte,0xecc275,x,y+.122,u,.009,.26,.009)
    const col=[0xb00c14,0xe72012,0xb9030b,0xd80723][(j+i)%4]
    add(apple,gloss,col,x,y+.29,u,r,r,r,a,i*2,b)
    add(stick,gloss,0x521e08,x,y+.29+.1*r,u,.008,.055,.008,a,0,b)
    contact(x,y+.002,u,.247)
    for(let k=0;k<9;k++){
     const f=random()*2*PI
     add(small,gloss,0xffbc75,x+.115*r*cos(f),y+.29+.055*random(),u+.115*r*sin(f),.0025,.003,.002)
    }
   }
  }
  if(id===1){
   // Cast enamel flywheel, turned columns and a continuous helical press screw.
   add(rounded,metal,0x185c58,3.36,1.02,0,.68,.097,.856)
   for(const k of [-1,1]){
    add(stick,gloss,0x17594d,3.43,1.401,k*.339,.05,.722,.05)
    for(let y of [1.11,1.48,1.728])add(stick,metal,0xd89b43,3.43,y,k*.339,.074,.04,.074)
   }
   add(rounded,gloss,0x195857,3.43,1.796,0,.19,.15,.85)
   add(stick,metal,0xad926a,3.43,1.55,0,.034,.97,.034)
   for(let i=0;i<14;i++)ring(3.43,1.65+i*.026,0,.043,0xdbc79b)
   for(let y of [1.287,1.643])add(stick,metal,0x234e49,3.43,y,0,.262,.066,.262)
   add(stick,ice,0xafdceb,3.43,1.47,0,.216,.318,.216)
   add(rim,gloss,0xa31e10,3.02,1.55,0,.353,.353,.353,0,PI/2)
   for(let k=0;k<4;k++)add(stick,metal,0xdca350,3.02,1.55,0,.012,.707,.012,k*PI/4)
   add(stick,metal,0x9e651f,3.02,1.55,0,.074,.14,.074,0,0,PI/2)
   add(stick,metal,0xf9bc52,2.944,1.55,0,.038,.019,.038,0,0,PI/2)
   add(flat,label('氷'),0xffffff,3.018,1.032,0,.16,.076,1,0,-PI/2)
   for(let j of [-1,1])add(stick,metal,0xb9853b,3.11,1.075,.31*j,.02,.023,.02)
   add(stick,gloss,0x602318,2.94,1.801,.247,.024,.212,.024,0,0,PI/2)
   for(let i=0;i<8;i++){
    const u=(i<4?-1:1)*(.689+(i%4)*.374)
    const col=[0xee1740,0x0fa5c8,0x569f3a,0xf1950e][i%4]
    add(syrup,gloss,col,3.68,.978,u)
    add(stick,matte,0xffeed6,3.68,1.18,u,.095,.127,.095)
    add(bottleSlip,label(['苺','ブルー','抹茶','蜜柑'][i%4]),0xffffff,3.68,1.18,u)
    add(stick,metal,0xab7130,3.68,1.457,u,.044,.043,.044)
    contact(3.055,.978,u,.44)
    add(cup,gloss,0xe3eff3,3.055,.977,u)
    for(let j=0;j<3;j++)ring(3.055,1.093+j*.021,u,.134+.009*j,0x154a83)
    add(frost,ice,0xe3eef9,3.055,1.138,u,.142,.164,.142,0,i)
    add(frost,ice,col,3.055,1.231,u,.12,.083,.12,.08,i)
    for(let k=0;k<87;k++){
     const a=random()*PI*2,v=random(),d=.14*Math.sqrt(1-v*v)
     add(small,ice,v>.45+random()*.23?col:0xeaffff,3.055+d*cos(a),1.142+v*.168,u+d*sin(a),.013,.009,.012)
    }
    add(stick,matte,0xfacc93,3.126,1.255,u,.006,.345,.006,0,0,-.42)
   }
  }
  if(id===6){
   for(let i=-6;i<=6;i++){
    const u=i*.245
    add(stick,matte,0xc48743,3.2,1.247,u,.011,.886,.011,0,0,PI/2)
    add(stick,grain,0x975629,3.23,1.247,u,.056,.51,.056,0,0,PI/2)
    for(let j=0;j<14;j++)for(let k=0;k<11;k++){
     const a=k*PI*2/11+.035*j+random()*.043
     add(small,sauce,random()<.094?0x773311:random()<.52?0xe69311:0xfec442,
      2.98+j*.038,1.247+.055*sin(a),u+.055*cos(a),.024,.03,.024,PI/2-a)
    }
    contact(3.26,1.161,u,.29)
   }
  }
  if(id===5)for(let i=0;i<8;i++){
   const u=(i<4?1:-1)*(.76+i%4*.36)
   add(stick,matte,0xe0ac66,3.28,1.41,u,.009,.45,.009)
   for(let j=0;j<5;j++)add(frost,ice,i<4?0xf6acbc:0xb2e4eb,3.28+.025*sin(j+i),1.54+j*.069,u,.143,.157,.151,0,i+j)
  }
  if(id===7){
   const bottle=lathe([[0,0],[.061,0],[.069,.022],[.072,.204],[.061,.253],[.035,.281],[.031,.292],[.056,.329],[.053,.355],[.031,.381],[.03,.437],[0,.437]])
   for(let k=-9;k<=9;k++)if(k)for(let j=0;j<2;j++){
    const x=3.28+j*.21,u=k*.195
    add(bottle,gloss,0x158ea1,x,1.145,u)
    add(stick,matte,0xffedd2,x,1.337,u,.075,.095,.075)
    add(bottleSlip,label('ラムネ'),0xffffff,x,1.337,u,.8,.78,.8)
    add(stick,gloss,0x134193,x,1.572,u,.048,.047,.048)
    for(let y of [1.301,1.376,1.51])ring(x,y,u,y>1.4?.052:.076,0xfdf4d3)
    for(let k=0;k<6;k++)add(small,gloss,0x96ecf4,x-.048,1.447+.06*random(),u+.024*(random()-.5),.006,.009,.006)
   }
  }
  if(id===13){
   add(rounded,metal,0x215d68,3.23,1.09,0,.982,.231,3.78)
   add(rounded,gloss,0x267881,3.23,1.204,0,.95,.03,3.74)
   for(let i=0;i<20;i++){
    const x=3+(i%2)*.43,u=-1.62+Math.floor(i/2)*.35+.1*(i%2)
    add(fruit,gloss,[0xff5362,0x2da5df,0xedab2e,0x258677,0xe06cac][i%5],x,1.281,u,.165,.184,.165)
    for(let j=-1;j<=1;j++)add(rim,matte,j===0?0xffefd6:0xffcc56,x,1.28+j*.026,u,.166,.166,.166,-PI/2+.08*j,i*.37,.13)
    add(rim,matte,0xffe5bc,x,1.512,u,.054,.054,.054,.27,i*.72)
    add(stick,matte,0xedd09a,x,1.481,u,.006,.052,.006)
   }
  }
  if([1,4,5,6,7].includes(id)){
   // Split bamboo utensils kept in cylindrical lacquer holders.
   for(let sign of [-1,1]){
    const x=3.832,u=sign*1.893
    add(stick,sauce,0x462225,x,1.074,u,.068,.2,.068)
    ring(x,1.174,u,.068,0xbe873c)
    for(let j=0;j<18;j++){
     const a=j*2.4,d=.05*Math.sqrt(j/18)
     add(stick,matte,0xd9aa66,x+d*sin(a),1.192,u+d*cos(a),.005,.24+.09*random(),.005,.18*cos(a),0,-.18*sin(a))
    }
   }
  }
  for(const {g,m,items} of groups.values()){
   const mesh=new T.InstancedMesh(g,m,items.length)
   items.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
   mesh.receiveShadow=false;root.add(mesh)
  }
 }
 return eye=>{
  for(const shop of shops)shop.root.visible=Math.abs(eye.position.z-shop.z)<19&&Math.abs(eye.position.x)<13
 }
}
