import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import {Object3D,Vector3} from 'three'

const source=buildSync({entryPoints:['movement.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module',source)(createRequire(import.meta.url),mod)
const {advance,gait,ground,wrist,sleeveMesh}=mod.exports

for(const fps of [30,60])for(const speed of [.72,2.86,5.48])for(const sign of [-1,1]){
 const g=gait(.21),p={x:0,y:0,z:0}
 let contacts=0
 for(let i=0;i<fps*3;i++){
  const last=g.feet.map(f=>({...f}))
  p.z=sign*speed*i/fps
  advance(g,p,0,1,sign,1/fps)
  if(g.land)contacts++
  g.feet.forEach((f,j)=>{
   assert.ok(f.y>=0&&Number.isFinite(f.pitch))
   if(i>fps&&f.stance&&last[j].stance){
    assert.equal(f.wz,last[j].wz)
    assert.equal(f.y,0)
   }
  })
 }
 assert.ok(contacts>=4)
 for(let i=0;i<fps;i++)advance(g,p,0,1,sign,1/fps)
 assert.ok(g.weight<.001)
 p.z=55;p.y=12
 advance(g,p,0,1,sign,1/fps)
 assert.ok(g.feet.every(f=>Math.abs(f.z)<.001&&f.y===0))
}
assert.equal(ground(0,22.1),1/6)
assert.equal(ground(0,34),6)
assert.equal(ground(0,38.1),6+1/6)
assert.equal(ground(20,51),6)
const hand=new Object3D()
for(const bend of [-1.4,-.7,0,.2]){
 wrist(hand,bend,.2)
 assert.ok(Math.abs(hand.position.distanceTo(new Vector3(0,-.26,0))-.235)<1e-6)
}
assert.ok(sleeveMesh().attributes.normal.array.every(Number.isFinite))
console.log('Walking, running, rest, teleport, stairs and wrist checks passed')
