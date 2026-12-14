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

const atelier={exports:{}}
const pattern=buildSync({entryPoints:['atelier.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module',pattern)(createRequire(import.meta.url),atelier)
const {palm,brocade,flutter,ribbon}=atelier.exports
for(const side of [1,-1]){
 for(const mesh of [palm(side),palm(side,true,-1),brocade(side),ribbon(side)]){
  assert.ok(mesh.attributes.normal.array.every(Number.isFinite))
  assert.ok(mesh.index.array.every(index=>index<mesh.attributes.position.count))
  assert.equal(mesh.attributes.position.count,mesh.attributes.color.count)
 }
}
const {Vector4}=await import('three')
for(const fps of [12,24,60]){
 const folds=new Vector4(),motion=gait()
 for(let i=0;i<fps*5;i++){
  const t=i/fps
  advance(motion,{x:0,y:0,z:Math.min(3,t)*5.48},0,1,1,1/fps)
  flutter(folds,motion,t,1/fps)
  for(let k=0;k<2;k++){
   assert.ok(Math.abs(folds.getComponent(k)-motion.feet[k].z)<.03201)
   assert.ok(folds.getComponent(k+2)>=0)
  }
 }
 assert.ok(folds.velocity.length()<.16)
}
console.log('Hand topology, brocade and hem response checks passed')
