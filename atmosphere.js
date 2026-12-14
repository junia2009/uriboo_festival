import * as T from 'three'

// Periodic turbulence shared by mist, cloud strata, wet rock and timber.
let seed=113
const rand=()=> (seed=seed*16807%2147483647)/2147483647
export const clock={value:0},dusk={value:0}
const bytes=new Uint8Array(256*256*4)
for(let i=0;i<bytes.length;i++)bytes[i]=rand()*256
export const field=new T.DataTexture(bytes,256,256)
field.wrapS=field.wrapT=T.RepeatWrapping
field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true

export function horizon(world){
 const sky=new T.Mesh(new T.SphereGeometry(208,60,40),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{field:{value:field},clock,dusk},
  vertexShader:`varying vec3 dir;
   void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;
  uniform sampler2D field;
  uniform float clock,dusk;
  float clouds(vec2 p){
   vec4 a=texture2D(field,p*.0039);
   mat2 r=mat2(1.69,1.22,-1.22,1.69);
   p=r*p;float f=.49*a.r+.26*texture2D(field,p*.0039).g;
   p=r*p;f+=.14*texture2D(field,p*.0039).b;
   p=r*p;f+=.073*texture2D(field,p*.0039).a;
   return f+.037*texture2D(field,r*p*.0039).r;
  }
  void main(){
   vec3 d=normalize(dir);
   float y=max(.0,d.y);
   vec3 sun=normalize(vec3(-1.,.148,-.33));
   float h=length(d-sun);
   vec3 col=mix(vec3(1.,.366,.152),vec3(.47,.115,.178),smoothstep(.035,.21,y));
   col=mix(col,vec3(.062,.077,.218),smoothstep(.14,.42,y));
   col=mix(col,vec3(.009,.019,.076),smoothstep(.35,.88,y));
   col+=vec3(.74,.31,.07)*exp(-3.9*h);
   vec3 dark=mix(vec3(.074,.064,.158),vec3(.002,.006,.032),smoothstep(.01,.47,y));
   col=mix(col,dark,dusk);
   vec2 uv=d.xz/(y+.045)*vec2(1.55,2.8)+vec2(clock*.026,0.);
   float n=clouds(uv);
   float veil=smoothstep(.47,.67,n)*smoothstep(.015,.12,y);
   float silver=smoothstep(.47,.59,n)*(1.-smoothstep(.52,.67,n));
   vec3 cloud=mix(vec3(.21,.074,.136),vec3(.035,.041,.109),smoothstep(.1,.42,y));
   cloud=mix(cloud,vec3(.016,.022,.065),dusk);
   col=mix(col,cloud,.81*veil);
   col+=silver*vec3(.52,.15,.05)*exp(-4.*y)*(1.-dusk);
   col+=vec3(1.,.64,.26)*(1.-dusk)*(1.-veil)*(.34*exp(-15.*h)+1.-smoothstep(.026,.028,h));
   vec2 stars=d.xz/(y+1.)*210.;
   vec4 rnd=texture2D(field,(floor(stars)+.5)/256.);
   float glint=smoothstep(.979,1.,rnd.r)*exp(-110.*dot(fract(stars)-.5,fract(stars)-.5));
   col+=glint*vec3(.76,.81,1.)*(.83+.17*sin(clock*1.7+rnd.b*61.))*smoothstep(.12,.48,y)*(.24+dusk)*(1.-veil);
   vec3 m=d-normalize(vec3(-.23,.24+.065*dusk,-1.));
   float r=length(m);
   col+=vec3(1.,.78,.5)*(.6+.5*dusk)*(1.-veil*.68)*(.42*exp(-23.*r)+
     (1.-smoothstep(.031,.032,r))*(1.02+.34*clouds(m.xy*240.)));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 }))
 sky.renderOrder=-20;world.add(sky)
 // Independent ridgelines with real parallax, rim trees and atmospheric extinction.
 for(let j=0;j<3;j++){
  const n=1536,g=new T.PlaneGeometry(1,1,n,5),p=g.attributes.position
  for(let i=0;i<=n;i++){
   const a=i/n*Math.PI*2
   const peak=16+j*4+5*Math.sin(a*6+j)+2*Math.sin(15*a+5*j)+1.1*Math.sin(42*a)+.5*Math.cos(131*a)+rand()*.85
   for(let k=0;k<=5;k++){
    const radius=119+16*j-6*k+3*Math.sin(29*a)
    p.setX(k*(n+1)+i,Math.sin(a)*radius)
    p.setY(k*(n+1)+i,peak-(peak+8)*k/5)
    p.setZ(k*(n+1)+i,Math.cos(a)*radius)
   }
  }
  const ridge=new T.Mesh(g,new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{dusk,id:{value:j}},
   vertexShader:`varying float altitude;void main(){altitude=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying float altitude; uniform float id,dusk;
    void main(){
     float haze=.12+id*.29+.23*(1.-smoothstep(1.,24.,altitude));
     vec3 rgb=mix(vec3(.051,.042,.109),vec3(.67,.19,.217),haze);
     gl_FragColor=vec4(mix(rgb,vec3(.012,.018,.061)+.04*haze,dusk),1.);
     #include <colorspace_fragment>
    }`
  }))
  ridge.layers.enable(1);ridge.layers.enable(2);world.add(ridge)
 }
 return sky
}

// Each crown consists of bent sprays, with separately folded lanceolate leaves.
export function foliage(){
 const pos=[],tint=[]
 function vertex(x,y,z,c){pos.push(x,y,z);tint.push(c*.82,c,c*.87)}
 for(let j=0;j<58;j++){
  const a=j*2.39996,r=Math.sqrt(rand()),x=r*Math.sin(a),z=r*Math.cos(a)
  const y=(rand()-.43)*1.25*Math.sqrt(1-r*r)
  const w=.045+.067*rand(),l=.14+rand()*.24,dx=Math.sin(a)*l,dz=Math.cos(a)*l
  const u=Math.cos(a)*w,v=-Math.sin(a)*w,h=(rand()-.48)*.35
  const c=.59+.42*rand()+.43*y
  for(let s of [-1,1]){
   vertex(x,y,z,c*.52);vertex(x+.48*dx+s*u,y+h*.6+.048,z+.48*dz+s*v,c)
   vertex(x+dx,y+h,z+dz,c*1.3)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3));g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,emissive:0x06100e})
 m.onBeforeCompile=s=>{
  s.uniforms.wind=clock
  s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float gust=sin(anchor.x*.7+anchor.z*.33+wind*1.57);
   transformed.x+=.052*gust+.023*sin(wind*3.8+anchor.y+position.x*4.);
   transformed.y+=.033*sin(anchor.z+wind*2.3+position.z*4.);
  `)
 }
 return [g,m]
}
