# Riverside tea rooms, a distant arched crossing and lantern carpentry.
riverbank=coll('10 | Kawadoko')
# Sandstone revetment and projecting verandas on the water.
for i in range(5):
 for j in range(3):
  box(paving if (i+j)%2 else stone,-2.4+i*1.2,.215+j*.43,0,1.19,.419,.62)
box(wood,0,1.31,0,6,.16,.95)
for i in range(-4,5):
 box(dark,i*.695,1.76,.437,.072,.97,.074)
 box(honey,i*.695,1.73,.437,.08,.08,.081)
for h in (1.51,2.17):box(cherry,0,h,.444,6,.069,.07)
for i in (-1,1):
 x=2.46*i
 box(dark,x,1.88,-.35,.117,3.69,.116)
 box(dark,x,3.68,-.12,.11,.11,1.41)
 beam(wood,(x,3.15,-.35),(x,3.69,.36),.054)
box(indigo,0,3.73,-1.28,5.96,.14,3.42)
for j in range(12):box(verm if j%2 else indigo,-2.732+j*.497,3.48,.4,.49,.46,.042)
quay=finish('Kawadoko')
for side in [-1,1]:
 for i in range(-12,13):
  if abs(i)<2 or (i%5==0 and abs(i)>5):continue
  z=36+side*8.46
  place(quay,riverbank,6*i,3.55,z,pi if side==1 else 0)
  for j in [-1,1]:place(lamps[int((i*j)%3==0)],riverbank,6*i+2.46*j,6.77,z-side*.535,0,.91)
  if abs(i)<7:
   place(house,riverbank,i*6,4.89,z+side*2.54,-pi/2*side,1)
# Curving footbridge, modelled from short beam segments.
for j in range(-10,10):
 z=36+j*.83
 h=6.11-.0123*j*j;nextH=6.11-.0123*(j+1)**2
 beam(dark,(-54,h,z),(-54,nextH,z+.83),3.3,.31)
 for s in [-1,1]:
  x=-54+s*1.55
  box(red,x,h+.56,z,.117,1.17,.116)
  for y in [.45,1.02]:
   beam(cherry,(x,h+y,z),(x,nextH+y,z+.83),.085)
  if j%4==0:
   box(black,x,h+1.48,z,.066,.88,.061)
   place(lamps[1],riverbank,x,h+1.91,z,0,1.12)
  if j%5==0:box(wood,x,h-1.61,z,.32,3.19,.32)
place(finish('Taikobashi'),riverbank,0,0,0)
# Small paper lantern stands with wood framing.
box(dark,0,.11,0,.48,.22,.48)
box(cream,0,.49,0,.387,.62,.387)
for a in (-1,1):
 for b in (-1,1):box(wood,a*.194,.49,b*.194,.035,.64,.035)
for h in (.22,.34,.69,.8):box(wood,0,h,0,.42,.031,.42)
box(black,0,.858,0,.49,.095,.49)
andon=finish('Andon')
for x in [-26.46,-19.55,19.55,26.46]:
 for z in [30.94,41.09]:place(andon,riverbank,x,6,z,pi/4,1.12)
for s in (-1,1):
 for z in [-15,-9,-3,3,9,15]:place(andon,shops,s*2.86,0,z,.33,.88)
 for j in range(3):place(andon,hill,s*(3.38+1.22*j),12,50.39,0,.73)
# Festival pennants hanging in the gaps between stalls.
for z in [-15,-9,-3,3,9,15]:
 for s in (-1,1):
  x=s*3.25
  box(honey,x,1.66,z+.324,.048,3.33,.048)
  box(wood,x,3.24,z,.052,.047,.72)
  box(verm if (z*s)%4==1 else indigo,x,2.17,z,.02,2.07,.6)
  for offset in [-.266,.266]:box(rope,x,2.17,z+offset,.03,2.07,.015)
place(finish('Nobori'),shops,0,0,0)
