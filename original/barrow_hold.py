"""Conform the quietest 0.4s of the existing cart shot to a seamless 96-frame hold."""
import subprocess
import sys
from pathlib import Path
import numpy as np
# Read the endpoints from the same camera move. Slow it to one quarter speed
# with integer frame blending over the original frames, then mirror about the apex.
src=Path(sys.argv[1])
target=Path(sys.argv[2])
assert target.resolve()!=src.resolve()
w,h=1080,1920
frames=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(src),'-frames:v','13','-pix_fmt','yuv420p','-f','rawvideo','-']),dtype=np.uint8).reshape(13,w*h*3//2)
proc=subprocess.Popen(['ffmpeg','-v','error','-y','-s','1080x1920','-pix_fmt','yuv420p','-r','30','-f','rawvideo','-i','-','-an','-c:v','libx264','-threads','4','-preset','fast','-vf','setsar=1','-color_range','tv','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-crf','15','-g','48','-movflags','+faststart',str(target)],stdin=subprocess.PIPE)
for n in range(96):
 i,f=divmod(min(n,96-n),4)
 if not f: out=frames[i]
 else: out=((frames[i].astype(np.uint16)*(4-f)+frames[i+1].astype(np.uint16)*f+2)//4).astype(np.uint8)
 proc.stdin.write(out.tobytes())
proc.stdin.close()
assert proc.wait()==0
# Pin the H.264 VUI too. Some encoders leave primaries and transfer unspecified.
tagged=target.with_name('tagged-'+target.name)
subprocess.run(['ffmpeg','-v','error','-y','-i',str(target),'-map','0:v','-c:v','copy','-bsf:v','h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0','-movflags','+faststart',str(tagged)],check=True)
tagged.replace(target)
