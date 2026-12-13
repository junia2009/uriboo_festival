import * as T from 'three'
// Scatter light from the brightest pixels in two reduced-resolution passes.
export function finish(renderer){
 const image=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
 const a=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),b=a.clone()
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const surface=new T.Mesh(new T.PlaneGeometry(2,2));surface.frustumCulled=false;scene.add(surface)
 const size=new T.Vector2()
 const uniforms={frame:{value:image.texture},glow:{value:a.texture},stepSize:{value:new T.Vector2()}}
 const shader=fragmentShader=>new T.ShaderMaterial({uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;\n`+fragmentShader})
 const extract=shader(`void main(){
  vec3 c=vec3(0.);
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
    vec3 p=texture2D(frame,v+vec2(float(i),float(j))*stepSize).rgb;
    c+=max(p-.36,0.)*.04;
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
 const grade=shader(`void main(){
  vec3 color=texture2D(frame,v).rgb;
  vec3 light=texture2D(glow,v).rgb;
  color+=light*vec3(.99,.75,.71);
  color=color/(.91+.24*color);
  color=mix(vec3(.012,.009,.038),color,.982);
  color*=1.-.47*dot(v-.5,v-.5);
  color+=.012*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`)
 function pass(shader,target){surface.material=shader;renderer.setRenderTarget(target);renderer.render(scene,camera)}
 return function draw(world,eye){
  renderer.getDrawingBufferSize(size)
  const w=size.x,h=size.y
  image.setSize(w,h);a.setSize(Math.ceil(w/5),Math.ceil(h/5));b.setSize(a.width,a.height)
  renderer.setRenderTarget(image);renderer.render(world,eye)
  uniforms.stepSize.value.set(1/w,1/h);pass(extract,a)
  uniforms.stepSize.value.set(.97/a.width,0);uniforms.glow.value=a.texture;pass(blur,b)
  uniforms.stepSize.value.set(0,.97/a.height);uniforms.glow.value=b.texture;pass(blur,a)
  uniforms.glow.value=a.texture;pass(grade,null)
 }
}
