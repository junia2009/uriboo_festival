import {bend,valid} from './route'

// Camera clearance is separate from the player's walkable footprint.
// The pond is open behind the player, and the bamboo starts beyond the posts.
export function followRange(x,z,yaw){
 const s=Math.sin(yaw),c=Math.cos(yaw)
 const blend=Math.max(0,Math.min(1,(z-55)/5))
 const distance=z<=21?3.61:4.56-2.06*blend*blend*(3-2*blend)
 let range=distance
 for(let r=.1;r<distance;r+=.08){
  const u=x+s*r,v=z+c*r
  if(v>=59.9){
   if(v>=73&&Math.abs(u)<3.6)continue
   if(Math.abs(u-bend(v))<1.44)continue
  }else if(valid(u,v))continue
  range=Math.max(1.32,r-.08)
  break
 }
 return range
}
