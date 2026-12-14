import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {buildSync} from 'esbuild'
import * as T from 'three'
const mod={exports:{}}
const src=buildSync({entryPoints:['exposure.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module',src)(createRequire(import.meta.url),mod)
const {resolution,exposure}=mod.exports

const quality=resolution()
let ratio=quality.reset(390,844,3)
assert.equal(ratio,2.25)
assert.equal(quality.tick(1.3),undefined)
for(let i=0;i<32;i++)ratio=quality.tick(1/20)??ratio
assert.ok(ratio<2.25)
for(let i=0;i<700;i++)ratio=quality.tick(1/60)??ratio
assert.equal(ratio,2.25)
assert.ok(quality.reset(3840,2160,2)<=.5)

const cam=new T.PerspectiveCamera(72,.51,.047,235),pipeline=exposure(true)
const old=cam.projectionMatrix.clone()
const begin=(w=500,dt=.016)=>pipeline.begin(cam,w,940,dt)
const first=begin()
assert.equal(first.steady,false)
first.write.setSize(500,940)
pipeline.commit(cam)
const second=begin()
assert.equal(second.steady,true)
assert.equal(second.read,first.write)
assert.notEqual(second.write,second.read)
assert.ok(second.previous.equals(old))
assert.equal(begin(490).steady,false)
assert.equal(begin(500,.12).steady,false)
cam.position.z+=3
assert.equal(begin().steady,false)
cam.position.z=0
cam.rotation.y=.65
assert.equal(begin().steady,false)
const sdr=exposure(false)
sdr.commit(cam)
assert.equal(sdr.begin(cam,500,940,.016).steady,false)
console.log('Resolution recovery, history buffers, cuts, resize and fallback passed')
