# Work surfaces, equipment and offerings. Local -X points towards the customer.
goods=coll('07 | Mise'); court=coll('08 | Keidai')
glass=mat('Ramune','349e9e',.17,.22); water=mat('Minamo','17617b',.23)
sugar=mat('Mizuame','dd2114',.06,.26); pink=mat('Ichigo','ff8495',.28)
ice=mat('Kori','c7edff',.35); gold=mat('Kin','ffc241',.14)
leaf=mat('Matsu','1b4941'); matcha=mat('Wakaba','88a44a')
def pot(m,x,y,z,r,h):
 lathe(m,x,y,z,[(0,r*.57),(.23*h,r*.77),(.85*h,r),(h,r),(h*1.04,r*.9)],12)
def orb(m,x,y,z,r,h,n=12):
 lathe(m,x,y,z,[(h*sin(k*pi/8),r*cos(k*pi/8)) for k in range(-3,4)],n)
def repeat(obj,i,positions):
 for s,ids in [(-1,[0,4,2,5,7,8]),(1,[3,1,6,9,10,11])]:
  for j,kind in enumerate(ids):
   if i!=kind:continue
   for x,y,z,a,size in positions:place(obj,goods,s*(4.08+x),.976+y,12-j*6+z*s,pi*(s<0)+a,size)
def one(i,name):
 repeat(finish(name),i,[(0,0,0,0,1)])
# Lacquered fish trough with spare nets, enamel bowls and a bamboo rail.
box(water,-.86,.085,0,.92,.155,2.96)
for s in [-1,1]:
 box(red,-.86+s*.47,.106,0,.052,.21,3.06);box(red,-.86,.106,s*1.5,.94,.21,.055)
 box(brass,-.86+s*.47,.19,0,.058,.018,3.04)
 for j in range(5):pot(white if j%2 else indigo,-.78,.038*j,s*1.79,.175,.12)
for i in range(4):
 x=-1.14+i*.17
 lathe(verm,x,.03,-1.79,[(0,.086),(.035,.086)])
 lathe(white,x,.067,-1.79,[(0,.073),(.005,.073)])
 box(red,x,.042,-1.962,.024,.02,.19)
one(0,'Kingyo')
# Cast-iron ice shaver with flywheel and threaded spindle.
box(jade,-.69,.04,0,.64,.08,.84)
for k in [-1,1]:
 lathe(jade,-.65,.06,k*.31,[(0,.089),(.1,.055),(.63,.045),(.72,.075)])
 box(brass,-.65,.4,k*.31,.13,.044,.13)
box(jade,-.65,.78,0,.16,.13,.82)
lathe(black,-.65,.09,0,[(0,.022),(.89,.026)])
lathe(ice,-.65,.36,0,[(0,.218),(.28,.218)])
for y in [.31,.65]:lathe(jade,-.65,y,0,[(0,.254),(.047,.254)])
for i in range(24):
 def wheel(j):return (-1.06,.57+.34*sin(j*pi/12),.34*cos(j*pi/12))
 beam(red,wheel(i),wheel(i+1),.037)
 if i%4==0:beam(brass,(-1.06,.57,0),wheel(i),.023)
beam(wood,wheel(3),(-1.27,.81,.24),.056)
for k in [-1,1]:
 for j,m in enumerate([pink,glass,matcha,gold]):
  z=k*(.73+j*.35)
  lathe(m,-.45,.01,z,[(0,.094),(.34,.094),(.42,.045),(.5,.045)])
  box(cream,-.45,.23,z,.195,.115,.106)
  pot(indigo,-1.02,0,z,.156,.16)
  orb(ice,-1.02,.18,z,.15,.155)
  orb(m,-1.02,.27,z,.124,.079)
one(1,'Kakigori')
lathe(verm,0,0,0,[(0,.3),(.15,.372),(.35,.372),(.54,.3)],20)
for y in [.02,.48]:lathe(black,0,y,0,[(0,.346),(.052,.346)],20)
lathe(white,0,.528,0,[(0,.324),(.024,.324)],24)
for j in range(16):
 a=j*pi/8
 orb(brass,.348*cos(a),.5,.348*sin(a),.02,.02,6)
