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
   vec3 col=mix(vec3(1.,.438,.165),vec3(.178,.159,.194),smoothstep(.005,.176,y));
   col=mix(col,vec3(.023,.061,.143),smoothstep(.14,.42,y));
   col=mix(col,vec3(.004,.015,.044),smoothstep(.35,.88,y));
   col+=vec3(.74,.31,.07)*exp(-3.9*h);
   vec3 dark=mix(vec3(.074,.064,.158),vec3(.002,.006,.032),smoothstep(.01,.47,y));
   col=mix(col,dark,dusk);
   vec2 uv=d.xz/(y+.045)*vec2(1.55,2.8)+vec2(clock*.026,0.);
   float n=clouds(uv);
   float veil=smoothstep(.47,.67,n)*smoothstep(.015,.12,y);
   float silver=smoothstep(.47,.59,n)*(1.-smoothstep(.52,.67,n));
   vec3 cloud=mix(vec3(.132,.111,.132),vec3(.021,.045,.081),smoothstep(.1,.42,y));
   cloud=mix(cloud,vec3(.016,.022,.065),dusk);
   col=mix(col,cloud,.81*veil);
   col+=silver*vec3(.37,.19,.086)*exp(-4.*y)*(1.-dusk);
   col+=vec3(1.,.64,.26)*(1.-dusk)*(1.-veil)*(.34*exp(-15.*h)+1.-smoothstep(.026,.028,h));
   vec2 stars=d.xz/(y+1.)*210.;
   vec4 rnd=texture2D(field,(floor(stars)+.5)/256.);
   float glint=smoothstep(.979,1.,rnd.r)*exp(-110.*dot(fract(stars)-.5,fract(stars)-.5));
   col+=glint*vec3(.76,.81,1.)*(.83+.17*sin(clock*1.7+rnd.b*61.))*smoothstep(.12,.48,y)*(.24+dusk)*(1.-veil);
   vec3 m=d-normalize(vec3(-.235,.238+.065*dusk,-1.));
   float r=length(m);
   col+=vec3(.96,.863,.659)*(.6+.5*dusk)*(1.-veil*.68)*(.24*exp(-17.*r)+.42*exp(-55.*r)+
     (1.-smoothstep(.022,.023,r))*(.68+.83*clouds(m.xy*245.)));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 }))
 sky.renderOrder=-20;world.add(sky)
 // Folded mountain faces. The same ravine runs from ridge to foothill,
 // broadening as it descends. World-space noise breaks up distant rock.
 for(let j=0;j<3;j++){
  const n=544,rows=27,g=new T.PlaneGeometry(1,1,n,rows),p=g.attributes.position
  for(let i=0;i<=n;i++){
   const a=i/n*Math.PI*2
   const gap=Math.exp(-((a-3.14)**2)/.13)
   const h=13+j*4+4*Math.sin(a*6+j)+2*Math.sin(15*a+5*j)+Math.sin(42*a)+.52*Math.cos(131*a)
   for(let k=0;k<=rows;k++){
    const t=k/rows,b=a+.036*t*Math.sin(a*21+j)
    const folds=Math.sin(51*b)+.59*Math.sin(109*b+4*t)+.28*Math.sin(176*b+t)
    const radius=96+21*j-31*t+(1.5+3*t)*folds+4*Math.sin(14*b+j)
    const peak=h*(1-.45*gap)+1.45*folds+.38*Math.sin(234*b)
    p.setXYZ(k*(n+1)+i,Math.sin(a)*radius,(peak+8)*(1-t)-8,Math.cos(a)*radius)
   }
  }
  g.computeVertexNormals()
  const ridge=new T.Mesh(g,new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{dusk,id:{value:j},field:{value:field},clock},
   vertexShader:`varying vec3 rock,N;void main(){
    rock=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 rock,N; uniform float id,dusk,clock;uniform sampler2D field;
    void main(){
     vec2 uv=vec2(rock.x+.37*rock.z,rock.y+.14*rock.x);
     float stratum=texture2D(field,uv*.002).r+.45*texture2D(field,uv*.006).g;
     vec3 n=normalize(N);
     if(n.y<0.)n=-n;
     float lit=smoothstep(.04,.85,dot(n,normalize(vec3(-.92,.47,.12)))+.22*(stratum-.7));
     float altitude=rock.y+stratum*4.;
     float snow=smoothstep(39.,48.,altitude+5.*n.y)*smoothstep(.1,.66,n.y+.27*stratum);
     vec3 shade=mix(vec3(.009,.022,.037),vec3(.13,.177,.24),snow);
     vec3 sun=mix(vec3(.078,.077,.083),vec3(.86,.51,.285),snow);
     vec3 rgb=mix(shade,sun,lit)*(.73+.36*stratum);
     float vapour=texture2D(field,uv*vec2(.001,.005)+vec2(.00023*clock,0.)).b;
     float fog=.06+.094*id+.42*exp(-.11*max(0.,rock.y-3.-vapour*7.));
     vec3 air=mix(vec3(.285,.23,.207),vec3(.15,.206,.31),smoothstep(9.,30.,rock.y));
     rgb=mix(rgb,air,fog);
     gl_FragColor=vec4(mix(rgb,rgb*vec3(.095,.155,.295),dusk),1.);
     #include <colorspace_fragment>
    }`
  }))
  ridge.layers.enable(1);ridge.layers.enable(2);world.add(ridge)
 }
 // A separate volcanic massif; radial gullies fan out toward the skirt.
 const slices=208,rings=58
 const mountain=new T.PlaneGeometry(1,1,slices,rings)
 const pos=mountain.attributes.position
 for(let j=0;j<=rings;j++)for(let i=0;i<=slices;i++){
  const a=i*2*Math.PI/slices,t=j/rings
  const b=a+.31*t+.039*Math.sin(8*a+25*t)+.012*Math.cos(48*a+30*t)
  const r=t*71
  const cuts=Math.sin(b*17)+.63*Math.cos(b*39+2*t)+.3*Math.sin(72*a+12*t)+.19*Math.cos(93*a-19*t)
  const erosion=.45*Math.sin(5*a)+.7*Math.sin(9*b)+cuts
  const h=43.5*(1-t)**2.04-1.4+erosion*Math.min(1,t*17)*(1-t)*.94+.24*Math.sin(17*a+54*t)*Math.min(1,20*t)
  const lip=39.45+.37*Math.sin(6*a)+.25*Math.sin(13*a)
  pos.setXYZ(j*(slices+1)+i,-.5+r*Math.sin(a),Math.min(h,lip),-104+r*Math.cos(a))
 }
 mountain.computeVertexNormals()
 const massif=new T.Mesh(mountain,new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{field:{value:field},clock,dusk},
  vertexShader:`varying vec3 P,N;
   void main(){P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,
  fragmentShader:`uniform sampler2D field;uniform float clock,dusk;varying vec3 P,N;
   void main(){
    vec3 n=normalize(N);if(n.y<0.)n=-n;
    vec2 uv=P.xy+vec2(.41,.18)*P.z;
    float f=texture2D(field,uv*.0024).x+.45*texture2D(field,uv*.0065).y;
    vec3 radial=normalize(vec3(P.x+.5,0.,P.z+104.));
    float sun=smoothstep(-.18,.84,dot(mix(n,radial,.43),normalize(vec3(-1.,.21,.04)))+.43*(f-.72));
    float frost=smoothstep(34.,42.,P.y+3.8*f+2.*n.y);
    vec3 stone=mix(vec3(.036,.053,.088),vec3(.26,.31,.39),frost);
    vec3 tint=mix(vec3(.145,.111,.104),vec3(.78,.46,.25),frost);
    vec3 c=mix(stone,tint,sun)*(.78+.24*f);
    float vapor=texture2D(field,uv*vec2(.00054,.0035)+vec2(clock*.00015,0.)).b;
    float wisp=texture2D(field,vec2(P.x*.00073+clock*.00019,P.y*.006)).r;
    float cloud=smoothstep(.42,.81,wisp+.24*vapor)*exp(-.084*pow(abs(P.y-24.),2.));
    c=mix(c,vec3(.32,.264,.266),.126+.64*(1.-smoothstep(9.,34.,P.y-5.*vapor)));
    c=mix(c,vec3(.435,.32,.281),.55*cloud);
    gl_FragColor=vec4(mix(c,c*vec3(.092,.154,.288),dusk),1.);
    #include <colorspace_fragment>
   }`
 }))
 massif.layers.enable(1);massif.layers.enable(2);world.add(massif)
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
