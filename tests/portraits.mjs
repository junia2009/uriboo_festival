import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import {Texture,Vector3} from 'three'

const code=buildSync({entryPoints:['portraits.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module',code)(createRequire(import.meta.url),mod)
const {face,hairGeo,bun,band}=mod.exports.portraits(()=>new Texture())
for(const geometry of [face,bun,band,...hairGeo]){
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
  const column=i*80/88,row=(root.y+.146)*50/.31
  const at=y=>point(face,y*81+Math.floor(column)).lerp(point(face,y*81+Math.ceil(column)),column%1)
  assert.ok(root.distanceTo(at(Math.floor(row)).lerp(at(Math.ceil(row)),row%1))<.002)
 }
}
console.log('Portrait meshes and hairline fit passed')
