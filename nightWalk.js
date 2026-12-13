import * as T from 'three'
import {bend} from './route'
const {sin,cos,PI,hypot}=Math
export function nightWalk(world,texture,glow,tone){
 const pool=new T.Mesh(new T.CircleGeometry(1,90),new T.ShaderMaterial({
  uniforms:{time:{value:0},wave:{value:12}},
  vertexShader:`varying vec2 v;void main(){
    v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`varying vec2 v;uniform float time,wave;
   void main(){
    vec2 p=v*vec2(4.,3.);
    float r=length(p);
    float w=sin(p.y*55.+time+sin(p.x*8.+time))*.048+sin(p.y*93.+p.x*17.-time*2.)*.017;
    float pulse=exp(-abs(r-wave)*3.);
    w+=.11*sin(24.*(r-wave))*pulse;
    float streak=exp(-abs(p.x+4.*w)*2.8);
    vec3 col=vec3(.012,.047,.069)+vec3(.24,.55,.51)*(streak*(.23+3.*w)+.12*pulse);
    col+=vec3(.22,.49,.39)*pulse*max(.0,sin(r*24.-wave*24.));
    col*=1.-smoothstep(.78,1.1,length(v))*.85;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }))
 pool.rotation.x=-PI/2;pool.scale.set(4.08,3.11,1);pool.position.set(0,12.025,77.86);world.add(pool)
 const halo=texture(64,64,c=>{
  const g=c.createRadialGradient(32,32,0,32,32,32)
  for(const [p,col] of [[0,'#ffffde'],[.09,'#ffffa8'],[.22,'#caff7380'],[1,'#99ff5000']])g.addColorStop(p,col)
  c.fillStyle=g;c.fillRect(0,0,64,64)
 })
 const geo=new T.BufferGeometry(),xyz=new Float32Array(156*3)
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 const lights=new T.Points(geo,new T.PointsMaterial({map:halo,transparent:true,size:.235,blending:T.AdditiveBlending,depthWrite:false}))
 lights.frustumCulled=false;world.add(lights)
 const gates=[61,67.2,73.4],notes=[1175,1397,1760]
 const temp=new T.Object3D(),count=27
 function batch(geometry,material){
  const m=new T.InstancedMesh(geometry,material,count)
  m.frustumCulled=false;world.add(m);return m
 }
 const bells=batch(new T.SphereGeometry(.123,16,10,0,PI*2,0,2.05),new T.MeshPhongMaterial({shininess:96,transparent:true,opacity:.76,side:T.DoubleSide,emissive:0x322127}))
 const tags=batch(new T.BoxGeometry(.099,.345,.006),new T.MeshBasicMaterial())
 const cords=batch(new T.CylinderGeometry(.005,.005,1,6),new T.MeshBasicMaterial({color:0xf1d4a1}))
 for(let i=0;i<count;i++){
  const col=new T.Color([0x9cf6ff,0xff8676,0xffedac,0x98a9ff,0xa5ffd8][i%5])
  bells.setColorAt(i,col);tags.setColorAt(i,col)
 }
 for(let j=0;j<8;j++)for(const s of [-1,1])glow(bend(60+j*2)+1.76*s,12.59,60+j*2,1.72)
 let wave=10,prev=50,elapsed=0,echo=0
 const struck=[-5,-5,-5]
 function chime(j){
  const f=notes[j]
  tone(f,1.52,.052,f*.998);tone(f*2.68,.38,.009)
  struck[j]=elapsed
 }
 return {
  call(){if(wave>3){wave=0;echo=0;chime(2)}},
  follow(eye,p){
   if(wave>=8||p.z<72.1)return false
   const rise=sin(PI*wave/8)**2
   eye.position.set(p.x+.36*sin(wave*.75),13.56+.45*rise,p.z-.45)
   eye.lookAt(0,12.76+2.9*rise,77.86)
   return true
  },
  stop(){wave=10},
  tick(dt,p,night){
   elapsed+=dt
   const t=elapsed
   if(p.z<49){prev=p.z;return}
   wave+=dt
   if(wave<3&&p.z>71&&wave>.41*(echo+1)&&echo<4)chime([1,0,1,2][echo++])
   pool.material.uniforms.time.value=t;pool.material.uniforms.wave.value=wave
   for(let j=0;j<3;j++){
    if(Math.abs(p.z-prev)<1&&(prev<gates[j])!==(p.z<gates[j])&&t-struck[j]>.54)chime(j)
    const gust=.19+.47*Math.exp(-1.7*(t-struck[j]))
    for(let k=-4;k<=4;k++){
     const i=j*9+k+4,x=bend(gates[j])+k*.333,z=gates[j],y=14.76-.12*cos(k*2+j)
     const a=gust*sin(3*t+.58*k+j)
     temp.position.set(x,y,z);temp.rotation.set(a,0,0);temp.scale.setScalar(1);temp.updateMatrix();bells.setMatrixAt(i,temp.matrix)
     temp.position.set(x,y-.35*cos(a),z-.35*sin(a));temp.rotation.set(a,.83*sin(2*t+i),0);temp.updateMatrix();tags.setMatrixAt(i,temp.matrix)
     temp.position.set(x,(15.07+y-.19)/2,z);temp.rotation.set(0,0,0);temp.scale.y=15.07-y+.19;temp.updateMatrix();cords.setMatrixAt(i,temp.matrix)
    }
   }
   for(const m of [bells,tags,cords])m.instanceMatrix.needsUpdate=true
   prev=p.z
   const rise=wave<8?sin(PI*wave/8)**2:0
   for(let i=0;i<156;i++){
    const a=i*2.4+t*(i%2?.37:-.45)*(1+.36*sin(i))+rise*2.4,r=.36+3.15*((i*67)%157)/157
    const z=60+i%15
    xyz[3*i]=i<100?r*cos(a):bend(z)+(i%2?1:-1)*(1.75+.9*sin(a))
    xyz[3*i+1]=12.28+.7*(1+sin(a*2+i)+.19*sin(i*43+t*2.5))+rise*(i<100?3+sin(a):0)
    xyz[3*i+2]=i<100?77.82+r*.78*sin(a):z+sin(a)
   }
   geo.attributes.position.needsUpdate=true
   lights.material.opacity=.61+.29*night+.1*sin(t*2)
  }
 }
}
