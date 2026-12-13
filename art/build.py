"""Run in Blender 4.3 from repository root. Units are metres, camera faces +Y."""
import bpy, math, os
from math import sin,cos,pi
from mathutils import Vector
D=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
def coll(name):
 c=bpy.data.collections.new(name);scene.collection.children.link(c);return c
town=coll('01 | Machiya');shops=coll('02 | Yatai');fest=coll('03 | Chochin')
temple=coll('04 | Jinja');road=coll('05 | Sando');studio=coll('06 | Lighting')
def mat(name,hexcode,glow=0,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 rgb=[(v/255)**2.2 for v in bytes.fromhex(hexcode)]+[1]
 m.diffuse_color=rgb
 b=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',rgb),('Metallic',metal),('Roughness',.38 if metal else .79),('Emission Color',rgb),('Emission Strength',glow)]:b.inputs[k].default_value=v
 return m
wood=mat('Cedar','673620');dark=mat('Cypress','341e1a');honey=mat('Hinoki','bc733e');red=mat('Shu','c03919')
tile=mat('Kawara','2b2b3d');ridge=mat('Ibushi','444053');white=mat('Shikkui','eacda3')
brass=mat('Kanagu','e19b39',.15,.55);black=mat('Urushi','23171c')
paper=mat('Shoji','ffae50',1.1);cream=mat('Washi','ffc873',1.7);scarlet=mat('Beni','ff4b19',1.3)
stone=mat('Granite','736879');slate=mat('Pavement','393643');rope=mat('Shimenawa','d39a53')
indigo=mat('Aizome','20233c');verm=mat('Akane','95241b');jade=mat('Seiji','255456')
noren=mat('Noren','ffffff',.36)
nodes=noren.node_tree.nodes;tex=nodes.new('ShaderNodeTexImage')
tex.image=bpy.data.images.load(os.path.join(D,'noren.png'));tex.image.pack()
for slot in ['Base Color','Emission Color']:noren.node_tree.links.new(tex.outputs[0],nodes.get('Principled BSDF').inputs[slot])
# Work in browser coordinates (X, height, Z), convert mesh data once to Z-up.
def xyz(x,y,z):return (x,-z,y)
parts={}
def add(m,v,f,uv=None):
 a,b,t=parts.setdefault(m,([],[],[]));off=len(a)
 a.extend(xyz(*p) for p in v);b.extend(tuple(off+i for i in q) for q in f)
 if uv:t.extend(uv)
def box(m,x,y,z,w,h,d):
 add(m,[(x+i*w/2,y+j*h/2,z+k*d/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],
 [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
def lathe(m,x,y,z,profile,n=12):
 v=[(x+r*cos(2*pi*j/n),y+h,z+r*sin(2*pi*j/n)) for h,r in profile for j in range(n)]
 f=[]
 for l in range(len(profile)-1):
  for j in range(n):
   a=l*n+j;b=l*n+(j+1)%n;f.append((a,a+n,b+n,b))
 k=len(v)-n
 f.extend([tuple(range(n)),tuple(reversed(range(k,k+n)))])
 add(m,v,f)
def beam(m,a,b,w,d=None):
 a,b=Vector(a),Vector(b);u=(b-a).normalized()
 v=u.cross(Vector((0,1,0)) if abs(u.y)<.98 else Vector((0,0,1))).normalized()
 t=u.cross(v)
 add(m,[p+v*i*w/2+t*j*(d or w)/2 for p in [a,b] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
def finish(name):
 meshes=[]
 for m,(v,f,uv) in parts.items():
  mesh=bpy.data.meshes.new(name+'_'+m.name);mesh.from_pydata(v,[],f);mesh.materials.append(m)
  if uv:
   layer=mesh.uv_layers.new()
   for l in mesh.loops:layer.data[l.index].uv=uv[l.vertex_index]
  mesh.update();meshes.append(mesh)
 parts.clear();return (name,meshes)
def place(asset,c,x,y,z,angle=0,scale=1):
 name,meshes=asset
 root=bpy.data.objects.new(name,None);c.objects.link(root);root.empty_display_size=.12
 root.location=xyz(x,y,z);root.rotation_euler.z=angle;root.scale=(scale,)*3
 for mesh in meshes:
  o=bpy.data.objects.new(mesh.name,mesh);c.objects.link(o);o.parent=root
 return root
# Lattice facade, projecting balcony, two tiled eaves.
box(dark,2,2.9,0,3.96,5.8,5.98)
for y in [1.38,4.31]:
 box(paper,0,y,0,.07,1.9,5.6)
 for i in range(-17,18):box(wood,-.08,y,i*.16,.11,2.12,.047)
 for i in range(-3,4):box(dark,-.12,y+i*.32,0,.14,.05,5.76)
 for i in [-2.87,-1.41,0,1.41,2.87]:box(dark,-.15,y,i,.21,2.69,.152)
 box(white,-.04,y+1.19,0,.14,.34,5.7)
 for i in range(-7,8):beam(wood,(-.92,y+1.21,i*.39),(.1,y+1.48,i*.39),.09,.12)
 beam(tile,(-1.06,y+1.29,0),(.24,y+1.61,0),5.98,.135)
 for i in range(-14,15):beam(ridge,(-1.09,y+1.37,i*.206),(.24,y+1.69,i*.206),.076,.061)
 box(dark,-.99,y+1.22,0,.13,.15,6)
box(wood,-.4,3.04,0,.87,.115,5.7)
for i in range(-15,16):box(dark,-.81,3.42,i*.18,.056,.77,.05)
for y in (3.16,3.78):box(wood,-.81,y,0,.105,.095,5.7)
house=finish('Machiya')
for s in [-1,1]:
 for i in range(-4,5):place(house,town,6*s,0,i*6,0 if s>0 else pi)
# Stalls face local -X. Reuse frame and give each shop its own printed curtain.
for a in [-1,1]:
 for x,h in [(-1.26,2.59),(1.26,3.14)]:
  box(honey,x,h/2,a*2.09,.078,h,.078)
  for y in [.14,h-.18]:box(rope,x,y,a*2.09,.096,.083,.096)
 beam(wood,(-1.34,2.55,a*2.09),(1.3,3.1,a*2.09),.08)
 beam(honey,(-1.25,2.03,a*2.09),(-.52,2.7,a*2.09),.055)
for i in range(16):box(wood if i%3 else dark,1.29,(i+.5)*.19,0,.071,.184,4.19)
for y in [1.1,2.1,2.55]:box(honey,1.195,y,0,.155,.075,4.16)
for z in [-1.75,-1.45,-1.15,1.15,1.45,1.75]:
 lathe(black,1.14,1.13,z,[(0,.085),(.23,.084),(.3,.036),(.42,.038)],8)
 lathe(white,1.14,1.2,z,[(0,.088),(.13,.088)],8)
beam(white,(-1.46,2.65,0),(1.44,3.25,0),4.47,.06)
for j in [-1,0,1]:box(cream,-.18,2.55,j*1.26,.115,.065,1.13)
box(honey,-.79,.93,0,1.26,.086,4.25);box(dark,-.79,.08,0,1.21,.16,4.13)
box(cream,-1.424,.917,0,.018,.018,4.21)
frame=finish('Yatai')
covers=[]
for m in [verm,indigo,jade]:
 beam(m,(-1.49,2.68,0),(1.47,3.29,0),4.56,.06)
 for j in range(-7,8):box(m,-.8,.5,j*.274,1.13,.81,.272)
 for y in [.18,.23,.8]:box(rope,-1.369,y,0,.016,.014,4.1)
 for j in range(-6,7):
  for k in [-1,1]:beam(rope,(-1.375,.25,j*.31),(-1.375,.34,j*.31+k*.15),.011)
 covers.append(finish('Curtain'))
signs=[]
for i in range(13):
 for j in range(32):
  pts=[];uv=[]
  for u,v in [(j/32,0),((j+1)/32,0),((j+1)/32,1),(j/32,1)]:
   pts.append((-1.5-.022*sin(u*50),2.08+v*.76+.018*cos(8*pi*u),u*4.55-2.275))
   uv.append((u,1-(i+.998-.996*v)/13))
  add(noren,pts,[(0,1,2,3)],uv)
 signs.append(finish('Noren_'+str(i)))
for s,ids in [(-1,[0,4,2,5,7,8]),(1,[3,1,6,9,10,11])]:
 for j,i in enumerate(ids):
  for obj in [frame,covers[[0,1,1,0,0,0,1,2,0,2,1,1][i]],signs[i]]:place(obj,shops,s*4.08,0,12-j*6,pi if s<0 else 0)
# Ribbed lanterns sit on a continuous sagging cable.
lamps=[]
for m in (cream,scarlet):
 profile=[(.24*sin(a*pi/14),.194*cos(a*pi/14)) for a in range(-5,6)]
 lathe(m,0,0,0,profile,16)
 for k in [-1,1]:lathe(black,0,k*.235,0,[(-.023,.103),(.023,.103)],12)
 for h,r in profile[1:-1]:lathe(red if m==scarlet else honey,0,h,0,[(-.003,r+.004),(.003,r+.004)],16)
 box(black,0,.34,0,.014,.21,.014)
 lamps.append(finish('Chochin'))
for i in range(-6,6):beam(black,(i*.85,4.02+i*i*.029,0),((i+1)*.85,4.02+(i+1)**2*.029,0),.024)
cable=finish('Wire')
for z in range(-20,23,7):
 place(cable,fest,0,0,z)
 for i in range(-6,7):place(lamps[int(i%2==0)],fest,i*.85,3.59+i*i*.029,z)
for s,ids in [(-1,[0,4,2,5,7,8]),(1,[3,1,6,9,10,11])]:
 for j,i in enumerate(ids):
  for k in [-1,1]:place(lamps[int(i%2==0)],fest,s*2.54,1.87,12-6*j+k*1.99,0,1.1)
# Kasagi, double lintel, bronze fittings, braided rope, shide.
for s in [-1,1]:
 x=s*2.45
 box(stone,x,.13,0,.98,.26,.98)
 lathe(black,x,0,0,[(.22,.41),(.34,.41),(.4,.335),(1,.315)],16)
 lathe(red,x,0,0,[(.9,.297),(5.53,.244)],20)
 for y,r in [(1,.32),(4.44,.28),(4.83,.28),(5.4,.31)]:lathe(brass,x,y,0,[(0,r),(.057,r)],16)
 box(red,x,5.46,0,.73,.16,.73)
box(red,0,4.65,0,6.96,.294,.31)
for m,y,h,w in [(red,5.62,.27,.56),(black,5.86,.21,.81),(brass,5.755,.026,.78)]:
 for i in range(-10,10):
  beam(m,(i*.4,y+.39*(i/10)**4,0),((i+1)*.4,y+.39*((i+1)/10)**4,0),w,h)
box(brass,0,5.02,0,.84,1.15,.38);box(black,0,5.02,.2,.74,1.04,.07)
for i in range(-16,16):
 def arc(t):return 2.45*t,3.6+.47*t*t,.269
 beam(rope,arc(i/16),arc((i+1)/16),.093 if i%2 else .115)
for i in range(-3,4):
 x,y,z=arc(i*.246)
 for j in range(4):
  beam(white,(x+.07*(j%2),y-.115*j,z),(x+.07*((j+1)%2),y-.115*(j+1),z),.012,.091)
gate=finish('MyojinTorii')
for z in (-22,20):place(gate,temple,0,0,z,pi if z>0 else 0)
# Shrine, broad stone stairs and raised veranda.
for i in range(6):box(stone,0,.09+i*.17,3.97-i*.4,9,.18,.408)
box(wood,0,.51,0,10,1.02,3.6)
box(dark,0,2.65,-1.3,9,3.23,4)
box(paper,0,2.45,.725,8.65,2.61,.06)
for i in range(-32,33):box(dark,i*.135,2.45,.79,.043,2.78,.066)
for j in range(8):box(wood,0,1.18+j*.36,.82,8.9,.046,.065)
for i in range(-2,3):
 x=i*2.12
 lathe(red,x,0,1.35,[(1,.146),(4.3,.146)])
 for y in [1.18,3.74,4.05]:lathe(brass,x,y,1.35,[(0,.155),(.12,.155)])
 for j in range(3):box(red,x,4+j*.14,1.35,.54+j*.26,.134,.54+j*.28)
for y in [3.9,4.36]:box(red,0,y,1.3,10.4,.18,.24)
for i in range(-20,21):
 x=i*.28;lift=.62*(x/5.6)**4
 for k in [1,-1]:
  beam(tile,(x,4.52+lift,-.7+k*3.55),(x,6.3+lift,-.7),.284,.235)
  beam(ridge,(x,4.64+lift,-.7+k*3.59),(x,6.42+lift,-.7),.075,.09)
  box(brass,x,4.406+lift,-.7+k*3.52,.262,.067,.12)
box(black,0,6.53,-.7,11.7,.27,.41)
box(wood,0,1.38,2.15,1.8,.73,.86)
for j in range(-5,6):box(honey,j*.158,1.77,2.15,.08,.065,.89)
for i in [-1,1]:
 x=i*.44
 lathe(brass,x,3.8,2.17,[(-.22,.166),(-.125,.182),(.016,.094)])
 lathe(rope,x,1.8,2.17,[(0,.046),(1.81,.046)],8)
place(finish('Haiden'),temple,0,0,-32)
for i in range(-4,5):place(lamps[1],temple,i,3.65,-29.43,0,1.28)
lathe(stone,0,0,0,[(0,.55),(.17,.55),(.3,.31),(.4,.19),(1.25,.18),(1.39,.51),(1.48,.51)],8)
box(paper,0,1.8,0,.62,.67,.62)
for s in [-1,1]:
 for k in [-1,1]:box(stone,.304*s,1.8,.304*k,.078,.72,.078)
lathe(stone,0,2.11,0,[(0,.82),(.08,.78),(.31,.26),(.42,.15),(.54,.19),(.76,.01)],4)
toro=finish('Ishidoro')
for s in [-1,1]:
 for z in ([-26,-23,18] if s>0 else [-26,-23]):place(toro,temple,s*3.55,0,z,pi/4)
box(slate,0,-.09,0,15,.18,72)
place(finish('StonePath'),road,0,0,-5)
for s in [-1,1]:
 box(stone,2.49*s,.043,0,.186,.086,1.982)
 for j in range(-6,7):box(black,s*2.36,.023,j*.15,.093,.045,.092)
curb=finish('Drain')
for j in range(-10,10):place(curb,road,0,0,j*2)
exec(open(os.path.join(D,'details.py')).read())
exec(open(os.path.join(D,'hill.py')).read())
exec(open(os.path.join(D,'waterfront.py')).read())
exec(open(os.path.join(D,"yoru.py")).read())
# Render setup stays in the editable project; runtime lighting belongs to the game.
cam=bpy.data.objects.new('Sando camera',bpy.data.cameras.new('28mm'));studio.objects.link(cam)
cam.location=xyz(0,14.5,55);cam.rotation_euler=(pi/2-.17,0,0);cam.data.lens=25;scene.camera=cam
scene.world=bpy.data.worlds.new('Dusk');scene.world.color=(.074,.065,.16)
def light(kind,pos,energy,color):
 data=bpy.data.lights.new(kind,kind);data.energy=energy;data.color=color
 obj=bpy.data.objects.new(kind,data);obj.location=xyz(*pos);studio.objects.link(obj)
 if kind=='POINT':data.shadow_soft_size=.84
 return obj
light('SUN',(0,8,0),1.4,(.65,.71,1)).rotation_euler=(.65,.29,.2)
for s in [-1,1]:
 for i in range(6):light('POINT',(s*2.32,2.06,12-i*6),155,(1,.41,.15))
light('POINT',(0,3,-26),620,(1,.53,.17))
scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=False
scene.render.resolution_x=1280;scene.render.resolution_y=720
for screen in bpy.data.screens:
 for a in screen.areas:
  if a.type=='VIEW_3D':
   a.spaces.active.region_3d.view_perspective='CAMERA'
   a.spaces.active.overlay.show_overlays=False
   a.spaces.active.shading.color_type='TEXTURE'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(D,'Yoimatsuri.blend'),compress=True)
exec(open(os.path.join(D,'export.py')).read())
