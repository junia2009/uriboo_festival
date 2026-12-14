import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=name=>import('data:text/javascript;base64,'+readFileSync(new URL('../'+name+'.js',import.meta.url)).toString('base64'))
const {parties,companionPath,parade,makeParty}=await load('visitors')
const {valid}=await load('route')
assert.equal(new Set(parties.flat().map(a=>a.line)).size,22)
assert.ok(parties.every(pair=>pair.length===2&&!pair[0].child))
for(const fps of [15,60]){
 const groups=parties.slice(0,7).map((_,id)=>makeParty(id))
 const stopped=new Set()
 for(let frame=0;frame<fps*210;frame++){
  const old=groups[2].distance
  groups[2].greeting=frame<fps*3?1:0
  parade(groups,1/fps)
  if(groups[2].greeting)assert.equal(groups[2].distance,old)
  for(const g of groups){
   if(g.stop)stopped.add(g.id)
   assert.ok(g.gap>2.35)
   const a=companionPath(g,false),b=companionPath(g,true)
   assert.ok(valid(a.x,a.z)&&valid(b.x,b.z))
   assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>=.679&&Math.hypot(a.x-b.x,a.z-b.z)<1)
  }
 }
 assert.equal(stopped.size,7)
 assert.ok(groups.every(g=>g.distance>100))
}
console.log('22 replies, 7 moving pairs, paths, stops and greetings passed')
