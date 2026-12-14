import * as T from 'three'
// Body rings, a bifurcated caudal fin and two pectoral fins. Forward is +X.
export function koi(world){
 const vertices=[],indices=[],uv=[]
 const rings=[[.33,.007],[.294,.045],[.22,.079],[.08,.092],[-.056,.076],[-.19,.039],[-.258,.018]]
 for(let j=0;j<rings.length;j++){
  const [x,r]=rings[j]
  for(let k=0;k<=16;k++){
   const a=Math.PI*k/8,i=vertices.length/3
   vertices.push(x,Math.cos(a)*r,.78*Math.sin(a)*r)
   uv.push(j/7,k/16)
   if(k&&j)indices.push(i-18,i-1,i,i-18,i,i-17)
  }
 }
 function fin(points){
  const i=vertices.length/3
  for(const v of points){vertices.push(...v);uv.push(.95,.5)}
  for(let j=2;j<points.length;j++)indices.push(i,i+j-1,i+j)
 }
 for(let s of [-1,1]){
  fin([[-.231,0,0],[-.37,.096*s,.01],[-.35,.053*s,.002],[-.31,0,-.01]])
  fin([[.18,-.01,s*.05],[.093,-.043,.145*s],[.028,-.03,s*.152],[.055,-.018,s*.063]])
 }
 fin([[.1,.086,0],[-.07,.123,0],[-.18,.045,0]])
 const geo=new T.BufferGeometry()
 geo.setIndex(indices);geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const time={value:0}
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time},
  vertexShader:`uniform float time;
   varying vec3 fish;
   varying vec2 st;
   varying float seed;
   void main(){
    seed=float(gl_InstanceID);
    vec3 p=position;
    p.z+=sin(time*(5.+sin(seed))+seed*9.+p.x*9.)*pow(max(.0,.29-p.x),2.)*.31;
    vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
    w.xz+=.009*sin(w.zx*13.+time*2.);
    gl_Position=projectionMatrix*viewMatrix*w;
    fish=position;st=uv;
   }`,
  fragmentShader:`
   varying vec3 fish;
   varying vec2 st;
   varying float seed;
   void main(){
    float spots=sin(31.*fish.x+seed*4.+2.*sin(fish.z*32.))+cos(fish.z*62.-fish.x*6.);
    vec3 pigment=mix(vec3(.55,.51,.385),vec3(.91,.083,.019),smoothstep(.08,.29,spots));
    if(mod(seed,3.)<.2)pigment*=vec3(.98,.48,.13);
    if(distance(vec3(fish.xy,abs(fish.z)),vec3(.256,.027,.041))<.013)pigment=vec3(.009);
    float scales=sin(189.*st.x+sin(st.y*62.))*sin(st.y*64.);
    gl_FragColor=vec4((.68+.09*scales+fish.y*2.)*pigment+vec3(.003,.035,.052),1.);
    #include <colorspace_fragment>
   }`
 })
 const group=new T.InstancedMesh(geo,mat,12),tmp=new T.Object3D()
 group.frustumCulled=false;world.add(group)
 return t=>{
  time.value=t
  for(let i=0;i<12;i++){
   const a=t*(.093+.008*(i%4))+i*2.4
   const x=-23-12*Math.floor(i/4)+4.35*Math.sin(a)
   const z=29.77+.91*Math.cos(a)+.24*Math.sin(i*45)
   tmp.position.set(x,3.76+.072*Math.sin(a*3+i),z)
   tmp.rotation.set(.07*Math.sin(t+i),Math.atan2(.91*Math.sin(a),4.35*Math.cos(a)),0)
   tmp.scale.setScalar(.61+(i%4)*.122)
   tmp.updateMatrix();group.setMatrixAt(i,tmp.matrix)
  }
  group.instanceMatrix.needsUpdate=true
 }
}
