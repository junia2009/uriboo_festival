import {advance,gait,sleeveMesh,sleeveMaterial,wrist} from './movement'
import * as T from 'three'
const {sin,cos,PI}=Math
export function traveler(world,texture,shadow,faces){
 const root=new T.Group(),body=new T.Group(),head=new T.Group(),feet=[],sleeves=[],hands=[],bends=[],legs=[]
 root.add(body);body.add(head);head.position.y=1.53;world.add(root)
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
  geo.computeVertexNormals()
  return part(g,geo,col,0,y,0,1,1,scale)
 }
 const hem=profile(body,cloth,0,[[.225,.145],[.235,.18],[.202,.55],[.212,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.039)
 profile(body,obi,0,[[.208,.882],[.208,1.063],[.191,1.09]],.78)
 for(let y of [.905,.987,1.001,1.065])profile(body,gold,y,[[.211,0],[.211,.009]],.79)
 for(let k of [-1,1]){
  const bow=ball(body,0xe63831,k*.099,1.016,.186,.121,.11,.064);bow.rotation.z=k*.3
  const sash=part(body,box,obi,k*.071,.872,.191,.117,.205,.045);sash.rotation.z=k*.28
  part(body,box,gold,k*.074,.804,.216,.114,.015,.009).rotation.z=k*.28
  part(body,box,0xffefd0,k*.058,1.247,-.147,.034,.288,.018).rotation.z=-k*.49
  const arm=new T.Group();body.add(arm);sleeves.push(arm);arm.position.set(k*.184,1.308,0)
  const bend={value:0};bends.push(bend)
  part(arm,sleeveMesh(),sleeveMaterial(cloth,bend),0,0,0)
  const hand=new T.Group();hands.push(hand);arm.add(hand)
  ball(hand,skin,0,-.009,0,.032,.05,.044)
  for(let n=0;n<4;n++)ball(hand,skin,0,-.054,-.025+n*.017,.012,.033,.011)
  ball(hand,skin,-k*.023,-.024,-.038,.014,.029,.016)
  const foot=new T.Group();root.add(foot);feet.push(foot)
  legs.push(part(root,new T.CylinderGeometry(.056,.043,1,16),skin,0,0,0))
  ball(foot,skin,0,.052,-.037,.061,.036,.117)
  part(foot,box,0x532925,0,.027,-.028,.135,.048,.25)
  part(foot,box,obi,0,.083,-.067,.13,.017,.023)
 }
 ball(body,gold,0,1.013,.239,.06,.06,.042)
 ball(body,skin,0,1.408,0,.076,.111,.079)
 const portrait=new T.Group()
 head.add(portrait);portrait.rotation.y=PI
 const skinMat=faces.faces[0].clone()
 skinMat.color.setHex(skin)
 part(portrait,faces.face,skinMat,0,0,0,1.12,1.1,1.08)
 const locks=faces.hairMat.clone();locks.color.setHex(0x352235)
 part(portrait,faces.hairGeo[0],locks,0,0,0,1.13,1.13,1.13)
 for(let k of [-1,1]){
  ball(head,skin,k*.128,-.02,0,.022,.038,.024)
  ball(head,gold,k*.135,-.059,0,.009,.016,.009)
 }
 part(head,orb,locks,0,.176,.106,.119,.098,.113)
 for(let i=0;i<10;i++){
  const curl=part(head,orb,locks,.082*cos(i*.628),.188+.044*sin(i*.628),.155,.032,.059,.072)
  curl.rotation.z=i*.628
 }
 part(head,box,gold,-.056,.158,.172,.41,.012,.014).rotation.z=.21
 for(let i=0;i<3;i++){
  let x=-.124+i*.052,y=.144-i*.036
  for(let j=0;j<6;j++)ball(head,i===1?0xffa06b:0xfe4141,x+.033*cos(j*PI/3),y+.033*sin(j*PI/3),.191,.023,.024,.019)
  ball(head,gold,x,y,.21,.02,.02,.02)
 }
 const lantern=new T.Group();hands[1].add(lantern);lantern.position.set(0,-.021,-.01)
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
 const base=hem.geometry.attributes.position.array.slice()
 let sway=0,velocity=0
 return {root,update(t,dt,speed,heading,sloped){
  root.rotation.y+=Math.atan2(sin(heading-root.rotation.y),cos(heading-root.rotation.y))*(1-Math.exp(-dt*13))
  const {weight,swing,lift,shift,run,land}=advance(motion,root.position,root.rotation.y,1,-1,dt)
  body.position.set(shift,lift+.004*sin(t*2),0)
  body.rotation.set(-.035*weight-.05*run,swing*.104,.36*shift)
  head.rotation.y=.091*swing+.068*sin(.96*t)
  head.rotation.x=sloped?.095:.028*sin(1.33*t)
  sub.rotation.x=-PI/2+(sloped?-.464:0)
  for(let i=0;i<2;i++){
   const side=i?1:-1,f=motion.feet[i],leg=legs[i]
   feet[i].position.set(f.x,f.y,f.z);feet[i].rotation.x=f.pitch
   axis.set(side*.091+shift,.362+lift,.39*f.z-.03*weight).sub(feet[i].position)
   leg.position.copy(feet[i].position).addScaledVector(axis,.5);leg.position.y+=.046
   leg.scale.y=axis.length()-.054
   leg.quaternion.setFromUnitVectors(up,axis.normalize())
   sleeves[i].rotation.set(side*swing*(i?.165:.36)-.094,0,side*(i?.216:.123)+.019*sin(t*2))
   bends[i].value=.19+.14*run+.06*side*swing
   wrist(hands[i],bends[i].value,.023*sin(2*t))
  }
  // The lower folds follow the leading shin without moving the obi or collar.
  const pos=hem.geometry.attributes.position
  for(let j=0;j<pos.count;j++){
   const x=base[j*3],y=base[j*3+1],z=base[j*3+2]
   if(y>.86)continue
   const f=motion.feet[x<0?0:1],w=(1-y/.86)**2
   pos.setXYZ(j,x-shift*w,y+Math.max(0,f.y)*w,z+w*(.71*f.z+.014*sin(t*3+x*18)))
  }
  pos.needsUpdate=true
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
