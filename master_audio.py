import subprocess as sp,sys, numpy as np,soundfile as sf,json,hashlib
from pathlib import Path
root=Path(sys.argv[1])
run=lambda *a:sp.run(['ffmpeg','-nostdin','-v','error','-y',*a],check=True)
def wav(n):
 return sf.read(root/(n+'.wav'),dtype='float32')[0]
def encode(n,src,filters='anull',rate='172k'):
 run('-i',src,'-af',filters,'-ar','48000','-c:a','aac','-b:a',rate,'-movflags','+faststart',f'audio/{n}.m4a')
rooms=['bay','farm','road','curb','home','gym','yoga','office']
for n in rooms+['sunrise','action']:
 encode(n,root/(n+'.wav'),rate='112k' if n in rooms else '212k')
encode('ice',root/'ice.wav','atrim=start=19.333333:end=27.666667,asetpts=PTS-STARTPTS')
encode('flight',root/'action.wav','atrim=end=7.4,atempo=1.72')
mix=wav('sunrise')*.72+wav('action')*.84
mix[:7200]*=np.linspace(0,1,7200)[:,None]
for a,b,n in [(0,5,'bay'),(5,27.7,'farm'),(27.7,43.5,'road'),(43.5,84,'curb'),(84,88.13,'home')]:
 x=wav(n)
 i=int(48000*max(0,a-.55));j=min(round((b+.55)*48000),len(mix));d=j-i
 env=np.minimum(np.minimum(np.arange(d),np.arange(d)[::-1])/52800,1.)
 mix[i:j]+=np.tile(x,(4,1))[:d]*env[:,None]*.64
mix[-108000:]*=np.cos(np.linspace(0,np.pi/2,108000))[:,None]
for n in ('natural','journey'):
 if n=='journey':mix+=wav('ice')*.66
 sf.write(root/'pre.wav',mix,48000,subtype='FLOAT')
 src=n+'.mp4'
 out=root/src
 run('-i',src,'-i',root/'pre.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-16:LRA=8:TP=-1.6','-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','comment=Waterfront Sunrise • Source Coco. Sound recordings by Gravity Sound, CC BY 4.0. Credits at audio/credits.txt',out)
 def digest(p):
  return sp.check_output(['ffmpeg','-v','error','-i',p,'-map','0:v','-c','copy','-f','hash','-'])
 assert digest(src)==digest(out)
 print(n, digest(out),flush=True)
