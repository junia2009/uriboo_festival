import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import * as T from 'three'
import {createRequire} from 'node:module'
function load(name){
 const code=buildSync({entryPoints:[name],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
 const module={exports:{}}
 new Function('require','module',code)(createRequire(import.meta.url),module)
 return module.exports
}
const {market}=load('market.js')
const {portraits,lapel}=load('portraits.js')
const tex=()=>new T.Texture(),scene=new T.Scene()
const shops=[0,4,2,5,7,12,3,1,6,13,14,15,16].map((id,i)=>({id,z:i===12?17.38:12-i%6*6,s:i<6||i===12?-1:1}))
const update=market(scene,shops,tex,new T.MeshBasicMaterial())
assert.equal(scene.children.length,13)
function validate(g){
 const p=g.attributes.position
 assert(p.array.every(Number.isFinite))
 if(g.index)assert(g.index.array.every(n=>n<p.count))
}
const face=portraits(tex)
for(const g of [face.face,...face.hairGeo,lapel()])validate(g)
const seen=new Set()
for(const [i,group] of scene.children.entries()){
 const shop=shops[i]
 update({position:new T.Vector3(2*shop.s,1.64,shop.z)})
 assert(group.visible)
 assert(group.children.length>8)
 for(const mesh of group.children){
  if(!seen.has(mesh.geometry)){validate(mesh.geometry);seen.add(mesh.geometry)}
  assert(mesh.instanceMatrix.array.every(Number.isFinite))
 }
 const box=new T.Box3().setFromObject(group)
 assert((shop.s<0?-box.max.x:box.min.x)>2.38,'歩行範囲へ商品が突出 '+shop.id)
 assert(box.min.z>=shop.z-2.31&&box.max.z<=shop.z+2.31)
}
update({position:new T.Vector3(0,12,53)})
assert(scene.children.every(g=>!g.visible))
console.log('全13店の陳列、歩行範囲との境界、顔・髪・襟の形状を確認')
