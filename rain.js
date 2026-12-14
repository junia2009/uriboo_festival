import * as T from 'three'
import {field,dusk,clock} from './atmosphere'
import {reflectionPass} from './water'

// Filter microstructure in the distance without changing the noise used
// for clouds, particle motion and other non-material lookups.
const detail=field.clone()
detail.generateMipmaps=true
detail.minFilter=T.LinearMipmapLinearFilter
detail.needsUpdate=true

// Oblique reflection of the town in thin irregular films of water.
export function rain(world,stone){
 const mirror=reflectionPass(world,3,.006,new T.Box3(new T.Vector3(-6,0,-31),new T.Vector3(6,.02,22)))
 const mat=new T.ShaderMaterial({
  uniforms:{...mirror.uniforms,noiseMap:{value:detail},stone:{value:stone},dusk},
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
    vec2 st=q*vec2(1.6,3.2)+.012*(n.xy-.5);
    st.x+=.5*mod(floor(st.y),2.);
    vec2 tile=floor(st);
    vec2 sides=fract(st)-.5;
    vec2 edge=.5-abs(sides);
    vec2 lip=sign(sides)*(1.-smoothstep(vec2(.005),vec2(.038,.076),edge));
    vec3 rock=texture2D(noiseMap,q*.041).rgb;
    vec2 tilt=(rock.rg-.5)*.12+(fine.rg-.5)*.19+lip*.24;
    vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
    float bevel=smoothstep(.005,.062,min(edge.x*2.,edge.y));
    float fill=mix(bevel,.94,smoothstep(7.,18.,dist));
    float pool=smoothstep(.34,.63,.71*texture2D(noiseMap,q*.0034).r+.23*n.g+.12*fine.g);
    float wet=mix(.13,.84,pool)*fill;
    vec3 slab=texture2D(stone,q*.2).rgb;
    vec4 clip=projector*vec4(p,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec2 slope=(n.xy-.5)*.009+tilt*.063;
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
    // Grazing reflection of the nearest pair of stall lamps.
    vec3 L=vec3((q.x<0.?-2.61:2.61)-q.x,2.12,-lamp.y);
    vec3 H=normalize(normalize(L)+normalize(V));
    float sheen=pow(max(dot(N,H),0.),mix(23.,78.,wet));
    float sunken=1.-.31*smoothstep(.7,.96,rock.b);
    base*=sunken*(.78+.41*rock.g)*(.83+.31*dot(N,normalize(L)));
    vec3 color=base*(1.-wet*.59)+bounce*wet*fresnel;
    color+=vec3(.79,.36,.106)*sheen*attenuation*wet*fill*(1.-smoothstep(16.,22.,abs(q.y)));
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
 const plank=/^(Hashi|Crossing)/.test(object)&&/^(Deck|Cedar)/.test(name)
 const wood=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(name)
 const lamp=/Washi|Beni$|Shoji/.test(name)
 const stone=/Granite|Andesite|Ibushi|Kawara|Slope/.test(name)
 const fabric=/Noren|Aizome|Akane/.test(name)
 if(!(wood||lamp||stone||fabric))return
 const swing=object.startsWith('Chochin')
 m.customProgramCacheKey=()=>[wood,lamp,stone,fabric,swing,plank].join('-')
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{noiseMap:{value:detail},clock,dusk})
  s.vertexShader='varying vec3 wp,localP,faceAxis; uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec3 center=instanceMatrix[3].xyz;
   float wind=sin(clock*1.3+center.z*.4+center.x*.69)+.4*sin(clock*2.3+center.x);
   ${swing?'transformed.x+=wind*.058*(.44-position.y);':''}
   ${fabric?'transformed.z+=sin(position.x*5.+clock*2.+center.z)*.017*wind;':''}
   localP=position;faceAxis=abs(normal);
   wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 wp,localP,faceAxis;uniform sampler2D noiseMap;uniform float dusk,clock;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 u=vec2(localP.x+localP.z*.61,localP.y+localP.z*.87);
   vec3 n=texture2D(noiseMap,u*.042).rgb;
   vec3 f=texture2D(noiseMap,u*.38).rgb;
   float relief=0.;
   ${wood?`
    vec2 board=${plank?'localP.xz':'faceAxis.y>.6?localP.xz:vec2(localP.y,localP.x+localP.z)'};
    vec3 ring=texture2D(noiseMap,board*vec2(.003,.046)).rgb;
    float phase=board.y*414.+ring.r*5.+2.2*sin(board.x*4.6+ring.b);
    float keep=1.-smoothstep(.8,4.,fwidth(phase));
    float fiber=sin(phase)*keep;
    float late=smoothstep(.6,.98,ring.g+.09*fiber);
    relief=.001*(.17*fiber+.95*ring.g+.32*f.b);
    diffuseColor.rgb*=.82+.12*fiber+.38*(ring.b-.35)+.12*f.g;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.155,.085,.05),.28*late);
    ${plank?`
     float boardID=floor(localP.z*5.+.5);
     float value=texture2D(noiseMap,vec2(boardID*.163,.47)).r;
     float edge=abs(fract(localP.z*5.+.5)-.5);
     float wear=smoothstep(.437,.49,edge);
     relief-=.0015*wear;
     diffuseColor.rgb*=vec3(.72,.79,.89)*(.76+.43*value)*(1.-.37*wear);
    `:''}
   `:''}
   ${stone?`
    vec3 chips=texture2D(noiseMap,wp.xz*.12+wp.y*.039).rgb;
    float pits=smoothstep(.66,.89,chips.g*.74+f.b*.26);
    relief=.002*(.48*n.b+.41*chips.r+.2*f.b-.43*pits);
    diffuseColor.rgb*=(.65+.41*n.r+.28*f.b)*(1.-.4*pits);
   `:''}
   ${fabric?'diffuseColor.rgb*=.85+.22*f.g+.065*sin(u.x*620.)*(1.-smoothstep(1.,4.,fwidth(u.x*620.)));':''}
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   ${wood||stone?`
    // Surface gradient in view space, independent of each mesh's UV scale.
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 a=cross(dy,normal),b=cross(normal,dx);
    float det=dot(dx,a);
    vec3 gradient=(dFdx(relief)*a+dFdy(relief)*b)*sign(det)/max(abs(det),1.e-8);
    normal=normalize(normal-clamp(gradient,vec3(-.35),vec3(.35)));
   `:''}
  `).replace('#include <opaque_fragment>',`
   ${lamp?`
    float paper=.82+.15*f.x+.11*n.y;
    ${swing?'paper*=.59+.58*exp(-43.*localP.y*localP.y);':''}
    float pulse=.97+.024*sin(clock*3.+wp.x)+.015*sin(clock*6.+wp.z);
    outgoingLight*=paper*pulse*vec3(.91,.76,.62);
    ${swing?`
     float through=max(.0,dot(normal,normalize(vViewPosition)));
     float core=pow(through,2.)*exp(-57.*localP.y*localP.y);
     outgoingLight*=.45+.57*through+.25*core;
     outgoingLight+=vec3(.49,.225,.064)*core;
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
    float rim=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    ${plank?`
     vec3 delta=vec3(round(wp.x/3.)*3.-wp.x,1.76,36.+sign(wp.z-36.)*2.74-wp.z);
     vec3 H=normalize(mat3(viewMatrix)*normalize(delta)+normalize(vViewPosition));
     float spec=pow(max(dot(normal,H),0.),42.);
     outgoingLight+=vec3(.29,.126,.043)*spec*(.34+n.b);
    `:''}
    outgoingLight+=vec3(.056,.041,.046)*rim*(.4+n.r);
   `}
   #include <opaque_fragment>
  `)
 }
}
