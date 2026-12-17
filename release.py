"""Conform the stereo stem, verify every clip, and describe the four delivery options on one film."""
from pathlib import Path
import json,subprocess as sp,sys,hashlib
from shots import chunks
tmp=Path(sys.argv[1])
active=json.loads((tmp/'edit.json').read_text())
# This builds the original long cut before original/hinge.py conforms both branches.
score=json.load(open('source/score-cues.json'))
assert all(abs(score[s['id']]-s['at']/30)<.0001 for s in active)
expected={part['clip']:part['end'] for part in chunks()}
rooms=['home','gym','yoga','office']
expected.update({'miami-4':140,'office':126})
expected.update({f'place-{a}-{b}':90 for a in rooms for b in rooms if a!=b})
expected.update(seal=90,cruise=100)
idle=['city','palm','barrow','loaded',*rooms]
expected.update({'idle-'+name:96 for name in idle})
expected.update({'natural-pack':250,'natural-unfold':339,'cold-service':271,**{'cold-'+k:126 for k in rooms}})
def probe(name):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',name]))['streams']
dur=sum(s['frames'] for s in active)
out=Path('journey.mp4')
# The downloadable reference follows Cold Reserve. The web player can also
# play the uncooled negative, with identical timing through the fill.
assert int(probe('story.mp4')[0]['nb_frames'])==2518
def cold_mount(entries,manifest):
 paths=[tmp/'bay.mp4' if name=='miami-4' else Path('clips',name+'.mp4') for name in entries]
 manifest.write_text(''.join(f"file '{file.resolve()}'\n" for file in paths))
cold_mount([s['id'] for s in active[:10]]+['cold-service','cold-home'],tmp/'full.txt')
sp.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',tmp/'full.txt','-i','assets/harvest.m4a','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',out],check=True)
meta=probe(out)
assert len(meta)==2 and meta[1]['codec_name']=='aac' and abs(float(meta[1]['duration'])-dur/30)<.05
assert int(meta[0]['nb_frames'])==dur and meta[0]['width']==1080 and meta[0]['height']==1920
assert out.stat().st_size<100*1024**2
graph={'fps':30,'interface':'Separate DOM layer. Media contains no menus, order data, prices, or prompts.','clips':[],'routes':{},'live':[], 'story':{'url':'story.mp4','frames':2518}, 'decision':{'after':'unfold','before':'open-0','options':rooms,'change':'place-{from}-{to}','initial':'home'},'master':{'url':'journey.mp4','frames':dur,'timeline':active}}
for key,count in expected.items():
 path=Path('clips',key+'.mp4')
 streams=probe(path)
 assert len(streams)==1
 v=streams[0]
 assert v['r_frame_rate']=='30/1' and int(v['nb_frames'])==count and v['codec_name']=='h264' and v['pix_fmt']=='yuv420p',(key,v)
 graph['clips'].append(dict(id=key,url=path.name,width=v['width'],height=v['height'],frames=count,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
assert len(expected)==44 and dur==2644
assert [e['id'] for e in active]==['miami-4','grove','pick','walk','pack','drive','arrival','unfold','open-0','taste-0','strain-0','seal','home']
graph['depiction']={'harvest':3,'opened':1,'tastings':1,'jarFills':1,'independentOfOrderQuantity':True}
for i,zone in enumerate(['Morningside','Edgewater','Wynwood','Downtown','Brickell']):
 graph['routes'][zone]={place:[*[c['id'] for c in active[:8]],*([f'place-home-{place}'] if place!='home' else []),*[c['id'] for c in active[8:-1]],place] for place in rooms}
graph['transport']={'decision':'walk','Cold Reserve':{'pack':'pack','unfold':'unfold','service':'cold-service','destination':'cold-{place}'},'Natural':{'pack':'natural-pack','unfold':'natural-unfold','service':['strain-0','seal'],'destination':'{place}'}}
graph['light']=['morning','noon','evening']
graph['interludes']={'drive':{'clip':'cruise','enterAfterFrames':360,'wrapFrames':100,'exitTo':'arrival'},'decisions':{name:'idle-'+name for name in idle}}
graph['websiteFlightSpeed']=1.72
Path('clips/routes.json').write_text(json.dumps(graph,indent=2)+'\n')
print('Validated',len(expected),'silent clips and',dur,'frames in the complete film.',out.stat().st_size)

# Share one short, clean review spanning the setup through the last sealed
# frame. Reuse the exact video packets that run underneath the storefront.
service=[a for a in active if a['id'] in ('unfold','open-0','taste-0','strain-0','seal')]
review=tmp/'service.txt'
cold_mount(['unfold','open-0','taste-0','cold-service'],review)
n=sum(a['frames'] for a in service)
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',review,'-ss',f"{service[0]['at']/30:.6f}",'-t',f'{n/30:.6f}','-i','assets/harvest.m4a','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','curbside.mp4'],check=True)
v,a=probe('curbside.mp4')
assert int(v['nb_frames'])==n and abs(float(a['duration'])-n/30)<.035

# The second clean cut can be reviewed away from the checkout. Only the
# packing, unloading, service and placement differ. Keep the shared cues.
natural=Path('natural.mp4')
cold_mount([('natural-'+s['id'] if s['id'] in ('pack','unfold') else s['id']) for s in active],tmp/'ambient.txt')
# Strip the pour of pebble ice from the stereo production mix, including
# its decay. Bridge the gap using a short adjacent section of farm sound.
start=score['pack']+3.29
end=score['pack']+5.97
bed=score['pack']+.35
mix=(f'[1:a]asplit[a][b];[a]volume=0:enable=between(t\\,{start}\\,{end})[mute];'
     f'[b]atrim=start={bed}:duration={end-start},asetpts=PTS-STARTPTS,volume=.21,'
     f'afade=t=in:d=0.04,afade=t=out:st={end-start-.04}:d=0.04,adelay={round(start*1000)}:all=1[air];'
     '[mute][air]amix=inputs=2:normalize=0:duration=first[sound]')
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',tmp/'ambient.txt','-i','assets/harvest.m4a','-filter_complex',mix,'-map','0:v','-map','[sound]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',natural],check=True)
nv,na=probe(natural)
assert int(nv['nb_frames'])==dur and abs(float(na['duration'])-dur/30)<.05
assert natural.stat().st_size<100*1024**2
graph['examples']={'Cold Reserve':out.name,'Natural':natural.name}
Path('clips/routes.json').write_text(json.dumps(graph,indent=2)+'\n')

# Direct aerial review uses the exact same encoded frames as the player.
flight=tmp/'flight.txt'
flight.write_text(''.join(f"file '{Path('clips',k+'.mp4').resolve()}'\n" for k in ('miami-4','grove')))
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',flight,'-c','copy','-movflags','+faststart','homestead.mp4'],check=True)
assert int(probe('homestead.mp4')[0]['nb_frames'])==222
