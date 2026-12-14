import * as T from 'three'
const {sin,cos,PI}=Math
const V=T.Vector3

// Sweep oval cross-sections along the finger bones. Mirror the path, keeping
// outward winding on both hands (negative instance scales invert the normals).
export function palm(side,grip=false,front=1){
 const p=[],idx=[],colors=[]
 function sweep(path,n){
  const spine=path.map(([x,y,z])=>new V(x*side,y,z*front).multiplyScalar(.001))
  for(let i=0;i<path.length;i++){
   const tangent=spine[Math.min(i+1,path.length-1)].clone().sub(spine[Math.max(0,i-1)]).normalize()
   const u=new V().crossVectors(tangent,new V(0,0,1)).normalize()
   const v=new V().crossVectors(tangent,u)
   const [,,,width,depth,tone=1]=path[i]
   const start=p.length/3
   for(let j=0;j<n;j++){
    const a=2*PI*j/n
    const q=spine[i].clone().addScaledVector(u,.001*width*cos(a)).addScaledVector(v,.001*depth*sin(a))
    p.push(q.x,q.y,q.z)
    colors.push(tone,tone*.97,tone*.93)
    if(i){
     const b=start+j,c=start+(j+1)%n
     idx.push(b-n,c-n,b,b,c-n,c)
    }
   }
  }
 }
 sweep([[0,31,0,23,29,.67],[0,4,0,20,28,.8],[0,-16,1,21,36],[-2,-37,0,17,37],[-4,-48,0,13,33,.94],[-6,-53,0,1,1,.78]],16)
 for(let j=0;j<4;j++){
  const z=25-j*16.8,h=[51,56,52,42][j],r=8.6-j*.38
  const path=[[-1,-36,z,10,r,.88],[-1,-46,z,9,r]]
  let x=-1,y=-46
  for(const [portion,angle,width] of [[.41,.15,1],[.1,.38,.94],[.24,.55,.85],[.16,.85,.77],[.09,.91,.16]]){
   const a=angle*(grip?3.36:1+j*.17)
   x-=h*portion*sin(a);y-=h*portion*cos(a)
   path.push([x,y,z+.022*(y+46)*(j-1.5),r*width,r*width,width===.94?.82:1])
  }
  sweep(path,9)
 }
 sweep([[-2,0,19,14,12],[-12,-17,26,15,13],[-23,-29,32,12,11],[-31,-40,grip?22:36,10,10],[-34,-50,grip?11:35,8,9],[-34,-54,grip?7:33,1,1]],10)
 const g=new T.BufferGeometry()
 for(const [key,data] of [['position',p],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

// Two damped modes per hem. Resolve the spring in small steps so a slow frame
// cannot explode. The displacement travels down from the knee to the selvedge.
export function flutter(out,g,t,dt){
 const v=out.velocity??=new T.Vector2()
 const lag=out.lag??=new T.Vector2()
 const wind=.012*sin(2.31*t)+.006*sin(4.37*t)
 for(let left=Math.min(dt,.12);left>0;left-=1/120){
  const h=Math.min(left,1/120)
  for(let i=0;i<2;i++){
   const target=g.feet[i].z*.84+wind
   const d=lag.getComponent(i),speed=v.getComponent(i)
   const next=speed+h*(195*(target-d)-17*speed)
   v.setComponent(i,next)
   lag.setComponent(i,d+h*next)
  }
 }
 // Contact limits lag, including the instant the shin reverses direction.
 for(let i=0;i<2;i++){
  const shin=g.feet[i].z
  out.setComponent(i,shin+T.MathUtils.clamp(lag.getComponent(i)-shin,-.032,.032))
 }
 out.z=Math.max(0,g.feet[0].y)
 out.w=Math.max(0,g.feet[1].y)
}
export function cotton(base,solo){
 const m=base.clone()
 m.customProgramCacheKey=()=>solo?'soloCotton':'streetCotton'
 m.onBeforeCompile=s=>{
  if(solo)s.uniforms.folds={value:solo}
  s.vertexShader=(solo?'uniform':'attribute')+' vec4 folds;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float footMix=smoothstep(-.060,.060,position.x);
    float offset=mix(folds.x,folds.y,footMix);
    float lift=mix(folds.z,folds.w,footMix);
    float loose=1.-smoothstep(.12,.845,position.y);
    float ridge=sin(32.*position.x+16.*position.y+offset*8.);
    // Push the outer panel over the calf, leaving enough width at the seam.
    float calf=1.-smoothstep(.11,.56,position.y);
    float reach=mix(min(folds.x,folds.y),max(folds.x,folds.y),smoothstep(-.09,.09,position.z));
    transformed.z+=calf*(.58*offset+.42*reach)+loose*(.038*offset+.006*ridge);
    transformed.y+=loose*(.78*lift+.048*abs(ridge*offset));
    transformed.x*=1.+loose*(.042*ridge+.12*abs(folds.y-folds.x));
  `).replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    float lean=mix(folds.x,folds.y,smoothstep(-.060,.060,position.x));
    objectNormal.y+=normal.z*lean*1.6*(1.-smoothstep(.3,.85,position.y));
    objectNormal.x-=normal.z*(folds.y-folds.x)*3.*(1.-smoothstep(.01,.06,abs(position.x)))*(1.-smoothstep(.12,.85,position.y));
  `)
 }
 return m
}

// Pleated brocade loops: a flattened, gathered tube with a rolled gold edge.
export function brocade(side){
 const p=[],idx=[],color=[]
 for(let i=0;i<=24;i++)for(let j=0;j<=36;j++){
  const t=i/24,a=2*PI*j/36,n=p.length/3
  const seam=i===22||i===23
  const r=.024+.079*sin(1.81*t),fold=sin(10*a+3*t)
  p.push(side*(.012+.199*t+.012*sin(a*3)*t),.014+.048*t+r*cos(a),.035*t+(.023+.026*t)*sin(a)+.012*fold)
  const light=(.67+.3*t+.095*fold)
  color.push(...(seam?[1,.53,.112]:[light,.029*light,.057*light]))
  if(i*j)idx.push(n-38,n-37,n,n-38,n,n-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

// Bias-cut tails: fold lines spread from the knot to a double woven stripe.
export function ribbon(side){
 const g=new T.PlaneGeometry(1,1,20,28)
 const pos=g.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i),t=.5-pos.getY(i)
  const stripe=t===25/28||t===23/28
  const wave=sin(12*u+t*3)
  pos.setXYZ(i,side*(.021+t*.074+u*(.064+.087*t)),1.009-t*.235+u*.032*t+.008*wave*t,.198+.024*t+.012*wave+.007*cos(23*u))
  colors.push(...(stripe?[1,.58,.126]:[.52+.09*wave,.011,.038]))
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 return g
}

export function cord(){
 const points=[]
 for(let i=0;i<180;i++){
  const a=i*PI/90,r=.041+.023*cos(5*a)
  points.push(new V(r*cos(a),r*sin(a),.01*sin(10*a)))
 }
 return new T.TubeGeometry(new T.CatmullRomCurve3(points,true),180,.006,7,true)
}
