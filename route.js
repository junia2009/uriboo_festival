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
export function slide(p,dx,dz){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15))
 for(let i=0;i<n;i++){
  if(valid(p.x+dx/n,p.z))p.x+=dx/n
  const z=p.z+dz/n,x=p.x+bend(z)-bend(p.z)
  if(valid(x,z)){p.x=x;p.z=z}
 }
 p.y=height(p.z,p.x)
}
