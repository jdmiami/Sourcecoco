import json, math, os, subprocess as sp, pathlib, sys
def chunks():
 for name,count in [('grove',82),('pick',161),('walk',197),('pack',250),('drive',360),('arrival',186),('unfold',339),
    ('open-0',310),('taste-0',222),('strain-0',181),('open-1',309),('taste-1',222),('strain-1',182),('open-2',309),('taste-2',222),('strain-2',181),('home',126),('gym',126),('yoga',126)]:
  parts=math.ceil(count/133)
  for i in range(parts):
   yield dict(clip=name,start=i*count//parts,end=(i+1)*count//parts)
if __name__=='__main__':
 if len(sys.argv)==1:
  print(json.dumps(list(chunks()),separators=(',',':')))
 else:
  n,a,b=sys.argv[1:]
  sp.run([sys.executable,'record.py',n+':'+a+':'+b],check=True)
  sp.run(['ffmpeg','-loglevel','error','-framerate','30','-start_number',a,'-i',f'frames/{n}-%04d.jpg','-frames:v',str(int(b)-int(a)),'-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=lanczos,format=yuv420p','-c:v','libx264','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-g','30','-crf','16','-preset','fast','-movflags','+faststart',f'{n}_{int(a):04}.mp4'],check=True)
