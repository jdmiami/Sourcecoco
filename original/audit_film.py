import json,subprocess as sp,hashlib
from pathlib import Path
r=json.loads(Path('clips/routes.json').read_text())
master=r['master']
assert len(master['timeline'])==13 and all(x['id']!='crown' for x in master['timeline'])
def stats(p):
 data=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_streams','-show_packets','-show_entries','stream=time_base,nb_frames:packet=pts,dts','-of','json',p]))
 v=data['streams'][0]
 n=int(v['nb_frames'])
 rate=int(v['time_base'].split('/')[1])/30
 pts=sorted(int(x['pts']) for x in data['packets'])
 assert len(pts)==n
 drift=max(abs(i-t/rate) for i,t in enumerate(pts))
 assert drift <.1,(p,drift)
 assert all(int(b['dts'])>int(a['dts']) for a,b in zip(data['packets'],data['packets'][1:]))
 return n,drift
frames,drift=stats('journey.mp4')
print('Master',frames,'max PTS error in frames',round(drift,4),flush=True)
assert frames==master['frames']==2574
dur={}
for c in r['clips']:
 p=Path('clips')/c['url']
 assert hashlib.sha256(p.read_bytes()).hexdigest()==c['sha256']
 n,err=stats(p)
 assert n==c['frames']
 dur[c['id']]=n
for i,(neighborhood,options) in enumerate(r['routes'].items()):
 assert len(options)==4
 for dest,seq in options.items():
  extra=0 if dest=='home' else 90
  assert seq[0]=='miami-4' and seq[-1]==dest and seq[-2]=='seal'
  assert sum(dur[t] for t in seq)==frames+extra
  if extra:assert seq[8]=='place-home-'+dest
  assert [s for s in seq[:-1] if not s.startswith('place-')]==[p['id'] for p in master['timeline'][:-1]]
  assert r['transport']['decision']=='walk'
  for mode in ('Cold Reserve','Natural'):
   opt=r['transport'][mode]
   route=[opt.get(t,t) if t in ('pack','unfold') else t for t in seq[:-3]]
   route.extend([opt['service']] if mode=='Cold Reserve' else opt['service'])
   route.append(opt['destination'].format(place=dest))
   assert sum(dur[t] for t in route)==frames+extra+(dur[opt['pack']]-dur['pack'])
   assert not (mode=='Natural' and any(k in route for k in ('pack','unfold','cold-service')))
 print(neighborhood, ', '.join(options),'OK',flush=True)
sp.run(['ffmpeg','-nostdin','-v','error','-xerror','-threads','3','-i','journey.mp4','-f','null','-'],check=True)
assert stats('story.mp4')[0]==r['story']['frames']==2448
assert stats('natural.mp4')[0]==frames+dur['natural-pack']-dur['pack']==2535
sp.run(['ffmpeg','-nostdin','-v','error','-xerror','-threads','3','-i','natural.mp4','-f','null','-'],check=True)
print('Decoded successfully')
