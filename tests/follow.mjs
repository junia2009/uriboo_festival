import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
const source=buildSync({stdin:{contents:"export {followRange} from './follow';export {bend} from './route'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm'}).outputFiles[0].text
const {followRange,bend}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
for(let step=0;step<=440;step++){
 const z=52+step*.05
 for(const offset of [-1.18,0,1.18])for(let j=0;j<32;j++){
  const r=followRange(bend(z)+offset,z,j*Math.PI/16)
  assert(r>=1.32&&r<=4.56)
 }
}
assert.equal(followRange(0,53,Math.PI),4.56)
assert(Math.abs(followRange(bend(74),74,0)-2.5)<1e-6)
assert(followRange(2.18,0,Math.PI/2)>=1.32)
console.log('月見台から蛍の池まで、中央と左右の端で32方向の追従距離を確認')
