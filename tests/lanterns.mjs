import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import {createRequire} from 'node:module'
import * as T from 'three'
const mod={exports:{}}
const code=buildSync({entryPoints:['river.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module',code)(createRequire(import.meta.url),mod)
const scene=new T.Scene(),eye=new T.PerspectiveCamera(72,.52,.047,235)
const ctx=new Proxy({},{get:()=>()=>ctx})
function texture(w,h,paint){paint(ctx,w,h);return new T.Texture()}
const cube=new T.BoxGeometry()
const river=mod.exports.buildRiver(scene,texture,()=>.5,cube,new T.PlaneGeometry())
river.launch('来年もまた一緒に')
const boat=scene.children.find(o=>o.isGroup&&o.children.some(c=>c.isSprite))
const base=scene.children.find(o=>o.isInstancedMesh&&o.geometry===cube)
const mat=new T.Matrix4(),scale=new T.Vector3(),point=new T.Vector3()
let prev=0
for(let i=0;i<429;i++){
 river.tick(i*.1,eye,.1,0)
 river.watch(eye)
 eye.updateMatrixWorld()
 assert(boat.visible)
 const dist=eye.position.distanceTo(boat.position)
 assert(dist>1&&dist>prev-.02)
 prev=dist
 const width=boat.children[0].scale.x*boat.scale.x
 assert(width>.31&&width<.34)
 assert(Math.abs(boat.position.y-4.04)<.01)
 for(let k=0;k<base.count;k++){
  base.getMatrixAt(k,mat)
  scale.setFromMatrixScale(mat)
  assert(scale.x>.25&&scale.x<.32)
  point.setFromMatrixPosition(mat)
  assert(Math.abs(point.y-4.04)<.015)
 }
}
river.tick(44,eye,.2,0)
assert(river.finished&&!boat.visible)
console.log('灯籠の縮尺、喫水、追従距離、終了処理を確認')
