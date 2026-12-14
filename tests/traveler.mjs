import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import {Group,Texture,MeshBasicMaterial,Box3,Vector3} from 'three'

// Measure the assembled player, including the extra transforms on the head,
// instead of inferring proportions from the crowd's shared face geometry.
const code=buildSync({stdin:{contents:"export {traveler} from './traveler';export {portraits} from './portraits'",resolveDir:process.cwd()},bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
const mod={exports:{}}
new Function('require','module',code)(createRequire(import.meta.url),mod)
const tex=()=>new Texture(),faces=mod.exports.portraits(tex)
const actor=mod.exports.traveler(new Group(),tex,new MeshBasicMaterial(),faces)
actor.update(0,.1,0,0,false)
actor.root.updateMatrixWorld(true)
const bounds=new Box3(),shoulders=new Box3(),chest=new Box3(),point=new Vector3()
actor.root.traverse(mesh=>{
 if(!mesh.isMesh)return
 if(mesh.geometry===faces.portrait||mesh.geometry===faces.hairGeo[0])bounds.expandByObject(mesh,true)
 if(mesh.geometry.type!=='LatheGeometry')return
 const p=mesh.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld)
  if(point.y>1.19&&point.y<1.34)shoulders.expandByPoint(point)
  if(point.y>1.15&&point.y<1.36&&Math.abs(point.x)<.085)chest.expandByPoint(point)
 }
})
const head=bounds.getSize(new Vector3()),ratio=bounds.max.y/head.y
const width=shoulders.getSize(new Vector3()).x/head.x
const depth=chest.getSize(new Vector3()).z/head.z
console.log({ratio,width,depth})
assert.ok(ratio>6.2&&ratio<6.9)
assert.ok(width>2.1&&width<2.65)
assert.ok(depth>1&&depth<1.35)
