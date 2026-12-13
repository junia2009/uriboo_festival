# A hillside approach above the river. Heights are mirrored by route.js.
hill=coll('09 | Tsukimizaka')
cherry=mat('Benigara','b1291e')
paving=mat('Andesite','575166')
plank=mat('Deck','804233')
moss=mat('Slope','223742')
# One-metre runs of stairs. Keep the upper lip aligned to the next tread.
for j in range(3):
 box(paving,0,(j+1)/6-.17,(j+.5)/3,5.8,.34,.335)
 box(stone,0,(j+1)/6-.028,j/3,5.8,.048,.038)
for k in [-1,1]:
 x=k*2.77
 box(cherry,x,.54,.36,.12,1.14,.12)
 box(black,x,1.14,.36,.15,.08,.15)
 for h in [.45,.93]:beam(cherry,(x,h,0),(x,h+.5,1),.1)
 beam(brass,(x,.994,0),(x,1.494,1),.033)
step=finish('Kaidan')
for start,h in [(22,0),(38,6)]:
 for j in range(12):
  place(step,hill,0,h+j/2,start+j)
  if j%3==1:
   for s in [-1,1]:place(toro,hill,s*3.21,h+j/2,start+j+.35,pi/4,.76)
 for s in [-1,1]:
  beam(moss,(s*6,h-.35,start),(s*6,h+5.65,start+12),6.5,.7)
  box(moss,s*6,h-2,start+6,6.5,3.2,11.9)
place(finish('Embankment'),hill,0,0,0)
# Linked rail sections, turned brass terminals and timber planking.
for j in range(5):box(plank if j%2 else wood,0,-.101,j*.2-.4,5.85,.2,.195)
for s in [-1,1]:
 box(dark,s*2.71,-3.46,0,.21,6.84,.23)
 box(cherry,s*2.74,.51,0,.115,1.11,.115)
 for y in [.26,.83]:box(cherry,s*2.74,y,0,.11,.091,1)
 box(black,s*2.74,.91,0,.145,.063,1)
 lathe(brass,s*2.74,1,0,[(0,.079),(.091,.09),(.15,.045),(.221,.009)],8)
deck=finish('Hashi')
# Replace the inside rail at the crossing with an open landing.
for j in range(20):box(plank if j%2 else wood,0,-.1,j*.2-1.9,6.04,.2,.195)
place(finish('Crossing'),hill,0,6,36)
for s in [-1,1]:
 for j in range(16):
  place(deck,hill,s*(j+3.5),6,36,pi/2)
  if j%3==0:
   for k in [-1,1]:
    x=s*(j+3.5);z=36+k*2.74
    box(black,x,7.55,z,.065,1.4,.065)
    box(black,x,8.23,z,.062,.055,.79)
    place(lamps[j%2],hill,x,7.76,z+k*.34,0,1.17)
 box(paving,23*s,5.76,36,8,.48,11)
 for j in range(6):box(dark,s*23,3,31.2+1.87*j,7.42,5.82,.23)
 for k in [-1,1]:
  box(cherry,23*s,6.71,36+k*5.39,8,.1,.1)
  for j in range(9):box(cherry,s*(19+j),6.42,36+k*5.39,.11,.96,.11)
 for j in range(10):box(cherry,s*26.91,6.42,31.5+j,.11,.96,.11)
 box(cherry,s*26.91,6.74,36,.1,.1,11)
# Observation terrace and rail
box(paving,0,11.72,55,15,.56,10)
for x in [-5.2,5.2]:box(cherry,x,12.78,50.08,4.48,.11,.11)
for s in [-1,1]:
 for j in range(5):box(wood,s*(3.15+j),12.46,50.08,.12,.98,.12)
 for j in range(11):box(cherry,s*7.3,12.46,50+j,.13,1,.13)
 box(black,s*7.3,12.96,55,.16,.12,10)
 for z in [50.65,57.1]:place(toro,hill,s*6.7,12,z,pi/4)
 box(moss,s*11,5.57,56,7,12.1,12)
box(moss,0,4.95,56,10,12.7,11)
place(finish('Tsukimi'),hill,0,0,0)
# Three-storey temple with hip roofs and tapering finial.
for k in range(4):
 a=k*pi/2
 def edge(x,y,z):return (x*cos(a)-z*sin(a),y,x*sin(a)+z*cos(a))
 for i in range(-9,10):
  u=i/9
  beam(tile,edge(u*4.2,3.84+.77*u**4,4.2),edge(u*1.55,5.86,1.55),.52,.22)
  beam(ridge,edge(u*4.2,3.98+.77*u**4,4.2),edge(u*1.55,5.99,1.55),.078)
  beam(red,edge(u*4.07,3.56+.77*u**4,4.07),edge(u*1.55,5.58,1.55),.115,.15)
  beam(wood,edge(u*2.3,.28,2.26),edge(u*2.3,3.37,2.26),.087)
 for h,r in [(.56,2.79),(1.11,2.79),(3.06,2.4),(3.38,2.76)]:
  beam(red,edge(-r,h,r),edge(r,h,r),.13)
 for i in range(-4,5):
  beam(cherry,edge(i*.68,.22,2.79),edge(i*.68,1.23,2.79),.12)
  if i%2==0:beam(cherry,edge(i*.55,.2,2.39),edge(i*.55,3.25,2.39),.21)
box(dark,0,.18,0,5.82,.36,5.82)
box(paper,0,1.89,0,4.44,2.62,4.44)
box(dark,0,3.42,0,6,.32,6)
floor=finish('Sanju')
for x,y,z,scale in [(15,.2,17,1.21),(-43,2,-51,.92)]:
 for i in range(3):place(floor,hill,x,y+i*4.78*scale,z,0,scale*(1-i*.085))
 lathe(brass,x,y+14*scale,z,[(0,1.6),(1.8,.34),(5.6,.08)],8)
 for i in range(7):lathe(brass,x,y+14*scale+1.7+i*.414,z,[(0,.69-.068*i),(.12,.6-.068*i)],12)
place(finish('Sorin'),hill,0,0,0)
# Drum tower.
box(red,0,.56,0,4.2,1.12,4.2)
for i in range(-3,4):
 for s in [-1,1]:
  box(white,i*.62,.56,2.11*s,.31,1.11,.04)
  box(white,2.11*s,.56,i*.62,.04,1.11,.31)
for s in [-1,1]:
 for k in [-1,1]:
  box(wood,s*1.7,2.55,k*1.7,.15,3.04,.15)
  for i in [-1,0,1]:place(lamps[i%2],hill,23+1.71*s,9.5,36+1.25*i,0,1.3)
 box(cherry,1.7*s,1.97,0,.13,.1,3.46)
 box(cherry,0,1.97,1.7*s,3.46,.1,.13)
box(black,0,4.08,0,4.95,.26,4.95)
for i in range(7):box(tile,0,4.27+i*.17,0,4.78-i*.65,.18,4.78-i*.65)
lathe(red,0,1.12,0,[(0,.78),(.65,.93),(1.38,.76)],20)
lathe(white,0,2.47,0,[(0,.78),(.14,.78)],20)
place(finish('Yagura'),hill,23,6,36)
