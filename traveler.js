import * as T from 'three'
const {sin,cos,PI}=Math
export function traveler(world,texture,shadow,faces){
 const root=new T.Group(),body=new T.Group(),head=new T.Group(),feet=[],sleeves=[]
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
  const arm=new T.Group();body.add(arm);sleeves.push(arm);arm.position.set(k*.203,1.337,0)
  const sleeve=profile(arm,cloth,0,[[.10,-.475],[.107,-.461],[.10,-.25],[.083,-.064],[.068,-.005],[0,.018]],1.39,.042)
  sleeve.rotation.z=k*.15
  ball(arm,skin,k*.067,-.493,-.052,.047,.075,.045)
  const foot=new T.Group();root.add(foot);feet.push(foot);foot.position.set(k*.096,.4,0)
  ball(foot,skin,0,-.222,0,.05,.157,.057)
  ball(foot,skin,0,-.322,-.037,.061,.036,.117)
  part(foot,box,0x532925,0,-.36,-.028,.135,.048,.25)
  part(foot,box,obi,0,-.291,-.067,.13,.017,.023)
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
 const lantern=new T.Group();sleeves[1].add(lantern);lantern.position.set(.068,-.492,-.061)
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
 let phase=0,amount=0
 return {root,update(t,dt,speed,heading,sloped){
  phase+=dt*speed*4.34
  amount+=((speed>.1?1:0)-amount)*Math.min(dt*12,1)
  const stride=sin(phase)*amount
  root.rotation.y+=Math.atan2(sin(heading-root.rotation.y),cos(heading-root.rotation.y))*(1-Math.exp(-dt*13))
  body.position.y=.027*Math.abs(stride)+.005*sin(t*2);body.rotation.y=stride*.118
  body.rotation.x=-.028*speed;head.rotation.y=-stride*.15+.09*sin(.96*t)
  hem.rotation.z=stride*.037
  sub.rotation.x=-PI/2+(sloped?-.464:0)
  for(let i=0;i<2;i++){
   const m=i?1:-1;feet[i].rotation.x=m*stride*.46
   feet[i].position.y=.4+amount*Math.max(0,m*cos(phase))*.081
   sleeves[i].rotation.x=.13-m*stride*(i?.19:.43)
   sleeves[i].rotation.z=m*(.08+.03*sin(t*2))
  }
  lantern.rotation.x=-.14+.31*amount*sin(phase-.6)+.04*sin(t*2)
  lantern.rotation.z=.06*sin(phase)-.06
 }}
}
