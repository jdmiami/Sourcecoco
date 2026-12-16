"""Only the scene render enters this pipeline. Interactive copy and price state live in app.js."""
import pathlib as P,sys,json,time,subprocess as sp
from shots import chunks
base=P.Path(sys.argv[1]);temp=base/'edit';temp.mkdir(exist_ok=True)
parts=list(chunks()); names=list(dict.fromkeys(x['clip'] for x in parts))
def frames(p):
 return int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',p]))
def transcode(inputs,out):
 sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-threads','2',*inputs,'-an','-vf','scale=1080:1920:force_original_aspect_ratio=increase:out_color_matrix=bt709:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf','19','-maxrate','4600k','-bufsize','5700k','-preset','veryfast','-threads','2','-g','30','-keyint_min','15','-video_track_timescale','30000','-movflags','+faststart',str(temp/'stage.mp4')],check=True)
 (temp/'stage.mp4').replace(out)
for name in ('miami-4','crown','seal'):
 out=temp/(name+'.mp4')
 if not out.exists():transcode(['-i','clips/'+name+'.mp4'],out)
pending=set(names)
while pending:
 for name in names:
  if name not in pending:continue
  group=[a for a in parts if a['clip']==name]
  paths=[base/(name+'_%04d.mp4'%a['start']) for a in group]
  if not all(p.exists() for p in paths):continue
  if not all(frames(p)==a['end']-a['start'] for p,a in zip(paths,group)):raise ValueError(name)
  manifest=temp/'concat'
  manifest.write_text(''.join(f"file '{p.resolve()}'\n" for p in paths))
  dest=P.Path('clips',name+'.mp4')
  if not (temp/(name+'.ok')).exists():
   transcode(['-f','concat','-safe','0','-i',str(manifest)],dest)
   assert frames(dest)==group[-1]['end']
   (temp/(name+'.ok')).touch()
  pending.remove(name)
  print(name,frames(dest),dest.stat().st_size,len(pending),'left',flush=True)
 if pending:time.sleep(4)
order=['miami-4','grove','crown',*names[1:-3],'seal','home']
out=[];edit=[];cursor=0
for name in order:
 path=(temp if name in ['miami-4','crown','seal'] else P.Path('clips'))/(name+'.mp4')
 count=frames(path)
 edit.append(dict(id=name,at=cursor,frames=count))
 out.append(f"file '{path.resolve()}'\n")
 cursor+=count
(temp/'reel').write_text(''.join(out))
(temp/'edit.json').write_text(json.dumps(edit,indent=2))
sp.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',temp/'reel','-c','copy','-movflags','+faststart',temp/'master.mp4'],check=True)
assert frames(temp/'master.mp4')==cursor
print('Full film',cursor,cursor/30,'seconds')
