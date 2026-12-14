import {exposure,reconstruction} from './exposure'
import {clock,dusk,field} from './atmosphere'
import * as T from 'three'
// Scatter light from the brightest pixels in two reduced-resolution passes.
export function finish(renderer){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
 const temporal=exposure(hdr)
 const fallback=hdr?null:new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace,depthBuffer:false})
 const image=new T.WebGLRenderTarget(1,1,hdr?{type:T.HalfFloatType}:{colorSpace:T.SRGBColorSpace})
 image.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const a=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),b=a.clone()
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const surface=new T.Mesh(new T.PlaneGeometry(2,2));surface.frustumCulled=false;scene.add(surface)
 const size=new T.Vector2()
 const uniforms={offset:{value:new T.Vector2()},previous:{value:new T.Matrix4()},history:{value:null},steady:{value:false},shutter:{value:0},depthMap:{value:image.depthTexture},inv:{value:new T.Matrix4()},cam:{value:new T.Vector3()},
  mist:{value:field},clock,dusk,lamps:{value:Array.from({length:6},()=>new T.Vector3())},
  frame:{value:image.texture},glow:{value:a.texture},stepSize:{value:new T.Vector2()}}
 const shader=fragmentShader=>new T.ShaderMaterial({uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;\n`+fragmentShader})
 const resolve=shader(reconstruction)
 const extract=shader(`void main(){
  vec3 c=vec3(0.);
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
    vec3 p=texture2D(frame,v+vec2(float(i),float(j))*stepSize).rgb;
    c+=min(max(p-.43,0.),vec3(2.8))*.04;
  }
  gl_FragColor=vec4(c,1.);
 }`)
 const blur=shader(`void main(){
  vec3 c=texture2D(glow,v).rgb*.2;
  for(int i=1;i<=4;i++){
   vec2 delta=stepSize*float(i);
   c+=(texture2D(glow,v+delta).rgb+texture2D(glow,v-delta).rgb)*(.16-.024*float(i));
  }
  gl_FragColor=vec4(c,1.);
 }`)
 const grade=shader(`
 uniform vec2 offset;
 uniform mat4 inv;
 uniform vec3 cam,lamps[6];
 uniform sampler2D depthMap,mist;
 uniform float clock,dusk;
 float metres(vec2 uv){
   return .047/(1.-texture2D(depthMap,uv-offset).x*(1.-.047/235.));
 }
 void main(){
  float depth=metres(v);
  vec4 p=inv*vec4(v*2.-1.,texture2D(depthMap,v-offset).x*2.-1.,1.);
  vec3 world=p.xyz/p.w;
  vec3 dir=normalize(world-cam);
  float path=min(92.,length(world-cam));
  vec3 color=texture2D(frame,v).rgb;
  // Opposite samples cancel plane slopes. Only nearby occluders darken seams.
  float shade=0.;
  for(int i=0;i<4;i++){
   vec2 q=vec2(cos(.7854*float(i)),sin(.7854*float(i)))*stepSize*clamp(58./depth,1.4,12.);
   float a=depth-metres(v+q), b=depth-metres(v-q);
   shade+=smoothstep(.012,.25,a+b)*(1.-smoothstep(.4,1.3,max(abs(a),abs(b))));
  }
  color*=1.-.105*shade*(1.-smoothstep(8.,22.,depth));
  // Integrate distance-falloff lighting along the visible portion of each ray.
  float scatter=0.;
  for(int i=0;i<6;i++){
   vec3 delta=lamps[i]-cam;
   float along=dot(delta,dir);
   float width=.074+max(0.,dot(delta,delta)-along*along);
   float inside=smoothstep(-.25,.45,along)*smoothstep(-.4,.6,path-along);
   scatter+=inside/(width*(1.+width*.62));
  }
  color+=vec3(.031,.012,.004)*scatter;
  vec3 haze=vec3(0.);
  for(int k=0;k<5;k++){
   float u=(float(k)+.5)*.2;
   vec3 w=cam+dir*(path*u);
   float elevation=clamp((w.z-22.)*.5,0.,6.)+clamp((w.z-38.)*.5,0.,6.);
   float band=exp(-.31*abs(w.y-elevation-1.));
   float density=texture2D(mist,w.xz*.00084+clock*vec2(.00011,.00007)).x;
   haze+=mix(vec3(.225,.238,.265),vec3(.054,.067,.155),dusk)*band*density;
  }
  color+=haze*.00138*path;
  color+=texture2D(glow,v).rgb*vec3(.44,.37,.31);
  // Filmic shoulder, cool shadows and fine luma grain.
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(vec3(luma),color,.84);
  color*=mix(vec3(.76,.91,1.05),vec3(1.04,1.,.94),smoothstep(.013,.28,luma));
  // Compress the highlights continuously, retaining colour in bright paper.
  color=max(color,vec3(0.));
  color=color*(1.16+.34*color)/(1.+.83*color+.38*color*color);
  color+=.034*smoothstep(.65,1.,color);
  color+=vec3(.0012,.0023,.0045)*exp(-6.*color);
  color*=1.-.48*dot(v-.5,v-.5);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+fract(clock*.034)))-.5;
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=grain*.008;
 }`)
 function pass(shader,target){surface.material=shader;renderer.setRenderTarget(target);renderer.render(scene,camera)}
 return function draw(world,eye,dt){
  renderer.getDrawingBufferSize(size)
  const w=size.x,h=size.y
  image.setSize(w,h);a.setSize(Math.ceil(w/5),Math.ceil(h/5));b.setSize(a.width,a.height)
  const state=temporal.begin(eye,w,h,dt)
  const resolved=state.write||fallback
  resolved.setSize(w,h)
  const projection=eye.projectionMatrix,e=projection.elements,x=e[8],y=e[9]
  e[8]+=state.x;e[9]+=state.y
  eye.projectionMatrixInverse.copy(projection).invert()
  renderer.setRenderTarget(image);renderer.render(world,eye)
  uniforms.offset.value.set(state.x*.5,state.y*.5)
  uniforms.previous.value.copy(state.previous)
  uniforms.history.value=state.read?.texture||image.texture
  uniforms.steady.value=state.steady
  uniforms.shutter.value=Math.min(.31,.005/Math.max(dt,.001))
  e[8]=x;e[9]=y
  eye.projectionMatrixInverse.copy(projection).invert()
  uniforms.inv.value.multiplyMatrices(eye.matrixWorld,eye.projectionMatrixInverse)
  temporal.commit(eye)
  uniforms.stepSize.value.set(1/w,1/h)
  uniforms.frame.value=image.texture;pass(resolve,resolved)
  uniforms.frame.value=resolved.texture;pass(extract,a)
  uniforms.stepSize.value.set(.97/a.width,0);uniforms.glow.value=a.texture;pass(blur,b)
  uniforms.stepSize.value.set(0,.97/a.height);uniforms.glow.value=b.texture;pass(blur,a)
  uniforms.cam.value.copy(eye.position)
  uniforms.stepSize.value.set(1/w,1/h)
  const center=Math.round((eye.position.z+20)/7)
  const z=-20+7*Math.min(6,Math.max(0,center))
  for(let j=0;j<6;j++){
   const x=(j%3-1)*1.7
   uniforms.lamps.value[j].set(x,3.59+x*x*.04,z+(j<3?0:z===-20?7:-7))
  }
  uniforms.glow.value=a.texture;pass(grade,null)
 }
}
