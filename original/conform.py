"""Join the approved routes with the restored close shots. Run from the repository root."""
import json,sys,time,subprocess as sp
from pathlib import Path
from collections import defaultdict
root=Path(sys.argv[1])
out=root/'edit'
out.mkdir(exist_ok=True)
parts=defaultdict(list)
for batch in ('carriage','return','worktop'):
 manifest=Path('.github/workflows/'+batch+'.yml').read_text().split('include: ')[1].splitlines()[0]
 for item in json.loads(manifest):
  parts[item['clip']].append((item.get('start',item.get('a')),item.get('end',item.get('b'))))

def count(p):
 return int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',str(p)]))
def run(*args):
 sp.run(['ffmpeg','-loglevel','error','-threads','2','-y',*args],check=True)
def encode(inputs,path,frames,view=''):
 stage=out/'stage.mp4'
 run(*inputs,'-filter_threads','2','-an','-vf',view+'scale=1080:1920:out_color_matrix=bt709:flags=lanczos,setsar=1,format=yuv420p','-frames:v',str(frames),'-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','17','-maxrate','4600k','-bufsize','5700k','-preset','veryfast','-threads','2','-g','30','-video_track_timescale','30000','-movflags','+faststart',stage)
 assert count(stage)==frames
 stage.replace(path)
def join(sources):
 manifest=out/'parts'
 manifest.write_text(''.join(f"file '{p.resolve()}'\n" for p in sources))
 return ['-f','concat','-safe','0','-i',str(manifest)]

waiting=set(parts)
while waiting:
 for key in sorted(waiting):
  if (out/(key+'.ok')).exists():
   waiting.remove(key);continue
  paths=[root/f'{key}_{a:04}.mp4' for a,b in parts[key]]
  if not all(p.exists() for p in paths):continue
  n=0
  for p,(a,b) in zip(paths,parts[key]):
   assert n==a and count(p)==b-a,p
   n=b
  src=join(paths)
  # Shared macro action across three independent portions. Reframe
  # the second and third passes slightly, without changing their clocks.
  if key in ('open','taste'):
   crops=['','crop=1044:1856:12:28,','crop=1008:1792:46:60,']
   for i,view in enumerate(crops):
    encode(src,Path(f'clips/{key}-{i}.mp4'),n-int(key=='open' and i>0),view)
  else:
   encode(src,Path(f'clips/{key}.mp4'),n)
  print('Probed',key,n,flush=True)
  (out/(key+'.ok')).touch()
  waiting.remove(key)
 if waiting:time.sleep(5)
order=['miami-4','grove','pick','walk','pack','drive','arrival','unfold',*[f'{a}-{i}' for i in range(3) for a in ['open','taste','strain']],'seal','home']
paths=[];timeline=[];cursor=0
for name in order:
 path=Path(f'clips/{name}.mp4')
 if name=='miami-4':
  encode(['-i',path],out/'bay.mp4',140)
  path=out/'bay.mp4'
 frames=count(path)
 timeline.append(dict(id=name,at=cursor,frames=frames))
 paths.append(path);cursor+=frames
assert cursor==4069,cursor
(out/'edit.json').write_text(json.dumps(timeline,indent=2))
run(*join(paths),'-c','copy','-movflags','+faststart',out/'master.mp4')
assert count(out/'master.mp4')==cursor
print(cursor,'frames',flush=True)
