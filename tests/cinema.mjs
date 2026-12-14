import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import * as T from 'three'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const mod={exports:{}},nodes={}
const source=buildSync({entryPoints:['cinema.js'],bundle:true,write:false,format:'cjs',external:['three']}).outputFiles[0].text
new Function('require','module','document',source)(createRequire(import.meta.url),mod,
 {getElementById:id=>nodes[id]??={style:{}}})
let finale=0,credits=0
const film=mod.exports.cinema(()=>finale++,()=>credits++)
const eye=new T.PerspectiveCamera(72,.54,.047,235)
film.start()
for(let frame=0;frame<54*30+1;frame++){
 film.tick(eye,1/30)
 assert(eye.position.toArray().every(Number.isFinite))
 assert(Math.abs(eye.quaternion.length()-1)<.00001)
 const {y,z}=eye.position
 if(z>28&&z<31)assert(y>4.65)
 if(z>74)assert(y>12.5)
 if(z< -20)assert(z< -22.5)
 assert(nodes.curtain.style.opacity>=0&&nodes.curtain.style.opacity<=1)
}
assert.equal(finale,1);assert.equal(credits,1);assert(film.done)
film.stop();assert(nodes.film.hidden)
const wav=readFileSync('score.wav')
assert.equal(wav.readUInt32LE(24),22050)
assert.equal(wav.readUInt32LE(40),86*22050*2)
for(const [a,b] of [[0,32],[32,40],[40,48],[48,56],[56,64],[64,72],[72,73],[73,74],[74,82],[82,83],[83,86]]){
 let peak=0
 for(let i=a*22050;i<b*22050;i++)peak=Math.max(peak,Math.abs(wav.readInt16LE(44+2*i)))
 assert(peak>9000&&peak<32767)
}
console.log('全54秒のカメラ軌道、花火、終幕、合成音11区間を確認')