for k in [-1,1]:beam(honey,(-.24,.581,.12*k),(.28,.581,.05*k),.035)
repeat(finish('Taiko'),2,[(-.8,0,z,.3*z,1 if z==0 else .83) for z in [-1.37,-.69,0,.69,1.37]])
# Candy display.
for j in range(3):box(wood,-1.18+.36*j,.055+.065*j,0,.35,.11+.13*j,3.8)
one(3,'AmeStand')
lathe(honey,0,0,0,[(0,.009),(.32,.009)],6)
orb(sugar,0,.33,0,.124,.13);orb(cream,-.09,.4,.036,.019,.027,6)
repeat(finish('Ringo'),3,[(-1.18+.36*j,.11+.13*j,(k-5)*.342,.4*k,1-.13*(k%3)) for j in range(3) for k in range(11)])
box(black,-.82,.073,0,.95,.14,2.38)
for k in [-1,1]:
 box(honey,-.82,.04,1.61*k,.98,.08,.62)
 for j,m in enumerate([white,red,dark]):
  lathe(m,-.56,.09,1.61*k+j*.19-.19,[(0,.08),(.29,.08),(.32,.032),(.404,.012)],10)
one(4,'Teppan')
orb(honey,0,0,0,.09,.074,8)
orb(wood,0,.035,0,.081,.046,8)
for k in [-1,1]:beam(white,(-.05,.072,k*.027),(.047,.078,k*.027),.009)
box(matcha,0,.083,0,.026,.01,.018)
repeat(finish('Tako'),4,[(-1.14+i*.212,.15,j*.21,i+j,1) for i in range(4) for j in range(-5,6)])
pot(ridge,-.81,0,0,.48,.35)
lathe(black,-.81,.36,0,[(0,.426),(.018,.426)])
lathe(brass,-.81,.36,0,[(0,.088),(.12,.088)])
for k in [-1,1]:box(pink,-.8,.11,k*1.31,.64,.22,1.42)
one(5,'Wata')
for m,side in [(pink,-1),(ice,1)]:
 box(honey,0,.18,0,.016,.35,.016)
 for j in range(3):orb(m,.03*sin(j*3),.36+j*.1,0,.145,.174)
 repeat(finish('Cloud'),5,[(-.8,.22,side*(.76+k*.36),k,1) for k in range(4)])
box(black,-.8,.08,0,.92,.16,3.48)
for i in range(6):box(ridge,-1.18+i*.152,.18,0,.018,.023,3.45)
one(6,'Sumi')
box(honey,0,0,0,.8,.021,.021)
for j in range(9):
 for k in range(7):
  a=k*2*pi/7
  box(gold if (k+2*j)%9 else honey,-.18+.054*j,.059*cos(a),.059*sin(a),.05,.051,.05)
repeat(finish('Kibi'),6,[(-.87,.268,j*.245,0,1) for j in range(-6,7)])
for k in [-1,1]:
 box(jade,-.84,.14,k*.97,.97,.28,1.76);box(water,-.84,.283,k*.97,.91,.01,1.69)
 for j in range(11):box(ice,-1.15+.065*(j%3),.288,k*(.22+j*.145),.094,.065,.102)
one(7,'Cooler')
lathe(glass,0,0,0,[(0,.068),(.22,.071),(.28,.035),(.34,.057),(.4,.034),(.43,.045)])
lathe(white,0,.125,0,[(0,.073),(.071,.073)])
lathe(indigo,0,.416,0,[(0,.051),(.043,.051)])
repeat(finish('Soda'),7,[(-.8+.21*i,.10,k*.195,0,1) for k in range(-9,10) if k for i in range(2)])
# Side courtyards in the shrine grounds: votive plaques, rest bench, purification basin.
for k in [-1,1]:
 box(wood,0,1.16,k*1.39,.14,2.32,.14)
for y in [.72,1.18,1.64,2.1]:box(dark,0,y,0,.12,.085,2.83)
for k in [-1,1]:beam(tile,(0,2.58,0),(.58*k,2.17,0),3.3,.102)
for i in range(3):
 for j in range(8):
  z=j*.328-1.15;y=.92+i*.46
  beam(rope,(-.1,y,z),(-.1,y+.26,z),.016)
  box(honey if (i+j)%3 else wood,-.11,y,z,.04,.177,.262)
  for k in [-1,1]:beam(honey,(-.11,y+.09,z+.113*k),(-.11,y+.15,z),.038,.075)
  for k in range(3):box(dark,-.131,y,z+(k-1)*.054,.007,.036+.042*((i+j+k)%2),.014)
