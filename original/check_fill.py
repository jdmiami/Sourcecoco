"""Measure continuity through the fill. Compare stationary facade pixels during
the locked pour and the first and last full-jar frames at the checkout gate."""
import numpy as np
import subprocess as sp

def frames(clip):
 raw=sp.check_output(['ffmpeg','-threads','2','-v','error','-i','clips/'+clip+'.mp4','-vf','scale=270:480','-pix_fmt','rgb24','-f','rawvideo','-'])
 return np.frombuffer(raw,np.uint8).reshape(-1,480,270,3).astype(np.int16)
pour=frames('strain-0')
seal=frames('seal')
assert (len(pour),len(seal))==(181,90)
# This is above the strainer arm and to the right of the entire pour path.
patch=pour[54:130,24:145,200:247]
drift=np.abs(patch-patch[:1]).mean(axis=(1,2,3))
jump=np.abs(np.diff(patch,axis=0)).mean(axis=(1,2,3))
seam=np.abs(pour[-1]-seal[0]).mean()
print('Mean absolute RGB difference out of 255')
print(f'Worst facade drift {drift.max():.2f} at {54+drift.argmax()}, largest single step {jump.max():.2f}, checkout hold to seal {seam:.2f}')
assert drift.max()<6 and jump.max()<5 and seam<6
