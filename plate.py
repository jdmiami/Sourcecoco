"""Composite premultiplied survey/cloud plates in their display space."""
import numpy as np
from PIL import Image
from pathlib import Path
for plate in Path('frames').glob('*.rgba'):
 src=plate.with_suffix('.png')
 aerial=np.fromfile(plate,np.uint8).reshape(1920,1080,4)[::-1].astype(np.float32)
 base=np.asarray(Image.open(src).convert('RGB').resize((1080,1920),Image.Resampling.LANCZOS),np.float32)
 # The render target stores sRGB-encoded premultiplied linear light.
 def decode(x):
  c=x/255.
  return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
 c=decode(aerial[:,:,:3])+decode(base)*(1-aerial[:,:,3:]/255)
 out=np.where(c<.0031308,12.92*c,1.055*c**(1/2.4)-.055)*255
 Image.fromarray(np.clip(out+.5,0,255).astype('uint8')).resize((900,1600),Image.Resampling.LANCZOS).save(src)
