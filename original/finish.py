"""Join the approved routes with the restored close shots. Run from the repository root."""
import json,sys,time,subprocess as sp
from pathlib import Path
from collections import defaultdict
root=Path(sys.argv[1])
out=root/'edit'
out.mkdir(exist_ok=True)
parts=defaultdict(list)
for batch in ('plantation','biscayne','porte','survey','decisions','headland'):
 manifest=Path('.github/workflows/'+batch+'.yml').read_text().split('include: ')[1].splitlines()[0]
 for item in json.loads(manifest):
  if item['clip']=='approach':continue
  parts[item['clip']].append((item.get('start',item.get('a')),item.get('end',item.get('b'))))

parts["pick"].extend([(29,43),(43,58),(58,73),(73,87),(87,102),(102,117),(131,146)])
parts["pick"].sort()

def count(p):
 return int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',str(p)]))
def run(*args):
 sp.run(['ffmpeg','-loglevel','error','-threads','2','-y',*args],check=True)
def encode(inputs,path,frames,view=''):
 stage=out/'stage.mp4'
 run(*inputs,'-filter_threads','2','-an','-vf',view+'scale=1080:1920:out_color_matrix=bt709:flags=lanczos,setsar=1,format=yuv420p','-frames:v',str(frames),'-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','15','-maxrate','6750k','-bufsize','8100k','-preset','veryfast','-threads','2','-g','30','-video_track_timescale','30000','-movflags','+faststart',stage)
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
  if key=='drive':paths[0]=root/'departure_0000.mp4'
  if not all(p.exists() for p in paths):continue
  n=0
  for p,(a,b) in zip(paths,parts[key]):
   assert n==a and count(p)==b-a,p
   n=b
  src=join(paths)
  if key=='headland':
   # Keep the existing 118-frame high altitude survey in its original projection.
   survey=Path('clips/miami-4.mp4')
   encode(['-i',survey],out/'survey.mp4',118)
   encode(join([out/'survey.mp4',*paths]),survey,140)
  elif key.startswith('idle-'):
   # Sample each turnaround once. Only camera and wind can reverse.
   assert n==49
   encode(src,Path('clips',key+'.mp4'),2*n-2,'split=2[f][b];[b]trim=start_frame=1:end_frame=48,reverse,setpts=PTS-STARTPTS[r];[f][r]concat=n=2:v=1:a=0,fps=30,')
  else:
   encode(src,Path('clips',key+'.mp4'),n)
  if key.startswith('place-'):
   _,a,b=key.split('-')
   encode(src,Path(f'clips/place-{b}-{a}.mp4'),n,'reverse,')
  print('Probed',key,n,flush=True)
  (out/(key+'.ok')).touch()
  waiting.remove(key)
 if waiting:time.sleep(5)
order=['miami-4','grove','pick','walk','pack','drive','arrival','unfold','open-0','taste-0','strain-0','seal','home']
paths=[];timeline=[];cursor=0
for name in order:
 path=Path(f'clips/{name}.mp4')
 if name=='miami-4':
  encode(['-i',path],out/'bay.mp4',140)
  path=out/'bay.mp4'
 frames=count(path)
 timeline.append(dict(id=name,at=cursor,frames=frames))
 paths.append(path);cursor+=frames
assert cursor==2644,cursor
(out/'edit.json').write_text(json.dumps(timeline,indent=2))
run(*join(paths[:-1]),'-c','copy','-movflags','+faststart','story.mp4')
assert count('story.mp4')==2518

print(cursor,'frames',flush=True)
