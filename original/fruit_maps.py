"""Generate equirectangular rind and wound-depth maps from scratch, in fruit space."""
from pathlib import Path
import random,math
import numpy as np
from PIL import Image,ImageDraw
root=Path(__file__).parent
W,H=2048,1024
for n in range(5):
 r=random.Random(777+n);rng=np.random.default_rng(247+n)
 def field(w,h):
  a=rng.standard_normal((h,w)).astype('f')
  a[:,-1]=a[:,0]
  return np.asarray(Image.fromarray(a).resize((W,H),Image.Resampling.BICUBIC))
 broad=field(11,8); mottle=field(51,29);grain=field(837,78)
 pores=field(1890,870)
 streak=field(243,9)
 y=np.linspace(-1,1,H,dtype='f')[:,None]
 hue=[(176,190,54),(157,176,51),(174,188,59),(183,193,54),(151,173,57)][n]
 col=np.zeros((H,W,3),'f')+np.array(hue,dtype='f')
 v=10*broad+5.3*mottle+3.4*grain+2.5*pores+4*streak
 col+=v[:,:,None]+(-12*y[:,:,None])*[1.5,1,.5]
 col[:,:,0]+=9*field(18,8);col[:,:,2]+=4*field(17,11)
 scratches=Image.new('L',(W,H))
 d=ImageDraw.Draw(scratches)
 def scar(x,y,direction,size,w):
  pts=[(x,y)]
  for k in range(8):
   a=direction+r.gauss(0,.24)
   x+=math.cos(a)*size/8;y+=math.sin(a)*size/8
   pts.append((x,y))
  for i in range(8):
   d.line(pts[i:i+2],int(r.uniform(128,246)),max(1,int(w*(1-abs((i-3.5)/4)**2))))
 for i in range(690):
  x,y0=r.randrange(W),r.uniform(176,893)
  a=r.uniform(0,math.pi)
  scar(x,y0,a,r.expovariate(1/13)+2,r.uniform(.85,3.3))
 for j in range(15):
  x,y0=r.randrange(W),r.uniform(180,815)
  a=r.uniform(-2.8,2.8)
  for k in range(r.randint(4,16)):
   scar(x+r.gauss(0,11),y0+r.gauss(0,8),a+r.gauss(0,.14),r.uniform(7,51),r.uniform(1,5))
 damage=np.asarray(scratches).astype('f')/255
 # Irregular rub patches with split fibres and a dark, dry margin.
 chips=.53*field(38,20)+.25*field(98,58)+.16*field(427,190)+.09*pores+.11*grain
 damage=np.maximum(damage,np.clip((chips-1.04)*4,0,.95))
 damage=np.maximum(damage,np.clip((field(711,360)-2.32)*2,0,.79))
 damage*=np.clip(np.minimum(np.arange(W),W-1-np.arange(W))/18,0,1)
 from scipy.ndimage import maximum_filter
 edge=maximum_filter(damage,3)
 col*=1-.44*edge[:,:,None]
 raw=np.array([153,102,56],dtype='f')+(19*grain+9*pores+14*mottle)[:,:,None]
 col+=(raw-col)*damage[:,:,None]
 relief=136+6*pores+9*grain+4*streak-68*damage-22*edge
 def save(data,key):
  im=Image.fromarray(np.clip(data,0,255).astype('uint8'))
  im.save('assets/'+key+str(n)+'.webp',quality=90,method=4)
  if n in (0,1,3):im.save(root/(key+str(n)+'.jpg'),quality=95)
 save(col,'skin');save(relief,'pore')
