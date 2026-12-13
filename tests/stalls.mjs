// Exercise the same stall handlers as the browser using a deterministic frame clock.
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import vm from 'node:vm'
const nodes={},labels=[],data=new Map()
const context=new Proxy({ellipse(...args){assert(args.length>=7)},fillText:(s,x,y)=>labels.push([s,x,y]),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
const node=id=>nodes[id]??={getContext:()=>context,getBoundingClientRect:()=>({left:0,top:0,width:720,height:800}),setPointerCapture(){}}
let now=0,frame,seed=1
const env={document:{getElementById:node,addEventListener(){}},addEventListener(){},performance:{now:()=>now},
 requestAnimationFrame:f=>{frame=f},cancelAnimationFrame(){frame=null},localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},
 Math:Object.assign(Object.create(Math),{random:()=> (seed=seed*16807%2147483647)/2147483647})}
vm.runInNewContext(buildSync({entryPoints:['stalls.js'],bundle:true,write:false,globalName:'shop'}).outputFiles[0].text,env)
const board=node('board')
function tick(n){
 for(let i=0;i<n&&frame;i++){labels.length=0;now+=40;const f=frame;frame=null;f(now)}
}
function pointer(type,x,y){board['onpointer'+type]({type:'pointer'+type,pointerId:1,clientX:x,clientY:y})}
const down=(x,y)=>pointer('down',x,y),move=(x,y)=>pointer('move',x,y),up=()=>pointer('up',0,0)
for(const hard of [false,true])for(const id of [0,1,2,4,12,13,14,15,16]){
 env.shop.openStall(id,'屋台',()=>{})
 if(hard)node('mode').onclick()
 node('go').onclick();tick(2)
 assert.equal(node('go').hidden,true)
 if(id===16){
  down(12,12);up();tick(1)
  for(let j=0;j<8;j++){
   const row=Math.floor(j/4)
   const x=120+160*(j%4)+Math.sin((.12+.48*j)*[2.05,1.42][row]*(hard?1.58:1)+row*2)*[62,43][row]
   down(360,600);move(x,200+190*row);up();tick(12)
  }
  tick(9)
  assert(node('score').textContent.includes('55点'))
 }else if(id===12){
  for(let j=0;j<7;j++){
   const row=2-Math.floor(j/3),x=144+j%3*216+Math.sin((.08+.84*j+.64)*(hard?2.15:1.35)+row*2)*(row===0?76:hard?51:row===1?41:0)
   down(300,300);move(300+(360-x)/1.95,300+(710-184-149*row)/2.65);up();tick(21)
  }
 }else if(id===14){
  for(let j=0;j<6;j++){down(360,370);up();tick(6);down(555,450);up();tick(210)}
 }else if(id===15){
  for(let j=0;j<12;j++){
   const grid=labels.filter(([v])=>['梅','波','月','藤','葉'].includes(v))
   const adj=([k,x,y])=>grid.filter(([l,u,v])=>k===l&&Math.abs(x-u)+Math.abs(y-v)===106)
   const mid=grid.find(q=>adj(q).length>=2)
   assert.ok(mid,'board must have a legal move')
   const [a,b]=adj(mid);down(a[1],a[2]);move(mid[1],mid[2]);move(b[1],b[2]);up();tick(12)
  }
 }else{
  if(id===13){down(110,380);for(let i=1;i<=22;i++){move(110,380-i*11);tick(1)}up()}
  if(id===4){down(144,218);up();tick(60);down(144,218);up()}
  if(id===0){down(355,360);up();down(346,359);tick(7);up()}
  tick(1100)
 }
 assert.equal(node('go').hidden,false,'end '+id)
 console.log(id,hard?'上級':'並',node('score').textContent)
 node('go').onclick();tick(3);assert.equal(node('go').hidden,true)
 node('back').onclick();assert.equal(env.shop.playing,false)
}
assert(env.shop.stamps.has(12))
assert(data.has('yoiBest13')&&data.has('yoiHard13'))
