import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
const {height,slide,valid,stairs}=await import('data:text/javascript;base64,'+readFileSync(new URL('../route.js',import.meta.url)).toString('base64'))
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
