# Local origin of the procession is the bridge deck. The runtime moves this root.
parade=coll('11 | Togyo')
lacquer=mat('Roiro','28151f',.06,.31)
gild=mat('Kinpaku','ffba45',.42,.6)
cord=mat('Murasaki','853580',.1)
for s in [-1,1]:
 box(black,0,1.433,s*.493,4.82,.114,.12)
 for k in [-1,1]:
  box(gild,k*2.35,1.433,s*.493,.14,.119,.126)
  for j in range(4):box(rope,k*(.56+.045*j),1.433,s*.493,.028,.136,.141)
 box(wood,s*.56,1.53,0,.115,.099,1.64)
for y,w,h,m in [(1.62,1.62,.115,lacquer),(1.7,1.64,.04,gild),(1.78,.92,.12,red),(2.18,.82,.72,paper),(2.58,1.09,.08,lacquer),(2.65,1.22,.055,gild)]:
 box(m,0,y,0,w,h,w)
for k in range(4):
 a=k*pi/2
 def side(x,y,z):return (x*cos(a)-z*sin(a),y,x*sin(a)+z*cos(a))
 for j in range(-5,6):
  beam(lacquer,side(.074*j,1.84,.42),side(.074*j,2.54,.42),.026)
  beam(gild,side(j*.14,1.71,.755),side(j*.14,2,.755),.029)
 for y in (1.92,2.16,2.4,2.51):beam(red,side(-.44,y,.43),side(.44,y,.43),.034)
 for y in (1.8,1.975):beam(red,side(-.79,y,.756),side(.79,y,.756),.049)
 beam(lacquer,side(.46,1.74,.46),side(.46,2.61,.46),.098)
 for y in (1.82,2.47,2.55):orb(gild,*side(.46,y,.46),.084,.043)
 for j in range(-10,11):
  u=j/10
  edge=side(u*.94,2.66+.17*u**4,.94)
  mid=side(u*.53,2.83+.05*u**4,.53)
  top=side(u*.088,3.14,.088)
  beam(lacquer,edge,mid,.115,.083);beam(lacquer,mid,top,.094,.062)
  if j%5==0:beam(gild,edge,mid,.024);beam(gild,mid,top,.023)
  if j<10:beam(gild,edge,side((u+.1)*.94,2.66+.17*(u+.1)**4,.94),.043)
 beam(cord,side(.88,2.81,.88),side(.65,1.75,.65),.071)
 for j in range(6):
  orb(gild,*side(.9,2.67-.13*j,.9),.026,.04,8)
 orb(gild,*side(.9,1.91,.9),.079,.087)
 orb(verm,*side(.9,1.74,.9),.056,.12)
 orb(scarlet,*side(0,2.33,.71),.142,.194)
 for y in [2.15,2.51]:orb(black,*side(0,y,.71),.092,.034)
lathe(gild,0,3.11,0,[(0,.23),(.1,.13),(.18,.07)])
orb(gild,0,3.4,0,.139,.23)
orb(gild,.136,3.58,0,.086,.083)
beam(gild,(.18,3.59,0),(.311,3.56,0),.04)
for k in [-1,1]:
 for i in range(7):
  beam(gild,(0,3.38,k*.06),(-.32+i*.068,3.55+.037*i,k*(.65-.04*i)),.064,.034)
  beam(gild,(-.07,3.39,0),(-.52,3.32+.023*i,k*.025*i),.026)
place(finish('Mikoshi'),parade,0,6,35)
# Winding bamboo walk and a pool at the north edge of the plateau.
garden=coll('12 | Hotaru')
from random import Random
rng=Random(301)
bamboo=mat('Take','34645a',.08)
joint=mat('Fushi','668152',.11)
soil=mat('Koke','163035',.14)
box(soil,0,11.63,73,25,.65,27)
box(slate,0,11.87,60,6,.26,1)
for j in range(37):
 z=60+j*.4
 x=1.35*sin((z-60)*pi/7.2)
 for s in (-1,1):
  box(stone if (j+int(s>0))%3 else paving,x+.67*s,11.991,z,1.324,.079,.387)
  if j%5==0:place(andon,garden,x+1.76*s,12,z,pi/4,.91)
place(finish('RoJi'),garden,0,0,0)
for j in range(14):
 lathe(bamboo,0,j*.61,0,[(0,.078),(.6,.071)],8)
 lathe(joint,0,j*.61+.59,0,[(0,.085),(.034,.085)],8)
 if j>3:
  a=j*2.4
  beam(bamboo,(0,j*.61,0),(.65*sin(a),j*.61+.49,.65*cos(a)),.024)
  for i in range(-3,4):
   u=(.58*sin(a),j*.61+.43,.58*cos(a))
   beam(joint if i%3 else leaf,u,(u[0]+.37*sin(a+i*.49),u[1]-.18+.05*i,u[2]+.37*cos(a+i*.49)),.077,.015)
stalk=finish('Bamboo')
for s in (-1,1):
 for i in range(74):
  z=rng.uniform(60.2,83)
  x=1.35*sin((z-60)*pi/7.2) if z<74 else 0
  x+=s*rng.uniform(2.32 if z<73 else 4.93,10)
  o=place(stalk,garden,x,11.81,z,rng.random()*6.28,rng.uniform(.65,1.45))
  o.rotation_euler.y=rng.uniform(-.081,.081)
for j in range(28):place(stalk,garden,rng.uniform(-7,7),11.8,rng.uniform(81.5,84),j,rng.uniform(.6,1.3))
for j in range(44):
 a=j*pi/22
 orb(stone if j%3 else slate,4.05*sin(a),12,77.86+3.1*cos(a),.36+rng.random()*.21,.13+rng.random()*.31,9)
for z in [61,67.2,73.4]:
 x=1.35*sin((z-60)*pi/7.2)
 for s in [-1,1]:
  box(wood,x+s*1.65,13.6,z,.121,3.2,.121)
  for h in [12.37,14.91]:box(rope,x+s*1.65,h,z,.134,.102,.134)
 box(honey,x,15.09,z,3.81,.13,.13)
 box(black,x,15.23,z,4.03,.138,.51)
place(finish('HotaruIke'),garden,0,0,0)
