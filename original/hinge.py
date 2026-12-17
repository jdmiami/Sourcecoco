"""Conform the 30 fps hinged cases from the hinge-cycles.yml takes. Pass a directory of shot parts."""
from pathlib import Path
import subprocess as sp, sys, json, hashlib
shots=Path(sys.argv[1]).resolve()
edit=shots.parent/'cut'
edit.mkdir(exist_ok=True)
rules=json.loads(Path('.github/workflows/hinge-cycles.yml').read_text().split('include: ')[1].splitlines()[0])
manifest=Path('clips/routes.json')
graph=json.loads(manifest.read_text())
assert graph['master']['frames']==2644
def run(*args):
 sp.run(['ffmpeg','-loglevel','error','-nostdin','-y','-threads','2',*args],check=True)
def concat(parts):
 listing=edit/'join.txt'
 listing.write_text(''.join(f"file '{p.resolve()}'\n" for p in parts))
 return ['-f','concat','-safe','0','-i',listing]
def count(path):
 return int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',path]))
def check(path,n):
 assert count(path)==n,(path,count(path),n)
 pts=sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','packet=pts_time','-of','csv=p=0',path]).splitlines()
 assert max(abs(i/30-t) for i,t in enumerate(sorted(map(float,pts))))<.002
 print(path.name,n,flush=True)
def assemble(name,n):
 parts=[]
 cursor=0
 if name.startswith('natural-'):
  # Before the ice decision becomes visible both branches are identical.
  # At the curb the cooler is still closed for the first 75 frames.
  base=name[8:]
  cursor=85 if base=='pack' else 75
  common=edit/('before-'+base+'.mp4')
  run(*concat(sorted(shots.glob(base+'_*.mp4'))[:(cursor+14)//15]),'-frames:v',str(cursor),'-an','-c:v','libx264','-crf','11','-preset','veryfast','-threads','2','-video_track_timescale','30000',common)
  parts=[common]
 for r in rules:
  if r['clip']!=name:continue
  p=shots/f"{name}_{r['start']:04}.mp4"
  assert r['start']==cursor and count(p)==r['end']-cursor
  cursor=r['end'];parts.append(p)
 assert cursor==n
 out=edit/(name+'.mp4')
 run(*concat(parts),'-an','-frames:v',str(n),'-vf','setpts=N/(30*TB),format=yuv420p','-r','30','-c:v','libx264','-crf','15','-maxrate','7200k','-bufsize','8650k','-preset','veryfast','-threads','2','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-g','30','-video_track_timescale','30000','-movflags','+faststart',out)
 check(out,n)
 row=next(c for c in graph['clips'] if c['url']==out.name)
 row.update(frames=n,sha256=hashlib.sha256(out.read_bytes()).hexdigest())
def span(src,a,b):
 dest=edit/f'span-{a}.mp4'
 run('-ss',str(a/30),'-i',src,'-map','0:v','-frames:v',str(b-a),'-c','copy',dest)
 assert count(dest)==b-a
 return dest
def replace(name):
 src=Path(name+'.mp4')
 out=edit/src.name
 n=count(src)
 audio=[]
 if name=='curbside':
  parts=[edit/'unfold.mp4',span(src,339,n)]
  audio=['-i',src,'-map','0:v','-map','1:a','-c:a','copy']
 else:
  nat=name=='natural'
  prefix='natural-' if nat else ''
  parts=[span(src,0,580),edit/(prefix+'pack.mp4'),span(src,830,1376),edit/(prefix+'unfold.mp4'),span(src,1715,n)]
  lost=109 if nat else 70
  n-=lost
  if name!='story':
   # Preserve the metal latch and the start of the drive, crossfade the music bed.
   pivot=580/30+(3.44 if nat else 5.35)
   fx=f'[1:a]asplit=2[a][b];[a]atrim=end={pivot}[pre];[b]atrim=start={pivot+lost/30-.085},asetpts=PTS-STARTPTS[post];[pre][post]acrossfade=d=0.085:c1=tri:c2=tri,atrim=end={n/30}[mix]'
   audio=['-i',src,'-filter_complex',fx,'-map','0:v','-map','[mix]','-c:a','aac','-b:a','256k','-metadata','comment=Waterfront Sunrise • Source Coco. Sound recordings by Gravity Sound, CC BY 4.0. Credits at audio/credits.txt']
 run(*concat(parts),*audio,'-c:v','copy','-video_track_timescale','30000','-movflags','+faststart',out)
 check(out,n)
# The newer barrow waiting plate was published with an old hash.
barrow=next(c for c in graph['clips'] if c['id']=='idle-barrow')
barrow['sha256']=hashlib.sha256(Path('clips/idle-barrow.mp4').read_bytes()).hexdigest()
for name,n in [('pack',180),('natural-pack',141),('unfold',339),('natural-unfold',339)]:assemble(name,n)
for name in ['story','journey','natural','curbside']:replace(name)
for row in graph['master']['timeline']:
 if row['id']=='pack':row['frames']=180
 if row['at']>=830:row['at']-=70
graph['master']['frames']-=70
graph['story']['frames']-=70
for name in ('pack','natural-pack','unfold','natural-unfold','story','journey','natural','curbside'):
 p=edit/(name+'.mp4')
 p.replace(Path('clips')/p.name if name.endswith(('pack','unfold')) else Path(p.name))
Path('source/cues.json').write_text(json.dumps({r['id']:r['at']/30 for r in graph['master']['timeline']})+'\n')
manifest.write_text(json.dumps(graph,indent=2)+'\n')
