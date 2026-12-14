import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import * as T from 'three'
import {createRequire} from 'node:module'
const module={exports:{}}
const code=buildSync({entryPoints:['water.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module',code)(createRequire(import.meta.url),module)
const {riverSurface,pondSurface}=module.exports
const world=new T.Scene(),eye=new T.PerspectiveCamera(72,.58,.047,235)
const original=new T.WebGLRenderTarget(4,4)
let current=original,passes=0,level=4.04,layer=1
const renderer={
 getDrawingBufferSize:size=>size.set(1179,2556),
 getRenderTarget:()=>current,
 setRenderTarget:t=>{current=t},
 render:(scene,mirror)=>{
  passes++
  assert.equal(scene,world)
  assert(Math.abs(mirror.position.y+eye.position.y-2*level)<1e-5)
  assert.equal(mirror.layers.mask,1<<layer)
  assert(current.height<=640)
  assert(mirror.projectionMatrix.elements.every(Number.isFinite))
  const point=eye.getWorldDirection(new T.Vector3()).multiplyScalar(6).add(eye.position)
  point.y=level
  const a=point.clone().project(eye),b=point.clone().project(mirror)
  assert(Math.abs(b.x+.87*a.x)<1e-5&&Math.abs(b.y-.87*a.y)<1e-5)
  assert(point.clone().setY(level-.1).project(mirror).z< -1)
 }
}
const clock={value:0}
const reflect=riverSurface(world,()=>new T.Texture(),clock,{value:0})
const [bed,water]=world.children
assert(water.material.transparent)
bed.geometry.computeBoundingBox()
assert(bed.geometry.boundingBox.max.y+bed.position.y<water.position.y)
eye.position.set(-23,6,30);eye.lookAt(-29,4,29)
reflect(renderer,eye,{visible:false})
assert.equal(passes,1);assert.equal(current,original)
eye.position.set(0,12,57);eye.lookAt(0,12,78)
reflect(renderer,eye,{visible:false})
assert.equal(passes,1)
level=12.025;layer=2
const pond=pondSurface(world)
eye.position.set(0,13.6,73);eye.lookAt(0,12,78)
pond.tick(3,1.2,1);pond.reflect(renderer,eye)
assert.equal(passes,2);assert.equal(current,original)
console.log('川底の深さ、鏡像の位置と水面下の除外、描画範囲を確認')