place(finish('Ema'),court,6.4,0,-24.52)
lathe(stone,0,0,0,[(0,.89),(.22,.75),(.81,.94),(.89,.94)],8)
lathe(water,0,.895,0,[(0,.813),(.01,.813)],8)
for k in [-1,1]:box(honey,k*.43,.945,0,.057,.062,1.64)
for j in range(-2,3):
 beam(rope,(-.61,1.01,j*.271),(.49,1.01,j*.271),.029)
 pot(honey,.39,.986,j*.271,.093,.117)
box(leaf,-.82,.86,0,.16,1.72,.16);beam(leaf,(-.82,1.63,0),(-.04,1.47,0),.102)
box(glass,-.04,1.18,0,.026,.58,.026)
place(finish('Temizu'),court,-6.15,0,-24.5)
for i in range(3):box(wood,0,.48,i*.19-.19,2.2,.069,.172)
for k in [-1,1]:box(dark,k*.82,.22,0,.16,.45,.55)
place(finish('Engawa'),court,4.85,0,20.8)
for s in [-1,1]:
 for z in [-27.1,-22.4]:place(toro,court,s*5.55,0,z,pi/4,.7)
# Prize shelves, rope rings, striped balloons, pin boards and star shells.
palette=[scarlet,ice,gold,glass,pink]
for i in range(3):
 x=-1.17+i*.32
 box(honey,x,.06+i*.08,0,.32,.12+i*.16,3.44)
 for j in range(-3,4):
  z=j*.48
  lathe(brass,x,.12+i*.16,z,[(0,.041),(.3,.041),(.32,.028)])
  orb(palette[(j+i)%5],x,.43+i*.16,z,.065,.065)
for i in range(4):
 for j in range(20):
  a=j*pi/10;b=a+pi/10
  beam(rope if i%2 else red,(-.94+.255*sin(a),.032+i*.045,1.79+.255*cos(a)),(-.94+.255*sin(b),.032+i*.045,1.79+.255*cos(b)),.034)
one(8,'Wanage')
box(water,-.85,.114,0,.92,.22,3.7)
for k in [-1,1]:
 box(jade,-.85+.48*k,.15,0,.068,.3,3.8)
 box(jade,-.85,.15,k*1.86,.99,.3,.08)
for j in range(10):
 for i in range(2):
  x=-1.08+.43*i;z=-1.62+j*.35+.1*i
  orb(palette[(j+i*2)%5],x,.306,z,.17,.184)
  lathe(white,x,.306,z,[(-.019,.171),(.01,.171)])
  box(rope,x,.531,z,.012,.107,.012)
one(9,'YoYo')
for j in range(-1,2):
 z=j*1.2
 box(verm,-.85,.075,z,1.08,.15,1.11)
 box(jade,-.85,.155,z,.99,.024,1.02)
 for i in range(6):
  for k in range(6):
   lathe(brass,-1.23+i*.15,.16,z-.41+k*.157+.063*(i%2),[(0,.014),(.06,.014)],6)
 for i in range(4):orb(ice,-1.27,.226,z-.16+.112*i,.054,.054)
one(10,'SmartBall')
for j in range(-4,5):
 for i in range(2):
  x=-1.13+i*.48;z=j*.41
  lathe(black,x,0,z,[(0,.15),(.116,.15)])
  orb(palette[(j+i)%5],x,.263,z,.19,.19)
  lathe(brass,x,.444,z,[(0,.046),(.084,.046)])
one(11,'Hanabi')
# Prize shelf just inside the southern torii, west of the approach.
for obj in [frame,covers[0],signs[12]]:place(obj,shops,-4.08,0,17.38,pi)
for k in [-1,1]:
 place(lamps[1],fest,-2.54,1.87,17.38+1.99*k,0,1.1)
 box(honey,-.78,.54,k*1.74,.067,1.08,.075)
for j in range(3):
 y=.045+j*.35
 box(black,-.78,y,0,.47,.049,3.52)
 box(brass,-1.017,y,0,.009,.027,3.52)
 for i in range(-3,4):
  z=i*.49
  if (i+j)%2:
   box(glass if j==1 else red,-.78,y+.15,z,.18,.244,.22)
   box(cream,-.78,y+.15,z,.19,.048,.221)
   box(white,-.78,y+.15,z,.19,.25,.024)
  else:
   orb(gold if j==2 else sugar,-.78,y+.156,z,.138,.149)
   orb(white,-.889,y+.187,z,.038,.066)
   for k in [-1,1]:orb(black,-.921,y+.199,z+.032*k,.01,.012,6)
place(finish('Shateki'),goods,-4.08,.976,17.38,pi)
