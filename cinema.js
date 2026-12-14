import * as T from 'three'
// [duration, camera start/end, focus start/end]. Travelling shots in metres.
const shots=[
 [8,[-29,5.01,30],[-39,5.57,30.6],[-38,4.61,30.6],[-54,6.45,35.6]],
 [7,[2.1,16.3,52],[-.72,12.48,44.7],[11,13,15],[0,5,13]],
 [8,[-.34,1.29,16],[.28,1.72,5],[.78,1.92,9],[-.53,2.1,-2]],
 [6,[.18,2.77,3],[.5,2.64,-5],[2.18,2.95,0],[-.23,3.52,-11]],
 [7,[.14,13.47,73.87],[-.59,12.76,76.48],[0,12.53,77.76],[.33,13.7,78.7]],
 [10,[-.55,1.65,-23],[.19,4.3,-26],[0,4.7,-31],[0,24,-45]],
 [8,[.19,4.3,-26],[.41,5,-26.6],[0,24,-45],[0,24,-45]]
]
export function cinema(onFinale,onEnd){
 const $=id=>document.getElementById(id)
 let elapsed=0,cut=-1
 const camera=new T.Vector3(),focus=new T.Vector3(),end=new T.Vector3()
 return {
  start(){elapsed=0;cut=-1;$('film').hidden=false;$('credits').hidden=true},
  stop(){$('film').hidden=true},
  get night(){return T.MathUtils.smoothstep(elapsed,11,34)},
  get done(){return elapsed>=54},
  tick(eye,dt){
   elapsed+=dt
   let t=elapsed,i=0
   while(i<shots.length-1&&t>=shots[i][0])t-=shots[i++][0]
   if(cut!==i){
    cut=i
    if(i===5)onFinale()
    if(i===6){$('credits').hidden=false;onEnd()}
   }
   const [duration,a,b,c,d]=shots[i],u=Math.min(1,t/duration)
   const k=.47*u+.53*u*u*(3-2*u)
   camera.fromArray(a).lerp(end.fromArray(b),k)
   focus.fromArray(c).lerp(end.fromArray(d),k)
   eye.position.copy(camera);eye.lookAt(focus)
   const fade=Math.min(t,duration-t)
   $('curtain').style.opacity=i===6?.75+.25*u:i===5?Math.max(0,1-t/.44,u*5-4):1-T.MathUtils.smoothstep(fade,0,.46)
  }
 }
}
