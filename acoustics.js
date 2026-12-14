// The sample bank is rendered by art/score.py at publish time.
let ctx,bank,master,music,ambience,channel,tail,foot=0
export function prepare(){
 if(!channel)channel=fetch('score.wav?v=3').then(r=>{
  if(!r.ok)throw Error('score '+r.status)
  return r.arrayBuffer()
 }).catch(e=>{console.warn(e);channel=null})
 return channel
}
function play(offset,length,gain,loop,position,rate=1){
 const src=ctx.createBufferSource(),volume=ctx.createGain()
 src.buffer=bank;src.playbackRate.value=rate;src.connect(volume);volume.gain.value=gain
 let node=volume
 if(position){
  const pan=ctx.createPanner()
  pan.panningModel='equalpower';pan.distanceModel='inverse';pan.refDistance=3
  pan.setPosition(...position);volume.connect(pan);node=pan
 }
 node.connect(master)
 if(loop){
  src.loop=true;src.loopStart=offset;src.loopEnd=offset+length;src.start(0,offset)
 }else src.start(0,offset,length)
 return volume.gain
}
export async function stage(audio,on){
 ctx=audio;master=ctx.createGain();master.gain.value=on?1:0
 const limit=ctx.createDynamicsCompressor()
 master.connect(limit).connect(ctx.destination)
 try{
  const bytes=await prepare()
  if(!bytes)return
  bank=await ctx.decodeAudioData(bytes)
  music=play(0,32,.36,true)
  ambience=ctx.createGain()
  const bus=master
  ambience.connect(bus);master=ambience
  play(32,8,.095,true)
  for(const [i,x,y,z,v] of [
   [40,-6,4,35,.32],[40,-31,4,30,.42],[40,11,4,37,.34],[40,-6,1,-24,.23],
   [48,5,13,73,.16],[48,-6,10,47,.1],[48,7,1,-21,.074],
   [56,22,7,36,.52],[56,-3,1,-10,.17],
   [64,3,1,0,.16],[64,-3,1,6,.18],[64,3,1,-12,.14]
  ])play(i,8,v,true,[x,y,z],i===56?1:1+.004*x)
  master=bus
 }catch(e){console.warn('音の読み込み',e)}
}
export function mute(on){master?.gain.setTargetAtTime(on?1:0,ctx.currentTime,.025)}
export function listen(camera,duck){
 if(!bank)return
 const p=camera.position,e=camera.matrixWorld.elements,l=ctx.listener,t=ctx.currentTime
 l.setPosition(p.x,p.y,p.z);l.setOrientation(-e[8],-e[9],-e[10],e[4],e[5],e[6])
 ambience.gain.setTargetAtTime(duck?.24:1,t,.2)
 music.setTargetAtTime(t<tail?.035:duck?.16:.36,t,.4)
}
export function step(p){
 if(bank)play(p.z>34&&p.z<38?72:73,.38,.115,false,[p.x+(foot++%2?.16:-.16),p.y,p.z],.9+Math.random()*.19)
}
export function resolve(){
 if(!bank)return
 tail=ctx.currentTime+8
 play(74,8,.48,false)
}

export function cue(f,d,v,end){
 if(!bank||document.hidden||v<=0)return
 const src=ctx.createBufferSource(),env=ctx.createGain(),t=ctx.currentTime
 src.buffer=bank;src.loop=true;src.loopStart=82;src.loopEnd=83
 src.playbackRate.setValueAtTime(f/440,t)
 src.playbackRate.exponentialRampToValueAtTime(end/440,t+d)
 env.gain.setValueAtTime(.0001,t)
 env.gain.exponentialRampToValueAtTime(v,t+.01)
 env.gain.exponentialRampToValueAtTime(.0001,t+d)
 src.connect(env).connect(master);src.start(t,82);src.stop(t+d)
}
export function thunder(point,distance){
 if(!bank||document.hidden)return
 const source=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createPanner()
 source.buffer=bank;source.playbackRate.value=.91+Math.random()*.17
 pan.setPosition(point.x,point.y,point.z);pan.refDistance=31
 gain.gain.value=.57
 source.connect(gain).connect(pan).connect(master)
 source.start(ctx.currentTime+distance/343,83,3)
}
