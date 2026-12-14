import * as T from 'three'

// Recover detail slowly after a heavy shot. Ignore app suspension and menus.
export function resolution(){
 let ceiling=1,ratio=1,slow=0,fast=0,hold=0
 return {
  reset(w,h,dpr){
   ceiling=Math.min(dpr,2.25,Math.sqrt(2073600/(w*h)))
   ratio=ceiling;slow=fast=hold=0
   return ratio
  },
  tick(dt){
   if(dt<=0||dt>.24)return
   if(hold>0){hold-=dt;return}
   slow=Math.max(0,slow+(dt>.044?dt:-2*dt))
   fast=Math.max(0,fast+(dt<.026?dt:-4*dt))
   const next=slow>1.25?Math.max(Math.min(.88,ceiling),ratio*.84):fast>3?Math.min(ceiling,ratio*1.12):ratio
   if(next===ratio)return
   slow=fast=0;hold=1.5
   return ratio=next
  }
 }
}

// Keep a short, depth-tested history in linear light. No history on cuts,
// resized frames or unsupported devices. The UI never enters these buffers.
export function exposure(hdr){
 const target=()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
 let read=hdr?target():null,write=hdr?target():null
 const last=new T.Matrix4(),pos=new T.Vector3(),rot=new T.Quaternion()
 const jitter=[[.125,-.375],[-.125,.375],[.375,.125],[-.375,-.125]]
 let valid=false,index=0
 return {
  begin(eye,w,h,dt){
   const steady=hdr&&dt>0&&dt<.055&&valid&&w===read.width&&h===read.height&&
    pos.distanceToSquared(eye.position)<.64&&rot.angleTo(eye.quaternion)<.19
   const [x,y]=steady?jitter[index++%4]:[0,0]
   return {steady,x:x*2/w,y:y*2/h,previous:last,read,write}
  },
  commit(eye){
   last.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
   pos.copy(eye.position);rot.copy(eye.quaternion)
   if(hdr){const t=read;read=write;write=t}
   valid=true
  }
 }
}
export const reconstruction=`
 uniform vec2 offset;
 uniform mat4 inv,previous;
 uniform sampler2D depthMap,history;
 uniform bool steady;
 uniform float shutter;
 float sensorLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 void main(){
  vec2 uv=v-offset;
  vec2 dx=vec2(stepSize.x,0.),dy=vec2(0.,stepSize.y);
  vec3 c=texture2D(frame,uv).rgb;
  vec3 l=texture2D(frame,uv-dx).rgb,r=texture2D(frame,uv+dx).rgb;
  vec3 t=texture2D(frame,uv+dy).rgb,b=texture2D(frame,uv-dy).rgb;
  vec3 lo=min(c,min(min(l,r),min(t,b))),hi=max(c,max(max(l,r),max(t,b)));
  float span=sensorLuma(hi-lo);
  // Filter along the edge tangent rather than softening the entire frame.
  vec2 tangent=vec2(sensorLuma(t-b),sensorLuma(l-r));
  tangent/=max(max(abs(tangent.x),abs(tangent.y)),.001);
  float edge=smoothstep(.025,.16,span/(.35+sensorLuma(hi)));
  vec2 off=tangent*.68*stepSize;
  vec3 soft=.5*(texture2D(frame,uv-off).rgb+texture2D(frame,uv+off).rgb);
  c=mix(c,soft,.42*edge);
  float z=texture2D(depthMap,uv).x;
  vec4 w=inv*vec4(v*2.-1.,z*2.-1.,1.);
  float depth=1./w.w;
  if(steady){
   vec4 old=previous*w;
   vec2 q=old.xy/old.w*.5+.5;
   vec2 velocity=q-v;
   float speed=length(velocity/stepSize);
   if(old.w>0.&&all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    vec4 h=texture2D(history,q);
    float error=abs(h.a-old.w*depth)/max(depth,.3);
    float trust=(1.-smoothstep(.013,.052,error))*(.72-.42*smoothstep(.8,14.,speed));
    vec3 mean=(c+l+r+t+b)*.2;
    vec3 sigma=sqrt(max(vec3(0.),(c*c+l*l+r*r+t*t+b*b)*.2-mean*mean));
    vec3 past=clamp(h.rgb,max(lo,mean-1.32*sigma),min(hi,mean+1.32*sigma));
    trust*=1.-.86*smoothstep(.12,.48,abs(sensorLuma(past-c))/(.1+sensorLuma(c)));
    c=mix(c,past,trust);
   }
   // Short virtual shutter. Prevent a nearby post bleeding into the sky.
   if(speed>2.&&depth>1.&&speed<90.){
    vec2 trail=velocity*min(shutter,2.15/speed);
    for(int i=-1;i<=1;i+=2){
     vec2 sampleUV=uv+float(i)*trail;
     float delta=abs(texture2D(depthMap,sampleUV).x-z)*depth/.047;
     float weight=.16*smoothstep(2.,8.,speed)*(1.-smoothstep(.012,.06,delta));
     c=mix(c,texture2D(frame,sampleUV).rgb,weight);
    }
   }
  }
  gl_FragColor=vec4(c,depth);
 }`
