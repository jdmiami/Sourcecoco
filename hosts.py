"""Offline voice build. Pass the local Supertonic 3 checkpoint directory and a scratch folder."""
from pathlib import Path
import numpy as np,soundfile as sf,json,supertonic,sys,subprocess as sp
t=supertonic.TTS(model_dir=sys.argv[1],auto_download=False,intra_op_num_threads=2,inter_op_num_threads=1)
tmp=Path(sys.argv[2]);tmp.mkdir(exist_ok=True)
Path('audio').mkdir(exist_ok=True)
np.random.seed(513)
for lang,lines in json.load(open('source/prompts.json')).items():
 for key,line in lines.items():
  for host,number,speed in [('a',3,.994),('b',1,.952)]:
   name=f'{lang}-{host}-{key}'
   out=Path(f'audio/{name}.m4a')
   if out.exists():continue
   x,_=t.synthesize(line,t.get_voice_style(voice_name='F'+str(number)),lang=lang,total_steps=14,speed=speed)
   x=x.flatten()
   voice=np.where(abs(x)>.004)[0]
   x=x[max(voice[0]-2646,0):voice[-1]+8064]
   x[:480]*=np.linspace(0,1,480);x[-1200:]*=np.linspace(1,0,1200)
   print(name,round(len(x)/t.sample_rate,2),flush=True)
   src=tmp/(name+'.wav')
   sf.write(src,x,t.sample_rate)
   sp.run(['ffmpeg','-v','error','-y','-i',src,'-af','highpass=f=78,equalizer=f=2600:t=q:w=1:g=-1.15,acompressor=threshold=0.14:ratio=1.8:attack=14:release=105,loudnorm=I=-16:TP=-2:LRA=7','-ar','48000','-c:a','aac','-b:a','144k','-movflags','faststart',out],check=True)
