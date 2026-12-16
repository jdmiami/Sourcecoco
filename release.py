"""Conform the stereo stem, verify every clip, and describe the five-by-three route graph."""
from pathlib import Path
import json,subprocess as sp,sys,hashlib
from shots import chunks
tmp=Path(sys.argv[1])
active=json.loads((tmp/'edit.json').read_text())
score=json.load(open('source/cues.json'))
assert all(abs(score[s['id']]-s['at']/30)<.0001 for s in active)
expected={part['clip']:part['end'] for part in chunks()}
expected.update({f'miami-{i}':140 for i in range(5)})
expected.update(seal=90)
def probe(name):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',name]))['streams']
dur=sum(s['frames'] for s in active)
out=Path('journey.mp4')
sp.run(['ffmpeg','-loglevel','error','-y','-i',tmp/'master.mp4','-i','assets/harvest.m4a','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',out],check=True)
meta=probe(out)
assert len(meta)==2 and meta[1]['codec_name']=='aac' and abs(float(meta[1]['duration'])-dur/30)<.05
assert int(meta[0]['nb_frames'])==dur and meta[0]['width']==1080 and meta[0]['height']==1920
assert out.stat().st_size<100*1024**2
graph={'fps':30,'interface':'Separate DOM layer. Media contains no menus, order data, prices, or prompts.','clips':[],'routes':{},'live':['selection holds','neighborhood-specific arrival','handoff turns','long address entry','adaptive desktop framing'],'master':{'url':'journey.mp4','frames':dur,'timeline':active}}
for key,count in expected.items():
 path=Path('clips',key+'.mp4')
 streams=probe(path)
 assert len(streams)==1
 v=streams[0]
 assert v['r_frame_rate']=='30/1' and int(v['nb_frames'])==count and v['codec_name']=='h264' and v['pix_fmt']=='yuv420p',(key,v)
 graph['clips'].append(dict(id=key,url=path.name,width=v['width'],height=v['height'],frames=count,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
assert len(expected)==19 and dur==2644
assert [e['id'] for e in active]==['miami-4','grove','pick','walk','pack','drive','arrival','unfold','open-0','taste-0','strain-0','seal','home']
graph['depiction']={'harvest':3,'opened':1,'tastings':1,'jarFills':1,'independentOfOrderQuantity':True}
for i,zone in enumerate(['Morningside','Edgewater','Wynwood','Downtown','Brickell']):
 graph['routes'][zone]={place:[f'miami-{i}',*[c['id'] for c in active[1:-1]],place] for place in ['home','gym','yoga']}
Path('clips/routes.json').write_text(json.dumps(graph,indent=2)+'\n')
print('Validated',len(expected),'silent clips and',dur,'frames in the complete film.',out.stat().st_size)

# Share one short, clean review spanning the setup through the last sealed
# frame. Reuse the exact video packets that run underneath the storefront.
service=[a for a in active if a['id'] in ('unfold','open-0','taste-0','strain-0','seal')]
review=tmp/'service.txt'
review.write_text(''.join(f"file '{Path('clips',a['id']+'.mp4').resolve()}'\n" for a in service))
n=sum(a['frames'] for a in service)
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',review,'-ss',f"{service[0]['at']/30:.6f}",'-t',f'{n/30:.6f}','-i','assets/harvest.m4a','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','curbside.mp4'],check=True)
v,a=probe('curbside.mp4')
assert int(v['nb_frames'])==n and abs(float(a['duration'])-n/30)<.035
