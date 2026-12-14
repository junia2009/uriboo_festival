import * as T from 'three'
import {clock} from './atmosphere'
const {sin,cos,PI}=Math
// Every tier reuses the same roof, including the lifted corners and hip ridges.
function roof(){
 const pos=[],indices=[],colors=[]
 for(let face=0;face<4;face++){
  const angle=face*PI/2
  for(let j=0;j<=9;j++)for(let i=0;i<=80;i++){
   const u=i/40-1,t=j/9,r=1-.83*t,x=r*u
   const h=.185*x**4+.16*t+.365*t*t+(i%2?.009:0)
   const n=pos.length/3
   pos.push(x*cos(angle)+r*sin(angle),h,r*cos(angle)-x*sin(angle))
   const light=i===0||i===80?1.9:i%2?.74:1.04
   colors.push(light,light,light)
   if(i*j)indices.push(n-82,n-81,n,n-82,n,n-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}
export function sanctuary(world){
 let seed=8217
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const timber=new T.MeshLambertMaterial(),gold=new T.MeshPhongMaterial({specular:0xffce79,shininess:18,emissive:0x381b06})
 const paper=new T.MeshBasicMaterial({fog:false})
 const tile=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x8599a3,shininess:17})
 const cube=new T.BoxGeometry(),cap=roof(),post=new T.CylinderGeometry(.92,1,1,12)
 const disk=new T.CylinderGeometry(1,1,1,24),groups=new Map(),temp=new T.Object3D()
 function piece(g,m,c,x,y,z,w,h,d,yaw=0,tilt=0){
  temp.position.set(x,y,z);temp.rotation.set(0,yaw,tilt,'YXZ');temp.scale.set(w,h,d);temp.updateMatrix()
  const key=g.uuid+m.uuid
  if(!groups.has(key))groups.set(key,{g,m,list:[]})
  groups.get(key).list.push([temp.matrix.clone(),new T.Color(c)])
 }
 const cx=-12,cz=-44
 // Amber spill below the eaves, evaluated per vertex. Avoid additional
 // dynamic light loops on the street and in the river reflection pass.
 for(const mat of [timber,gold,tile]){
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying float bounce;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 q=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    vec2 d=abs(q.xz-vec2(${cx}.0,${cz}.0));
    float tier=mod(q.y-7.4,4.61);
    float eaves=smoothstep(1.9,3.2,tier)*(1.-smoothstep(3.35,4.1,tier));
    float wall=max(d.x,d.y);
    float tower=(1.-smoothstep(5.4,7.4,wall))*(.16+.74*eaves)*step(7.4,q.y);
    vec3 delta=(q-vec3(0.,3.75,-29.35))*vec3(.31,.73,.77);
    bounce=tower+1.65/(1.+dot(delta,delta)*1.2);
   `)
   s.fragmentShader='varying float bounce;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.49,.16)*bounce;
   `)
  }
 }
 const red=0x8e301e,wood=0x301916
 piece(cube,timber,0x3a4044,cx,3.4,cz,11,8,11)
 for(let j=0;j<5;j++){
  const y=7.4+4.61*j,r=6.8-.51*j
  piece(cap,tile,0x394451,cx,y+3.49,cz,r,r,r)
  piece(cube,timber,wood,cx,y+.16,cz,r*1.25,.38,r*1.25)
  piece(cube,paper,j%2?0xd99050:0xffc26b,cx,y+1.81,cz,r*.89,2.45,r*.89)
  for(let k=0;k<4;k++){
   const a=k*PI/2
   function beam(m,c,x,h,z,w,b,d,tilt=0){
    piece(cube,m,c,cx+x*cos(a)+z*sin(a),y+h,cz+z*cos(a)-x*sin(a),w,b,d,a,tilt)
   }
   for(let i=-6;i<=6;i++){
    const x=i*r*.077
    beam(timber,i%3?wood:red,x,1.81,r*.455,i%3?.075:.24,3.05,.24)
    beam(timber,red,i*r*.103,.69,r*.62,.09,.96,.1)
    if(i%3===0)for(let b=0;b<3;b++)beam(timber,red,x,2.75+b*.205,r*.53,.42+b*.37,.18,.77+b*.64)
   }
   for(const h of [.45,.97,1.1,2.54,3.28])beam(timber,red,0,h,r*(h<1.2?.62:.472),r*1.27,.118,.14)
   for(let i=-10;i<10;i++){
    const u=(i+.5)/10,lift=.185*r*u**4
    beam(timber,wood,u*r,3.39+lift,r,r*.106,.29,.22,Math.atan(.74*u**3))
    beam(gold,0xc7914c,u*r,3.304+lift,r+.111,r*.106,.053,.04,Math.atan(.74*u**3))
    beam(timber,red,u*r*.79,3.21+lift*.65,r*.786,.114,.18,r*.4)
   }
   beam(gold,0xcfa24c,r*.983,3.13+.185*r,r*.98,.16,.52,.16)
  }
 }
 const top=7.4+4.61*4+3.49+4.76*.52
 piece(post,gold,0xad843a,cx,top+3.29,cz,.141,7.11,.141)
 for(let i=0;i<9;i++){
  const r=.94-.058*i
  piece(disk,gold,0xcaa55d,cx,top+1.28+i*.442,cz,r,.105,r)
 }
 const jewel=new T.SphereGeometry(1,12,9)
 for(const [h,r] of [[.25,1.11],[.74,.59],[5.45,.39],[6.48,.25]])piece(jewel,gold,0xf1bd64,cx,top+h,cz,r,r*1.3,r)
 // Projecting gable over the offering box. Nested bargeboards, copper
 // caps and carved fan ribs leave the existing hanging bells accessible.
 const copper=0xb57833
 for(const side of [-1,1]){
  for(let j=0;j<16;j++){
   const u=(j+.5)/16,x=side*u*3.65,y=7.32-2.27*u+u**4*.52
   const tilt=side*Math.atan((-2.27+2.08*u**3)/3.65)
   piece(cube,timber,0x232630,x,y,-30.43,.286,.24,4.37,0,tilt)
   piece(cube,timber,red,x,y-.18,-28.24,.286,.28,.16,0,tilt)
   piece(cube,gold,copper,x,y-.056,-28.13,.286,.058,.083,0,tilt)
   piece(cube,timber,wood,x,y-.334,-28.205,.286,.09,.24,0,tilt)
   piece(cube,timber,j%2?0x562f25:0x74452b,x,(y+4.57)*.5,-28.63,.231,y-4.57,.14)
   piece(cube,timber,wood,x,4.79,-28.48,.133,.43,.22)
  }
  for(let j=0;j<3;j++){
   piece(cube,timber,red,side*2.92,4.47-j*.17,-28.81,1.15-j*.27,.16,1.26-j*.34)
  }
  piece(post,timber,red,side*2.92,2.42,-28.93,.13,3.73,.13)
  piece(disk,timber,0x49454a,side*2.92,.543,-28.93,.236,.22,.236)
  piece(disk,timber,wood,side*2.92,.893,-28.93,.153,.51,.153)
  for(const y of [.68,1.16,3.85,4.07])piece(disk,gold,copper,side*2.92,y,-28.93,.143,.082,.143)
  for(let j=1;j<=6;j++){
   const a=j*.235
   piece(cube,gold,copper,side*1.23*sin(a),5.12+.88*cos(a),-28.47,.039,1.64,.053,0,-side*a)
  }
 }
 piece(cube,timber,red,0,4.56,-28.39,7.44,.242,.24)
 piece(cube,gold,copper,0,4.705,-28.35,7.44,.057,.27)
 piece(cube,timber,wood,0,7.416,-30.31,.368,.28,4.89)
 piece(cube,gold,copper,0,7.426,-27.88,.381,.304,.16)
 piece(cube,gold,copper,0,5.61,-28.38,.928,1.61,.16)
 piece(cube,timber,0x16191c,0,5.61,-28.27,.796,1.49,.11)
 for(let i=0;i<16;i++){
  const a=i*PI/8
  piece(jewel,gold,0xe5b862,.163*sin(a),5.61+.163*cos(a),-28.19,.048,.136,.034,0,-a)
 }
 piece(jewel,gold,copper,0,5.61,-28.14,.091,.091,.035)
 // Twisted rice-straw strands, five alternating paper streamers and tassels.
 const straw=new T.MeshLambertMaterial({color:0xb49258})
 const hitch=u=>4.28-.49*(1-u*u)
 for(let j=0;j<3;j++){
  const pts=[]
  for(let i=0;i<=216;i++){
   const u=i/108-1,a=17*PI*u+j*2*PI/3
   pts.push(new T.Vector3(u*2.94,hitch(u)+.059*sin(a),-28.62+.059*cos(a)))
  }
  const braid=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),288,.061,6),straw)
  braid.receiveShadow=true;world.add(braid)
 }
 for(let i=-4;i<=4;i++){
  const x=i*.624,y=hitch(x/2.94)
  if(i%2===0){
   for(let j=0;j<4;j++)piece(cube,timber,0xffeed1,x+.053*(j%2),y-.158-j*.112,-28.5,.116,.151,.019,0,j%2?-.58:.58)
  }else{
   for(let j=0;j<21;j++){
    const a=j*2.4
    piece(post,timber,0xc09854,x+.071*cos(a),y-.32,-28.62+.071*sin(a),.015,.44+.074*sin(j*7),.015,0,.19*cos(a))
   }
   piece(disk,timber,0x7a4120,x,y-.17,-28.62,.086,.068,.086)
  }
 }
 // Needle sprays along descending branches. The three crowns differ in
 // branch spacing and silhouette. Wind increases with height above the root.
 const leaves=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 leaves.onBeforeCompile=s=>{
  s.uniforms.time=clock
  s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.x+=.028*position.y*position.y*sin(time*1.32+instanceMatrix[3].x*.61+position.y*4.);
  `)
 }
 function cedar(){
  const p=[],c=[]
  function point(a,r,h,l){
   p.push(r*cos(a),h,r*sin(a));c.push(.78*l,l,.86*l)
  }
  for(let i=0;i<159;i++){
   const t=i/159,a=i*2.4+rand()*.32,y=.22+.78*t
   const r=(1-t)**.61*(.66+rand()*.47),bend=.025+rand()*.092
   const l=.42+rand()*.54+t*.46
   for(let k=-1;k<=1;k+=2){
    point(a,.014,y,l*.44);point(a+k*.34,r*.68,y-bend*.62,l);point(a,r,y-bend*.74,l*.92)
    for(let j=0;j<5;j++){
     const u=.21+j*.14
     point(a,r*u,y-bend*u,l*.4)
     point(a,r*(u+.24),y-bend*(u+.2),l*.85)
     point(a+k*(.21+rand()*.53),r*(u+.24),y-bend*u-.019-rand()*.041,l)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  g.computeVertexNormals()
  return g
 }
 const crowns=[cedar(),cedar(),cedar()]
 // Distant forest shares the crown buffers but draws one branch in three.
 const distant=crowns.map(source=>{
  const g=new T.BufferGeometry(),indices=[]
  for(const key of ['position','normal','color'])g.setAttribute(key,source.attributes[key])
  for(let i=0;i<159;i+=3)for(let j=0;j<36;j++)indices.push(i*36+j)
  g.setIndex(indices)
  return g
 })
 function tree(x,y,z,h){
  const r=h*(.106+.058*rand())
  piece(post,timber,0x382c25,x,y+h*.47,z,h*.012,h*.96,h*.012)
  piece((z< -36?distant:crowns)[Math.floor(rand()*3)],leaves,rand()<.5?0x203d36:0x1a3933,x,y,z,r,h,r,rand()*PI)
 }
 for(let i=0;i<64;i++)tree(rand()*76-38,0,-39-rand()*19,6+rand()*7)
 for(const side of [-1,1]){
  tree(side*6.9,0,-32,18.3)
  for(let i=0;i<12;i++)tree(side*(11+rand()*4),0,-32+rand()*6,9+rand()*7)
  for(const z of [24,27,30,41,44,46.8]){
   const h=(z>38?6:0)+(z>38?z-38:z-22)*.5
   tree(side*(6.2+rand()*1.45),h-.55,z,9+rand()*6)
  }
 }
 for(const {g,m,list} of groups.values()){
  const mesh=new T.InstancedMesh(g,m,list.length)
  list.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint)})
  mesh.receiveShadow=true;mesh.layers.enable(1)
  world.add(mesh)
 }
}
