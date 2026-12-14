import * as T from 'three'

// A tile of smooth, periodic gradients. Separate scales and currents break up the repeats.
function ripples(random){
 const size=256, data=new Uint8Array(size*size*4)
 const field=Array.from({length:64*64},random)
 const at=(x,y)=>field[(x&63)+64*(y&63)]
 const smooth=u=>u*u*(3-2*u)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=x>>2,j=y>>2,u=(x%4)/4,v=(y%4)/4
  const a=at(i,j),b=at(i+1,j),c=at(i,j+1),d=at(i+1,j+1)
  const k=(x+y*size)*4
  data[k]=127+84*6*u*(1-u)*((b-a)*(1-smooth(v))+(d-c)*smooth(v))
  data[k+1]=127+84*6*v*(1-v)*((c-a)*(1-smooth(u))+(d-b)*smooth(u))
  data[k+2]=255*(a+(b-a)*smooth(u)+(c-a+(a-b-c+d)*smooth(u))*smooth(v))
  data[k+3]=255
 }
 const map=new T.DataTexture(data,size,size)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}
function gravel(texture,rand){
 const map=texture(1024,1024,c=>{
  c.fillStyle='#39433c';c.fillRect(0,0,1024,1024)
  const colors=['#827961','#61655e','#988778','#9f9781','#5c6667','#495253','#686253','#a99677']
  for(let i=0;i<9200;i++){
   const x=rand()*1024,y=rand()*1024,r=2+rand()**3*(i<8850?12:38)
   const h=r*(.49+.46*rand()),a=rand()*Math.PI
   const col=colors[Math.floor(rand()*colors.length)]
   for(const dx of [0,x<50?1024:-1024])for(const dy of [0,y<50?1024:-1024]){
    if(x+dx< -r||y+dy< -r||x+dx>1024+r||y+dy>1024+r)continue
    c.save();c.translate(x+dx,y+dy);c.rotate(a)
    c.fillStyle='#10141193';c.beginPath();c.ellipse(1,2,r*1.13,h*1.15,0,0,7);c.fill()
    c.scale(r,h)
    const g=c.createRadialGradient(-.34,-.32,.06,0,0,1)
    g.addColorStop(0,col);g.addColorStop(.52,col);g.addColorStop(1,'#232c2b')
    c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()
   }
  }
  const pixels=c.getImageData(0,0,1024,1024)
  for(let k=0;k<pixels.data.length;k+=4){
   const noise=(rand()-.5)*41
   for(let j=0;j<3;j++)pixels.data[k+j]+=noise
  }
  c.putImageData(pixels,0,0)
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 return map
}
const common=`
 varying vec3 p;
 uniform sampler2D waves;
 uniform float clock,dusk;
 uniform vec3 boat;
 vec2 flow(vec2 p){
  vec2 a=texture2D(waves,p*vec2(.037,.069)+clock*vec2(.012,.002)).rg-.5;
  vec2 b=texture2D(waves,mat2(.71,.7,-.7,.71)*p*.088+clock*vec2(.019,.015)).rg-.5;
  vec2 c=texture2D(waves,p*vec2(.13,.23)+clock*vec2(.049,-.011)).rg-.5;
  return a+.56*b+.28*c;
 }
 float edges(vec2 q){return smoothstep(4.1,8.3,abs(q.y-36.));}
`
const vertexShader=`varying vec3 p;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`
// Tsukimizaka rises from z=22 to 34. Keep the lower bank under the
// upper treads, then taper it back inside the two 9.25 m embankments.
function channel(width,span,rows){
 const xs=[-width/2,-9.2,-7.8,7.8,9.2,width/2]
 const geo=new T.PlaneGeometry(width,span,xs.length-1,rows)
 geo.rotateX(-Math.PI/2)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=xs[i%xs.length],z=pos.getZ(i)
  pos.setX(i,x)
  if(Math.abs(x)<8&&z<0)pos.setZ(i,z*4.55/(span*.5))
 }
 return geo
}

export function riverSurface(world,texture,clock,dusk){
 let seed=859
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const level=4.04,boat=new T.Vector3(500,0,0)
 const bounds=new T.Box3(new T.Vector3(-140,4,27.77),new T.Vector3(140,4.08,44.23))
 const mirror=reflectionPass(world,1,level,bounds)
 const uniforms={waves:{value:ripples(rand)},clock,dusk,boat:{value:boat}}
 // The bed sits below the surface and rises up the two stone banks.
 const bottom=channel(281,17,48)
 const positions=bottom.attributes.position
 for(let i=0;i<positions.count;i++){
  positions.setY(i,-1.42+1.09*T.MathUtils.smoothstep(Math.abs(positions.getZ(i)),3,8.45))
 }
 const bed=new T.Mesh(bottom,new T.ShaderMaterial({
  uniforms:{...uniforms,gravel:{value:gravel(texture,rand)}},vertexShader,
  fragmentShader:common+`
  uniform sampler2D gravel;
  void main(){
   vec3 ray=p-cameraPosition;
   float depth=4.04-p.y;
   vec2 entry=p.xz-ray.xz*depth/max(.1,-ray.y);
   vec2 uv=entry+normalize(ray).xz*.83*depth;
   vec2 n=flow(entry);
   uv+=n*.142;
   float s=texture2D(waves,uv*.012).b;
   vec3 stones=texture2D(gravel,uv*.168+vec2(s*.08)).rgb;
   float sediment=texture2D(waves,uv*.007).b;
   stones=mix(stones,vec3(.075,.083,.065),smoothstep(.42,.91,sediment)*.77);
   float caustic=texture2D(waves,uv*.051+n*.009+vec2(.002*clock,0.)).b;
   float light=1.-smoothstep(.0,.128,abs(caustic-.53));
   vec3 trans=exp(-vec3(2.12,.82,.62)*depth);
   vec3 color=stones*trans*(.78+s*.63+light*.52)+vec3(.002,.041,.051)*(1.-trans);
   color=mix(color,vec3(.005,.033,.042),smoothstep(2.,10.,length(ray))*.88);
   color*=1.-.71*dusk;
   float d=distance(entry,boat.xz);
   color+=vec3(.49,.16,.032)*exp(-2.05*d)*(.46+stones);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`
 }))
 bed.position.set(0,level,36);world.add(bed)
 const water=new T.Mesh(channel(280,16.45,2),new T.ShaderMaterial({
  uniforms:{...uniforms,...mirror.uniforms},
  transparent:true,depthWrite:true,vertexShader,
  fragmentShader:common+`
   uniform sampler2D mirrorMap;
   uniform mat4 projector;
   void main(){
    vec3 eye=cameraPosition-p;
    float range=length(eye);
    vec3 v=eye/range;
    vec2 n=flow(p.xz);
    vec2 q=p.xz-boat.xz;
    float d=length(q);
    float wake=length(vec2(min(q.x,0.),q.y))-.24*max(q.x,0.);
    float arc=sin(34.*wake-clock*4.)*exp(-abs(wake)*3.8-d*.63);
    n+=q/max(.05,d)*(.32*arc+.16*sin(d*25.-clock*3.)*exp(-d*1.28));
    vec3 N=normalize(vec3(n.x*.15,1.,n.y*.18));
    float facing=clamp(dot(normalize(N),v),.0,1.);
    float fresnel=.064+.936*pow(1.-facing,3.8);
    fresnel=mix(fresnel,1.,.21*smoothstep(2.1,9.,range));
    vec4 proj=projector*vec4(p,1.);
    vec2 uv=.5+.5*proj.xy/proj.w;
    float ripple=.74+.26*smoothstep(0.,2.,d);
    vec2 shift=n*ripple*vec2(.041,.082)*(.55+.45*smoothstep(.2,2.,range));
    vec3 reflected=texture2D(mirrorMap,clamp(uv+shift,.002,.998)).rgb;
    vec3 tint=mix(vec3(.008,.05,.068),vec3(.008,.086,.081),edges(p.xz))*(1.-.67*dusk);
    float scatter=.144+.28*(1.-edges(p.xz));
    float bright=smoothstep(.44,.95,reflected.r);
    float reflection=mix(fresnel,1.,.49*bright);
    float alpha=reflection+(1.-reflection)*scatter;
    vec3 radiance=reflected*reflection+tint*(1.-reflection)*scatter;
    radiance+=vec3(.31,.096,.016)*exp(-2.55*d);
    radiance+=vec3(.25,.094,.012)*bright*bright*reflection;
    gl_FragColor=vec4(radiance/max(.001,alpha),alpha);
    #include <colorspace_fragment>
   }`
 }))
 water.position.set(0,level,36);water.renderOrder=-5;world.add(water)
 // Close the open space below the thin stone treads at the river end.
 const footing=new T.Mesh(new T.BoxGeometry(5.8,5.7,2.9),new T.MeshLambertMaterial({color:0x383341}))
 footing.position.set(0,1.46,32.54)
 footing.layers.enable(1);world.add(footing)
 return (renderer,eye,vessel)=>{
  if(vessel.visible)boat.copy(vessel.position)
  else boat.set(500,0,0)
  const distant=!vessel.visible&&Math.abs(eye.position.z-36)>13
  mirror.draw(renderer,eye,clock.value,distant?.1:0)
 }
}

// Only meshes on the water body's reflection layer participate in this pass.
export function reflectionPass(world,layer,level,bounds){
 const target=new T.WebGLRenderTarget(2,2,{colorSpace:T.SRGBColorSpace})
 const mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4()
 mirror.layers.set(layer)
 const direction=new T.Vector3(),size=new T.Vector2(),clip=new T.Plane(),plane=new T.Vector4(),corner=new T.Vector4()
 const up=new T.Vector3(0,1,0),vp=new T.Matrix4(),frustum=new T.Frustum()
 const lastEye=new T.Vector3(1000,1000,1000),lastRotation=new T.Quaternion()
 let lastTime=-1
 function draw(renderer,eye,time,interval){
  eye.updateMatrixWorld()
  vp.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  if(!frustum.setFromProjectionMatrix(vp).intersectsBox(bounds))return
  // Reproject the previous mirror between updates when the viewer is far away.
  if(time-lastTime<interval&&
     lastEye.distanceToSquared(eye.position)<.12&&lastRotation.angleTo(eye.quaternion)<.045)return
  lastEye.copy(eye.position);lastRotation.copy(eye.quaternion);lastTime=time
  renderer.getDrawingBufferSize(size)
  const scale=Math.min(.68,(layer===3?420:640)/Math.max(size.x,size.y))
  target.setSize(Math.max(1,Math.round(size.x*scale)),Math.max(1,Math.round(size.y*scale)))
  mirror.position.copy(eye.position);mirror.position.y=level*2-eye.position.y
  eye.getWorldDirection(direction).reflect(up)
  mirror.up.copy(up).applyQuaternion(eye.quaternion).reflect(up)
  mirror.lookAt(direction.add(mirror.position));mirror.updateMatrixWorld()
  const proj=mirror.projectionMatrix.copy(eye.projectionMatrix),e=proj.elements
  e[0]*=.87;e[5]*=.87
  matrix.multiplyMatrices(proj,mirror.matrixWorldInverse)
  // Oblique near plane excludes submerged piles from the reflection.
  clip.set(up,-level).applyMatrix4(mirror.matrixWorldInverse)
  plane.set(...clip.normal.toArray(),clip.constant)
  corner.set(Math.sign(plane.x)/e[0],Math.sign(plane.y)/e[5],-1,(1+e[10])/e[14])
  plane.multiplyScalar(2/plane.dot(corner))
  e[2]=plane.x;e[6]=plane.y;e[10]=plane.z+1;e[14]=plane.w
  mirror.projectionMatrixInverse.copy(proj).invert()
  const previous=renderer.getRenderTarget()
  renderer.setRenderTarget(target);renderer.render(world,mirror);renderer.setRenderTarget(previous)
 }
 return {draw,uniforms:{mirrorMap:{value:target.texture},projector:{value:matrix}}}
}

export function pondSurface(world){
 const level=12.025
 const bounds=new T.Box3(new T.Vector3(-4.1,12,74.7),new T.Vector3(4.1,12.06,81))
 const mirror=reflectionPass(world,2,level,bounds)
 const uniforms={...mirror.uniforms,clock:{value:0},wave:{value:12},dusk:{value:0}}
 const pool=new T.Mesh(new T.CircleGeometry(1,90),new T.ShaderMaterial({
  uniforms,vertexShader,transparent:true,depthWrite:true,
  fragmentShader:`
   varying vec3 p;
   uniform float clock,wave,dusk;
   uniform sampler2D mirrorMap;
   uniform mat4 projector;
   void main(){
    vec2 q=p.xz-vec2(0.,77.86);
    float r=length(q);
    vec2 breeze=vec2(sin(q.y*14.+clock+sin(q.x*5.)),sin(q.x*7.+.77*clock+sin(q.y*9.)));
    float pulse=exp(-2.9*abs(r-wave));
    float ripple=pulse*sin(23.*(r-wave)+breeze.x*.22);
    vec4 proj=projector*vec4(p,1.);
    vec2 uv=.5+.5*proj.xy/proj.w;
    uv+=.003*breeze+.045*q/max(.01,r)*ripple;
    vec3 image=texture2D(mirrorMap,clamp(uv,.002,.998)).rgb;
    float facing=normalize(cameraPosition-p).y;
    float reflectivity=.19+.75*pow(1.-clamp(facing,0.,1.),2.8);
    reflectivity+=.45*smoothstep(.25,.83,image.g);
    vec3 color=vec3(.006,.051,.056)*(1.-dusk*.66)+image*reflectivity;
    color+=vec3(.076,.22,.165)*max(0.,ripple);
    gl_FragColor=vec4(color,.68+.28*min(1.,reflectivity));
    #include <colorspace_fragment>
   }`
 }))
 pool.rotation.x=-Math.PI/2;pool.scale.set(4.08,3.11,1);pool.position.set(0,level,77.86)
 pool.renderOrder=-5;world.add(pool)
 return {
  tick(t,wave,night){uniforms.clock.value=t;uniforms.wave.value=wave;uniforms.dusk.value=night},
  reflect(renderer,eye){
   pool.visible=eye.position.z>62
   if(pool.visible)mirror.draw(renderer,eye,uniforms.clock.value,1/24)
  }
 }
}
