import * as T from 'three'
import {field,dusk,clock} from './atmosphere'
import {reflectionPass} from './water'

// Oblique reflection of the town in thin irregular films of water.
export function rain(world,stone){
 const mirror=reflectionPass(world,3,.006,new T.Box3(new T.Vector3(-6,0,-31),new T.Vector3(6,.02,22)))
 const mat=new T.ShaderMaterial({
  uniforms:{...mirror.uniforms,noiseMap:{value:field},stone:{value:stone},dusk},
  vertexShader:`varying vec3 p;
  void main(){p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`
   varying vec3 p;
   uniform sampler2D noiseMap,mirrorMap,stone;
   uniform mat4 projector;
   uniform float dusk;
   void main(){
    vec2 q=p.xz;
    vec3 V=cameraPosition-p;
    float dist=length(V);
    vec3 n=texture2D(noiseMap,q*.013).rgb;
    vec3 fine=texture2D(noiseMap,q*.19).rgb;
    vec2 st=q*vec2(1.6,3.2)+.044*(n.xy-.5);
    st.x+=.5*mod(floor(st.y),2.);
    vec2 tile=floor(st);
    vec2 edge=.5-abs(fract(st)-.5);
    float bevel=smoothstep(.005,.062,min(edge.x*2.,edge.y));
    float fill=mix(bevel,.94,smoothstep(7.,18.,dist));
    float pool=smoothstep(.34,.63,.71*texture2D(noiseMap,q*.0034).r+.23*n.g+.12*fine.g);
    float wet=mix(.13,.84,pool)*fill;
    vec3 slab=texture2D(stone,q*.2).rgb;
    vec4 clip=projector*vec4(p,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec2 slope=(n.xy-.5)*.009+(fine.xy-.5)*.018;
    uv+=slope*(1.24-pool*.8)+(texture2D(noiseMap,tile*.143).xz-.5)*.007;
    float rough=.0017+.006*(1.-pool);
    vec3 bounce=texture2D(mirrorMap,uv).rgb*.4;
    for(int j=0;j<3;j++){
     vec2 off=vec2(.12,1.)*(float(j)+1.)*rough;
     bounce+=.1*(texture2D(mirrorMap,uv+off).rgb+texture2D(mirrorMap,uv-off).rgb);
    }
    float fresnel=.094+.73*pow(1.-clamp(V.y/dist,0.,1.),3.);
    vec3 base=(slab+.018)*vec3(.92,.91,1.17)*(.57+.75*n.b)*(.34+.66*fill)*(1.-.48*dusk);
    vec2 lamp=vec2(abs(q.x)-2.54,mod(q.y+3.,6.)-3.);
    float attenuation=1./(1.2+dot(lamp,lamp));
    base+=vec3(.178,.052,.014)*attenuation*fill*(.3+fine.b);
    vec3 color=base*(1.-wet*.59)+bounce*wet*fresnel;
    color=mix(color,mix(vec3(.21,.119,.193),vec3(.024,.028,.081),dusk),1.-exp(-dist*dist*.000115));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(new T.PlaneGeometry(15,75),mat)
 mesh.rotation.x=-Math.PI/2;mesh.position.set(0,.006,-5);world.add(mesh)
 return (renderer,eye,t)=>{
  if(Math.abs(eye.position.x)<19)mirror.draw(renderer,eye,t,.072)
 }
}

// Fine material structure uses local coordinates, light falloff uses world space.
export function patina(m,name,object){
 const wood=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(name)
 const lamp=/Washi|Beni$|Shoji/.test(name)
 const stone=/Granite|Andesite|Ibushi|Kawara|Slope/.test(name)
 const fabric=/Noren|Aizome|Akane/.test(name)
 if(!(wood||lamp||stone||fabric))return
 const swing=object.startsWith('Chochin')
 m.customProgramCacheKey=()=>[wood,lamp,stone,fabric,swing].join('-')
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{noiseMap:{value:field},clock,dusk})
  s.vertexShader='varying vec3 wp,localP; uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec3 center=instanceMatrix[3].xyz;
   float wind=sin(clock*1.3+center.z*.4+center.x*.69)+.4*sin(clock*2.3+center.x);
   ${swing?'transformed.x+=wind*.058*(.44-position.y);':''}
   ${fabric?'transformed.z+=sin(position.x*5.+clock*2.+center.z)*.017*wind;':''}
   localP=position;
   wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 wp,localP;uniform sampler2D noiseMap;uniform float dusk,clock;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 u=vec2(localP.x+localP.z*.61,localP.y+localP.z*.87)+floor(wp.xz*.001+.5);
   vec3 n=texture2D(noiseMap,u*.042).rgb;
   vec3 f=texture2D(noiseMap,u*.38).rgb;
   ${wood?`
    float phase=u.y*380.+15.*n.x+3.*f.x;
    float grain=.83+.17*sin(phase)+.09*sin(phase*3.)+.24*(f.z-.5);
    diffuseColor.rgb*=grain*(.72+.54*n.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.127,.073),.32*smoothstep(.69,.93,n.g*.6+f.r*.4));
   `:''}
   ${stone?'diffuseColor.rgb*=.57+.48*n.r+.32*f.b;':''}
   ${fabric?'diffuseColor.rgb*=.85+.22*f.g+.065*sin(u.x*620.);':''}
  `).replace('#include <opaque_fragment>',`
   ${lamp?`
    float paper=.82+.15*f.x+.11*n.y;
    float pulse=.97+.024*sin(clock*3.+wp.x)+.015*sin(clock*6.+wp.z);
    outgoingLight*=paper*pulse*vec3(.91,.76,.62);
    ${swing?`
     // Five-petal crest printed on both faces of the lantern.
     vec2 crest=localP.xy;
     float radius=length(crest);
     float angle=atan(crest.y,crest.x);
     float petal=.059+.021*cos(5.*angle);
     float aa=clamp(fwidth(radius),.001,.022);
     float ink=1.-smoothstep(petal-aa,petal+aa,radius);
     ink*=smoothstep(.012,.021,radius);
     ink+=1.-smoothstep(.003,.003+aa,abs(radius-.099));
     outgoingLight*=1.-.82*clamp(ink,0.,1.)*(1.-smoothstep(.009,.027,aa));
    `:''}
   `:`
    vec3 toLamp=vec3(abs(wp.x)-2.54,wp.y-1.87,mod(wp.z+3.,6.)-3.);
    toLamp.z=abs(toLamp.z)-1.99;
    float localLight=(1.-smoothstep(18.,23.,abs(wp.z)))/(.68+dot(toLamp,toLamp));
    vec3 steps=vec3(abs(wp.x)-3.21,wp.y-1.3-clamp((wp.z-22.)*.5,0.,6.)-clamp((wp.z-38.)*.5,0.,6.),mod(wp.z-21.35,3.)-1.5);
    localLight+=smoothstep(21.,23.,wp.z)*(1.-smoothstep(49.,51.,wp.z))/(1.+dot(steps,steps));
    outgoingLight+=diffuseColor.rgb*vec3(2.3,.77,.18)*localLight;
    float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=vec3(.056,.041,.046)*rim*(.4+n.r);
   `}
   #include <opaque_fragment>
  `)
 }
}
