import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
const {height,slide,valid,stairs,fixtures,clearance,landing,free}=await import('data:text/javascript;base64,'+readFileSync(new URL('../route.js',import.meta.url)).toString('base64'))
const p={x:0,y:12,z:50.61}
assert.equal(height(p.z),12)
slide(p,0,-14.61)
assert.equal(p.y,6)
for(const x of [-24,20]){
 slide(p,x,0)
 assert(Math.abs(p.x-x)<.01)
 slide(p,-x,0)
}
assert(!valid(23,36))
assert(!valid(-14,32))
slide(p,0,-24)
assert.equal(p.y,0)
assert(Math.abs(p.z-12)<.01)
slide(p,0,-36.5)
assert(Math.abs(p.z+24.5)<.01)
slide(p,4.7,0)
assert(p.x>4)
slide(p,-9.4,0)
assert(p.x< -4)
slide(p,4.7,0)
slide(p,0,77)
assert.equal(p.y,12)
console.log('月見台、朱の橋、両岸、参道、境内の往復を確認')
for(const x of [-22,19.85]){
 const pier={x,y:6,z:36}
 for(const z of [31.42,40.5,36]){
  slide(pier,0,z-pier.z)
  assert(Math.abs(pier.z-z)<.001)
  assert.equal(pier.y,6)
  assert.equal(stairs(pier.z,pier.x),false)
 }
}
const grove={x:0,y:12,z:57.8}
slide(grove,0,18)
assert(grove.z>73.8&&grove.z<74.03)
assert.equal(grove.y,12)
assert(!valid(0,76))
slide(grove,0,-17)
assert(Math.abs(grove.x)<.001&&grove.z<58)
console.log('風鈴の小径と池の縁を往復')
const guest={x:1,z:4,r:.62},blocks=[...fixtures(),guest]
const run={x:1,y:0,z:0}
slide(run,0,9,blocks)
assert(Math.abs(run.z-3.38)<1e-6)
slide(run,-.7,1,blocks)
assert(run.x<.4&&run.z>3.38&&free(run.x,run.z,blocks))
Object.assign(run,{x:1,z:4})
landing(run,blocks)
assert(free(run.x,run.z,blocks))
const lamp={x:3.38,z:50.39,r:.48}
Object.assign(run,{x:lamp.x,z:53})
slide(run,0,-3,blocks)
assert(Math.abs(clearance(run.x,run.z,lamp))<1e-6)
const shrine={x:0,z:34.78,w:2.17,d:.64,r:.68}
Object.assign(run,{x:0,z:36.94})
slide(run,0,-4,[shrine])
assert(Math.abs(run.z-36.1)<1e-6)
slide(run,4,0,[shrine])
assert(run.x>3.9)
console.log('走行、斜めの接触、移動先の重なり、行灯、神輿の脇の通行を確認')
