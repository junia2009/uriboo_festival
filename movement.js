import * as T from 'three'
import {stairs} from './route'
const {sin,cos,PI,abs,hypot,exp}=Math
const clamp=T.MathUtils.clamp
export const approach=(a,b,rate,dt)=>a+(b-a)*(1-exp(-rate*dt))
const wrap=a=>Math.atan2(sin(a),cos(a))
// Three physical treads per metre in art/hill.py. Keep the camera on the
// continuous ramp; sample individual stone tops for sandals only.
export function ground(x,z){
 if(abs(x)>=19.36)return 6
 const rise=start=>clamp(Math.ceil((z-start)*3),0,36)/6
 return rise(22)+rise(38)
}
export function gait(seed=0){
 const foot=()=>({x:0,y:0,z:0,pitch:0,stance:false,wx:0,wz:0,wy:0})
 return {feet:[foot(),foot()],phase:seed%1,weight:0,run:0,lift:0,shift:0,swing:0,land:false}
}
// Coordinates are returned in the actor's own space. The traveler faces -Z,
// the crowd faces +Z. Store the contact in world coordinates through a turn.
export function advance(g,p,yaw,scale,forward,dt,halfStance=.088){
 const first=g.x===undefined
 const dx=first?0:p.x-g.x,dz=first?0:p.z-g.z
 const distance=hypot(dx,dz),reset=first||distance>Math.max(.8,dt*7)
 const speed=dt>0&&!reset?distance/dt:0
 const pivot=reset?0:abs(wrap(yaw-g.yaw))
 const hill=stairs(p.z,p.x),stride=hill?(speed>1.85?2:1)/3:clamp(.312*scale+speed*.108,.31,.88)
 const active=speed>.045||pivot>.008
 const before=g.phase
 g.phase=(before+(reset?0:(distance+.134*pivot)/(2*stride)))%1
 g.weight=reset?0:approach(g.weight,active?1:0,active?22:13,dt)
 g.run=approach(g.run,T.MathUtils.smoothstep(speed,2.95,4.6),10,dt)
 g.land=false
 const c=cos(yaw),s=sin(yaw)
 const stanceTime=.56-.17*g.run
 for(let i=0;i<2;i++){
  const f=g.feet[i],side=i?1:-1,u=(g.phase+i*.5)%1
  const swing=clamp((u-stanceTime)/(1-stanceTime),0,1)
  const rise=sin(PI*swing)
  const sideOffset=side*halfStance*scale
  const reach=stride*stanceTime
  const lead=u<stanceTime?reach-2*stride*u:-reach*cos(PI*swing)
  const local=forward*lead*g.weight
  const x=p.x+c*sideOffset+s*local,z=p.z-s*sideOffset+c*local
  const stance=u<stanceTime&&active&&!reset
  if(stance&&!f.stance&&g.weight>.3)g.land=true
  if(!stance||!f.stance||hypot(f.wx-x,f.wz-z)>.23){
   const relax=reset||active?1:1-exp(-16*dt)
   f.wx+=(x-f.wx)*relax;f.wz+=(z-f.wz)*relax
   f.wy=ground(f.wx,f.wz)
  }
  f.stance=stance
  f.x=((f.wx-p.x)*c-(f.wz-p.z)*s)/scale
  f.z=((f.wx-p.x)*s+(f.wz-p.z)*c)/scale
  f.y=(f.wy-p.y)/scale+rise*(hill?.168:.084+.11*g.run)*g.weight
  f.pitch=forward*(.33*sin(2*PI*swing)+.085*rise)*g.weight
 }
 g.swing=cos(2*PI*g.phase)*g.weight
 g.shift=-.025*sin(2*PI*g.phase)*g.weight
 g.lift=(.013+.017*g.run)*(1-cos(4*PI*g.phase))*g.weight+(hill?.075:0)
 g.x=p.x;g.z=p.z;g.yaw=yaw
 return g
}

// One continuous sleeve. The forearm bends around the same pivot as the hand.
// Weight the fabric across the elbow instead of separating it at the joint.
export function sleeveMesh(){
 const profile=[[.069,-.484],[.081,-.478],[.089,-.462],[.086,-.432],[.086,-.38],
  [.088,-.32],[.087,-.29],[.085,-.265],[.082,-.243],[.082,-.213],[.087,-.175],
  [.091,-.132],[.094,-.08],[.094,-.035],[.087,0],[.071,.031],[.042,.055],[.001,.061]]
 const g=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),28)
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),a=Math.atan2(z,x)
  const cuff=T.MathUtils.smoothstep(-y,.1,.48)
  const folds=1+.048*sin(7*a+5*y)+.021*cos(12*a-8*y)
  pos.setXYZ(i,x*folds,y+.004*sin(a*6)*cuff,z*folds*(1.05+cuff*.49)-.016*cuff)
 }
 g.computeVertexNormals()
 return g
}
export function sleeveMaterial(base,bend){
 const m=base.clone()
 m.side=T.DoubleSide
 m.customProgramCacheKey=()=>bend?'sleeveSolo':'sleeveCrowd'
 m.onBeforeCompile=s=>{
  if(bend)s.uniforms.elbow=bend
  s.vertexShader=(bend?'uniform float elbow;':'attribute float elbow;')+`
   mat2 elbowTurn(float y){
    float a=elbow*(1.-smoothstep(-.34,-.174,y));
    return mat2(cos(a),sin(a),-sin(a),cos(a));
   }
  `+s.vertexShader.replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    objectNormal.yz=elbowTurn(position.y)*objectNormal.yz;
  `).replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed.yz=elbowTurn(position.y)*(position.yz+vec2(.26,0.))-vec2(.26,0.);
    transformed.x*=1.+.08*abs(elbow)*exp(-800.*pow(abs(position.y+.26),2.));
  `)
 }
 return m
}
export function wrist(hand,bend,roll){
 hand.position.set(0,-.26-.235*cos(bend),-.235*sin(bend))
 hand.rotation.set(bend+roll,0,.32*roll)
}
