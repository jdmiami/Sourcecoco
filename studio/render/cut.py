"""Create ProRes 4444 camera masters and preserve the locked edit durations."""
import subprocess as sp, pathlib, json
from pathlib import Path
out=Path('delivery');out.mkdir(exist_ok=True)
files=[]
durations=[450,44,28,71,95,67,149,450]
def check(path,n,w,h):
    info=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_streams','-of','json',str(path)]))['streams'][0]
    print(path,info['nb_frames'],info['width'],info['height'],info['r_frame_rate'],info['profile'])
    assert (int(info['nb_frames']),info['width'],info['height'],info['r_frame_rate'])==(n,w,h,'30/1')
for i,n in enumerate(durations,1):
    parts=sorted(Path('pieces').glob(f'C{i}-*.mov'))
    Path('join.txt').write_text(''.join(f"file '{p}'\n" for p in parts))
    p=out/f'Camera-0{i}.mov'
    sp.run(['ffmpeg','-v','error','-f','concat','-safe','0','-i','join.txt','-c','copy',str(p)],check=True)
    check(p,n,*((1920,1080) if i==8 else (1080,1920)))
    files+=['-i',str(p)]
# Cam 08 finishes with a centered portrait extraction. Wide master stays uncropped.
graph=''
for i,(a,b) in enumerate([(0,10),(10,44),(0,27),(0,70),(0,94),(0,66),(0,136),(437,450)]):
    crop=',scale=3414:1920:flags=lanczos,crop=1080:1920' if i==7 else ''
    graph+=f'[{i}:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS{crop},setsar=1[v{i}];'
graph+=''.join(f'[v{i}]' for i in range(8))+'concat=n=8:v=1:a=0[v]'
p=out/'Directors-Cut.mov'
sp.run(['ffmpeg','-v','error',*files,'-filter_complex',graph,'-map','[v]','-r','30','-c:v','prores_ks','-profile:v','4','-pix_fmt','yuv444p10le','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',str(p)],check=True)
check(p,450,1080,1920)
sp.run(['ffmpeg','-v','error','-i',str(p),'-pix_fmt','yuv420p','-c:v','libx264','-crf','16','-movflags','+faststart',str(out/'Review.mp4')],check=True)
check(out/'Review.mp4',450,1080,1920)
assert len(list(Path('pieces').glob('*.png')))==8
