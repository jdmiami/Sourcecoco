"""Keep the far office skyline behind the traveling set until the desk crosses the sightline."""
import sys
from pathlib import Path
import subprocess as sp
tmp=Path(sys.argv[1]);out=tmp/'office_matched.mp4'
# First section is the same moving jar with its original glazing in the entire frame.
# At the reveal use the vertical edge of the incoming environment as a moving matte.
sp.run(['ffmpeg','-v','error','-y','-threads','2','-i','clips/home.mp4','-threads','2','-i','clips/office.mp4','-filter_complex_threads','2','-filter_complex',"""[0:v][1:v]blend=all_expr='if(lt(N,27),A,if(gt(N,43),B,A+(B-A)*clip((X/W-1.06+1.14*(N-27)/16)/0.057,0,1)))'""",'-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','14','-preset','veryfast','-threads','2','-g','30','-video_track_timescale','30000','-movflags','+faststart',out],check=True)
out.replace('clips/office.mp4')
