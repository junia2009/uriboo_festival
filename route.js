// Walkable footprints in metres. Side branches connect only across the river.
export function height(z,x=0){
 if(Math.abs(x)>=19.36)return 6
 return Math.min(6,Math.max(0,(z-22)/2))+Math.min(6,Math.max(0,(z-38)/2))
}
export const stairs=(z,x=0)=>Math.abs(x)<19.36&&((z>22&&z<34)||(z>38&&z<50))
export const bend=z=>z<60?0:1.35*Math.sin((z-60)*Math.PI/7.2)
export function valid(x,z){
 const a=Math.abs(x)
 if(z>=59.9)return z<74.03&&Math.abs(x-bend(z))<1.19
 if(z< -27.4)return false
 if(z>50.34)return a<6.36
 if(a<2.38&&z>20.76)return true
 if(z>=34.38&&z<=37.62&&a<19.5)return true
 if(a>=19.36&&a<26.12&&z>31.22&&z<40.76)return !(x>20.64&&x<25.36&&Math.abs(z-36)<2.39)
 if(z>20.76)return false
 if(z< -22.68&&z> -26.8&&a<5.02)return Math.abs(a-3.55)>.61||Math.min(Math.abs(z+23),Math.abs(z+26))>.63
 return a<((z>19.19||z< -20.77)?1.88:2.19)
}
// World-space footprints include clearance for the player's sleeves.
// A point with radius is a guest, an extended point a rounded rectangle.
export function clearance(x,z,b){
 const dx=Math.max(0,Math.abs(x-b.x)-(b.w||0))
 const dz=Math.max(0,Math.abs(z-b.z)-(b.d||0))
 return Math.hypot(dx,dz)-b.r
}
export function free(x,z,blocks){
 return valid(x,z)&&blocks.every(b=>clearance(x,z,b)>=-1e-7)
}
export function landing(p,blocks){
 if(free(p.x,p.z,blocks))return
 // Fast travel and the end of a race can restore the player inside a crowd.
 for(let i=1;i<=36;i++)for(let j=0;j<24;j++){
  const x=p.x+i*.1*Math.cos(j*Math.PI/12),z=p.z+i*.1*Math.sin(j*Math.PI/12)
  if(free(x,z,blocks)){p.x=x;p.z=z;p.y=height(z,x);return}
 }
}
export function slide(p,dx,dz,blocks=[]){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.09))
 for(let i=0;i<n;i++){
  let z=p.z+dz/n,x=p.x+dx/n+bend(z)-bend(p.z)
  for(const b of blocks){
   const gap=clearance(x,z,b)
   if(gap>=0)continue
   if(gap+b.r<1e-9){x=p.x;z=p.z;break}
   const nx=x-b.x,nz=z-b.z
   const scale=-gap/(gap+b.r)
   x+=Math.sign(nx)*Math.max(0,Math.abs(nx)-(b.w||0))*scale
   z+=Math.sign(nz)*Math.max(0,Math.abs(nz)-(b.d||0))*scale
  }
  if(free(x,z,blocks)){p.x=x;p.z=z}
  else if(free(p.x+dx/n,p.z,blocks))p.x+=dx/n
  else if(free(p.x,z,blocks))p.z=z
 }
 p.y=height(p.z,p.x)
}
// Placement matches art/build.py, art/hill.py and art/waterfront.py.
export function fixtures(){
 const items=[]
 for(const side of [-1,1]){
  for(const z of [-22,20])items.push({x:side*2.45,z,w:.49,d:.49,r:.29})
  for(const z of [50.65,57.1])items.push({x:side*6.7,z,r:.72})
  for(let j=0;j<3;j++)items.push({x:side*(3.38+1.22*j),z:50.39,r:.48})
  for(const x of [19.55,26.46])for(const z of [30.94,41.09])items.push({x:side*x,z,r:.63})
 }
 return items
}
