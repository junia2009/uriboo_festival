import {strict as assert} from 'node:assert'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import * as T from 'three'
const mod={exports:{}}
const source=buildSync({stdin:{contents:"export {horizon} from './atmosphere';export {sanctuary} from './sanctuary';export {valid,height} from './route'",resolveDir:process.cwd()},bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module',source)(createRequire(import.meta.url),mod)
const {horizon,sanctuary,valid,height}=mod.exports
const world=new T.Scene()
sanctuary(world)
const transform=new T.Matrix4()
const boxes=[]
for(const mesh of world.children){
 mesh.geometry.computeBoundingBox()
 for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
  if(mesh.isInstancedMesh)mesh.getMatrixAt(i,transform)
  else transform.identity()
  assert.ok(transform.elements.every(Number.isFinite))
  boxes.push(mesh.geometry.boundingBox.clone().applyMatrix4(transform))
 }
}
for(let z=-27.4;z<60;z+=.25)for(let x=-7;x<=7;x+=.25){
 if(!valid(x,z))continue
 const y=height(z,x)
 for(const b of boxes){
  if(x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z)continue
  assert.ok(b.max.y<y||b.min.y>y+1.85,'obstruction at '+x+','+z)
 }
}
horizon(world)
for(const obj of world.children){
 const g=obj.geometry
 assert.ok(g.attributes.position.array.every(Number.isFinite))
 if(g.index)assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
}
console.log(world.children.length,'meshes validated, approach clear')
