"""Combine matching Cycles exposures on the same frame grid.
Use the corrected closure for the entire visible neck and cover the denoiser halo."""
from PIL import Image,ImageChops
from pathlib import Path
W,H=1080,1440
def ramp(u):
 u=min(1,max(0,u));return u*u*(3-2*u)
mx=Image.new('L',(W,1));mx.putdata([round(255*ramp((min(i,W-1-i)-190)/68)) for i in range(W)])
my=Image.new('L',(1,H));my.putdata([round(255*ramp((465-i)/90)) for i in range(H)])
matte=ImageChops.multiply(mx.resize((W,H)),my.resize((W,H)))
Path('composite').mkdir(exist_ok=True)
for i in range(1,91):
 name='%03d.png'%i
 base=Image.open('base/'+name).convert('RGB')
 assert base.size==(W,H)
 if i>20:
  patch=Image.open('frames/'+name).convert('RGB')
  assert patch.size==base.size and patch.getpixel((540,75))!=(0,0,0)
  base.paste(patch,mask=matte)
 base.save('composite/'+name,compress_level=1)
