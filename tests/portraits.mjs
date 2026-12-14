import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import {Texture,Vector3} from 'three'

const code=buildSync({entryPoints:['portraits.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module',code)(createRequire(import.meta.url),mod)
const {neck,face,portrait,hairGeo,bun,band}=mod.exports.portraits(()=>new Texture())
for(const geometry of [neck,face,portrait,bun,band,...hairGeo]){
 const {position,normal,uv}=geometry.attributes
 for(const attr of [position,normal,uv]){
  assert.equal(attr.count,position.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 assert.ok(geometry.index.array.every(n=>n<position.count))
}
// Compare the first scalp ring with the head sampled at the same angle.
// Avoid a hard step in the silhouette where hair meets skin.
function point(g,i){return new Vector3().fromBufferAttribute(g.attributes.position,i)}
for(const style of hairGeo){
 for(let i=0;i<=88;i++){
  const root=point(style,i)
  const row=(root.y+.146)*96/.31
  const at=y=>point(face,y*89+i)
  assert.ok(root.distanceTo(at(Math.floor(row)).lerp(at(Math.ceil(row)),row%1))<.002)
 }
}
const {headHeight,adultHead,childHead}=mod.exports
const ratio=scale=>(headHeight+.181*scale)/(.327*scale)
assert.ok(ratio(adultHead)>6.9&&ratio(adultHead)<7.2)
assert.ok(ratio(childHead)>5.4&&ratio(childHead)<6)
const depth=y=>point(face,Math.round((y+.146)*96/.31)*89+44).z
assert.ok(depth(-.034)>depth(-.063)&&depth(-.063)>depth(-.108))
neck.computeBoundingBox()
assert.ok(neck.boundingBox.max.y>headHeight-.146*adultHead)
console.log('Portrait meshes and hairline fit passed')
