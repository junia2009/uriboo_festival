"""Bake original stall lettering into the noren atlas with Pillow."""
from PIL import Image,ImageDraw,ImageFont
import os, math
names=['金魚すくい','かき氷','太鼓遊び','りんご飴','たこ焼き','綿あめ','焼きもろこし','ラムネ','輪投げ','ヨーヨー釣り','スマートボール','花火合わせ','射的']
colors=['#a52621','#1b5880','#652856','#c02b28','#822719','#b14665','#9f4d18','#126560','#9f2515','#146378','#504481','#161944','#8d1c2c']
im=Image.new('RGB',(1024,len(names)*180))
d=ImageDraw.Draw(im,'RGBA')
f=ImageFont.truetype(os.getenv('FESTIVAL_FONT','/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'),124)
for i,name in enumerate(names):
 y=180*i
 d.rectangle((0,y,1023,y+179),colors[i])
 for x in range(1024):
  d.line((x,y,x,y+179),(32,6,12,int(20+17*math.sin(.069*x)+2*math.sin(.31*x))))
 for h in [9,170]:d.line((0,y+h,1024,y+h),'#ffd996',3)
 for x in [75,949]:
  for j in range(5):
   a=j*math.pi*.4
   u=x+math.sin(a)*21;v=y+90-math.cos(a)*21
   d.ellipse((u-13,v-13,u+13,v+13),'#ffe6a9')
  d.ellipse((x-7,y+83,x+7,y+97),'#ffe6a9')
 for j,ch in enumerate(name):
  x=512+(j-(len(name)-1)/2)*min(144,844/len(name))
  d.text((x+3,y+92),ch,'#45161c',font=f,anchor='mm',stroke_width=3)
  d.text((x,y+87),ch,'#fff1c6',font=f,anchor='mm',stroke_width=1)
im.save(os.path.join(os.path.dirname(__file__),'noren.png'))
