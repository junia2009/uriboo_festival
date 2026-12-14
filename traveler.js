import {headHeight} from './portraits'
import {palm,flutter,cotton,brocade,ribbon,cord} from './atelier'
import {advance,gait,sleeveMesh,sleeveMaterial,wrist} from './movement'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
const {sin,cos,PI}=Math
// Use the same cross sections for the yukata and both lapels. Keep the
// neckline wide enough for the neck, taper the chest and leave room at the hem.
function fit(g){
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),neck=T.MathUtils.smoothstep(y,1.34,1.412)
  const skirt=1-T.MathUtils.smoothstep(y,.7,.98)
  const shoulder=T.MathUtils.smoothstep(y,1.2,1.32)
  const width=.778+.052*skirt-.058*shoulder+.24*neck
  const depth=.779+.07*skirt-.012*shoulder+.195*neck
  const x=p.getX(i)*width
  const slope=.028*T.MathUtils.smoothstep(Math.abs(x),.048,.165)*shoulder
  p.setXYZ(i,x,y-slope,p.getZ(i)*depth)
 }
 g.computeVertexNormals()
 return g
}
// A continuous band around the nape, crossing over the chest and tucking
// under the obi. Follow the actual shoulder radii, including the folds.
function collar(side){
 const g=new T.PlaneGeometry(1,1,8,50),p=g.attributes.position,colors=[]
 const front=new T.CatmullRomCurve3([
  [.069,1.409,.004],[.065,1.4,-.053],[.051,1.375,-.115],
  [.033,1.348,-.15],[.012,1.315,-.167],[-.033,1.24,-.156],
  [-.075,1.17,-.132],[-.104,1.09,-.109],[-.106,1.065,-.097]
 ].map(([x,y,z])=>new T.Vector3(side*x,y,z)))
 for(let i=0;i<p.count;i++){
  const u=p.getX(i),v=.5-p.getY(i),t=(v-.24)/.76
  const r=.069+u*.041
  if(t<0){
   const a=v/.24*PI*.5
   p.setXYZ(i,side*r*sin(a),1.409-u*.029,.004+r*.85*cos(a))
  }else{
   const q=front.getPoint(t)
   const shoulder=T.MathUtils.smoothstep(t,0,.42)
   q.x+=side*u*.045
   q.y-=u*.029
   q.z+=shoulder*(side*u*.024*sin(t*4-1.8)-.003*cos(u*PI)-.005*(side+1))
   p.setXYZ(i,q.x,q.y,q.z)
  }
  const c=u<-.34?[.97,.81,.55]:u>.32?[.011,.024,.068]:[.044,.134,.219]
  colors.push(...c)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 return g
}
export function traveler(world,texture,shadow,faces){
 const root=new T.Group(),body=new T.Group(),head=new T.Group(),feet=[],sleeves=[],hands=[],bends=[],legs=[]
 root.add(body);body.add(head);head.position.set(0,headHeight+.003,-.021);head.scale.set(.694,.72,.707);world.add(root)
 const fabric=texture(512,512,c=>{
  c.fillStyle='#142e61';c.fillRect(0,0,512,512)
  for(let j=0;j<19;j++)for(let i=-1;i<7;i++){
   let x=i*90+(j%2)*45,y=j*29
   for(let r=9;r<46;r+=8){c.strokeStyle='#39849b83';c.lineWidth=3;c.beginPath();c.arc(x,y,r,PI,2*PI);c.stroke()}
  }
  for(let j=0;j<33;j++){
   let x=(j*173)%512,y=(j*117)%512,r=5+j%5*2
   c.save();c.translate(x,y);c.rotate(j)
   for(let k=0;k<5;k++){
    c.rotate(PI*.4);c.fillStyle=['#f7d89a','#f36758','#edb38b','#71d2ca'][j%4]
    c.beginPath();c.ellipse(0,r,r*.49,r*.81,0,0,7);c.fill()
   }
   c.restore()
  }
 })
 const cloth=new T.MeshLambertMaterial({map:fabric}),hair=0x211424,skin=0xffb58d,gold=0xffbe55,obi=0xbb2032
 const orb=new T.SphereGeometry(1,20,14),box=new T.BoxGeometry(),cache=new Map()
 function part(group,g,color,x,y,z,w=1,h=1,d=1){
  if(!cache.has(color))cache.set(color,color.isMaterial?color:new T.MeshLambertMaterial({color}))
  const m=new T.Mesh(g,cache.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);group.add(m);return m
 }
 const ball=(g,col,...args)=>part(g,orb,col,...args)
 function profile(g,col,y,points,scale,fold=0){
  let geo=new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),40)
  const pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const a=Math.atan2(pos.getZ(i),pos.getX(i))
   const f=1+fold*sin(9*a+pos.getY(i)*3)
   pos.setXYZ(i,pos.getX(i)*f,pos.getY(i),pos.getZ(i)*f)
  }
  if(fold)fit(geo)
  return part(g,geo,col,0,y,0,1,1,scale)
 }
 const folds=new T.Vector4()
 const handSkin=new T.MeshLambertMaterial({color:skin,vertexColors:true})
 const silk=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x602c18,shininess:24})
 profile(body,cotton(cloth,folds),0,[[.201,.127],[.205,.154],[.203,.21],[.201,.34],[.204,.43],[.211,.55],[.218,.66],[.218,.76],[.21,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.021)
 profile(body,obi,0,[[.162,.882],[.168,.889],[.165,.938],[.163,1.027],[.166,1.074],[.16,1.085]],.78)
 for(let y of [.905,.987,1.001,1.065])profile(body,gold,y,[[.168,0],[.168,.006]],.788)
 const edging=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const sole=new RoundedBoxGeometry(.103,.031,.237,3,.009)
 const tooth=new RoundedBoxGeometry(.096,.019,.026,2,.003)
 for(let k of [-1,1]){
  part(body,brocade(k),silk,0,.99,.152,.82,.92,.81)
  part(body,ribbon(k),silk,0,0,0,.82,1,.8)
  part(body,fit(collar(k)),edging,0,0,0)
  const arm=new T.Group();body.add(arm);sleeves.push(arm);arm.position.set(k*.142,1.278,.003)
  const bend={value:0};bends.push(bend)
  part(arm,sleeveMesh(),sleeveMaterial(cloth,bend),0,0,0,.751,1,.89)
  const hand=new T.Group();hands.push(hand);arm.add(hand)
  part(hand,palm(k,k===1,-1),handSkin,0,0,0)
  const foot=new T.Group();root.add(foot);feet.push(foot)
  legs.push(part(root,new T.CylinderGeometry(.046,.035,1,16),skin,0,0,0))
  ball(foot,skin,0,.052,-.037,.049,.035,.115)
  part(foot,sole,0x66342a,0,.033,-.028)
  for(const side of [-1,1]){
   part(foot,tooth,0x47201a,0,.01,-.028+side*.06)
   const strap=new T.CatmullRomCurve3([
    [0,.054,-.122],[0,.082,-.107],[side*.028,.086,-.069],
    [side*.043,.075,-.04],[side*.047,.049,-.021]
   ].map(p=>new T.Vector3(...p)))
   part(foot,new T.TubeGeometry(strap,14,.008,8,false),obi,0,0,0)
  }
 }
 ball(body,obi,0,1.013,.184,.051,.054,.035)
 part(body,cord(),new T.MeshPhongMaterial({color:gold,specular:0xffc184,shininess:22}),0,1.013,.219)
 ball(body,gold,0,1.013,.223,.014,.014,.012)
 part(body,faces.neck,handSkin,0,0,0).rotation.y=PI
 const portrait=new T.Group()
 head.add(portrait);portrait.rotation.y=PI
 const skinMat=faces.solo
 skinMat.color.setHex(skin)
 part(portrait,faces.portrait,skinMat,0,0,0,1.12,1.1,1.08)
 const locks=faces.hairMat.clone();locks.color.setHex(0x352235)
 part(portrait,faces.hairGeo[0],locks,0,0,0,1.12,1.1,1.08)
 for(let k of [-1,1]){
  ball(head,skin,k*.123,-.019,.004,.017,.031,.018)
  ball(head,gold,k*.129,-.053,.004,.007,.012,.007)
 }
 part(portrait,faces.bun,locks,0,.133,-.117,1.17,1.14,1.14)
 part(head,box,gold,-.046,.15,.157,.41,.012,.014).rotation.z=.21
 for(let i=0;i<3;i++){
  let x=-.124+i*.052,y=.144-i*.036
  for(let j=0;j<6;j++)ball(head,i===1?0xffa06b:0xfe4141,x+.033*cos(j*PI/3),y+.033*sin(j*PI/3),.181,.023,.024,.019)
  ball(head,gold,x,y,.198,.02,.02,.02)
 }
 const lantern=new T.Group();hands[1].add(lantern);lantern.scale.setScalar(.72)
 lantern.position.set(-.029,-.057,0)
 const paper=new T.MeshBasicMaterial({color:0xffcb69})
 for(let k of [-1,1])part(lantern,box,hair,.04,-.083,k*.064,.011,.19,.011).rotation.x=-k*.65
 ball(lantern,paper,.04,-.319,0,.148,.193,.148)
 for(let k=-5;k<=5;k++){
  const radius=.149*Math.sqrt(1-(k*.175)**2)
  part(lantern,new T.TorusGeometry(radius,.004,5,24),0xda5721,.04,-.319+k*.034,0).rotation.x=PI/2
 }
 for(let y of [-.13,-.508])part(lantern,new T.CylinderGeometry(.087,.087,.043,16),hair,.04,y,0)
 const sub=part(root,new T.PlaneGeometry(),shadow,0,.028,0,1.31,1.55,1);sub.rotation.x=-PI/2
 const light=new T.PointLight(0xff782b,1.68,2.4,1.5);light.position.set(.12,-.34,.14);lantern.add(light)
 const motion=gait(),up=new T.Vector3(0,1,0),axis=new T.Vector3()

 let sway=0,velocity=0
 return {root,update(t,dt,speed,heading,sloped){
  root.rotation.y+=Math.atan2(sin(heading-root.rotation.y),cos(heading-root.rotation.y))*(1-Math.exp(-dt*13))
  const {weight,swing,lift,shift,run,land}=advance(motion,root.position,root.rotation.y,1,-1,dt,.067)
  body.position.set(shift,lift+.004*sin(t*2),0)
  body.rotation.set(-.035*weight-.05*run,swing*.104,.36*shift)
  const phase=t+.34*sin(1.13*t)
  faces.blink.value=1-T.MathUtils.smoothstep(Math.abs(phase%4.31-2.16),.018,.116)
  head.rotation.y=.091*swing+.068*sin(.96*t)
  // Local forward is -Z. Positive X looks up, so lower the chin going downhill.
  const inclination=sloped?-.142*cos(root.rotation.y):-.059
  head.rotation.x+=(inclination+.016*sin(1.33*t)-head.rotation.x)*(1-Math.exp(-dt*7))
  sub.rotation.x=-PI/2+(sloped?-.464:0)
  for(let i=0;i<2;i++){
   const side=i?1:-1,f=motion.feet[i],leg=legs[i]
   feet[i].position.set(f.x,f.y,f.z);feet[i].rotation.x=f.pitch
   axis.set(side*.068+shift,.362+lift,.39*f.z-.03*weight).sub(feet[i].position)
   leg.position.copy(feet[i].position).addScaledVector(axis,.5);leg.position.y+=.046
   leg.scale.y=axis.length()-.054
   leg.quaternion.setFromUnitVectors(up,axis.normalize())
   sleeves[i].rotation.set(side*swing*(i?.165:.36)-.037,0,side*(i?.289:.156)+.019*sin(t*2))
   bends[i].value=.31+.14*run+.06*side*swing
   wrist(hands[i],bends[i].value,.023*sin(2*t))
  }
  flutter(folds,motion,t,dt)
  // Damped swing about the handle, integrated in short steps at low frame rates.
  for(let left=Math.min(dt,.1);left>0;left-=1/120){
   const h=Math.min(left,1/120)
   velocity+=(24*(.18*swing-sway)-5*velocity)*h;sway+=velocity*h
  }
  lantern.rotation.x=sway-sleeves[1].rotation.x-hands[1].rotation.x-body.rotation.x
  lantern.rotation.z=-sleeves[1].rotation.z+.035*sin(t*2.1)
  return land
 }}
}
