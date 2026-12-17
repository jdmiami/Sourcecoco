"""Original 32-bar cue. Render stereo and fold the tails back to the beginning."""
from pathlib import Path
import numpy as np, soundfile as sf, sys
from scipy.signal import butter,sosfilt
out=Path(sys.argv[1]);out.mkdir(exist_ok=True)
sr=48000
n=2644*1600
beat=n/(128*sr)
two=2*np.pi
rng=np.random.default_rng(127)
R=rng.uniform
grid=lambda d:np.arange(round(sr*d))/sr
def filt(x,f,typ='lowpass'):return sosfilt(butter(2,f,btype=typ,output='sos',fs=sr),x)
def Hz(m):return 440*2**((m-69)/12)
mix=np.zeros((n,2),dtype='f')
def put(b,y,v,pan=0):
 start=round(sr*beat*b)%n
 wave=y[:,None]*v*np.sqrt([1-pan,1+pan])
 k=min(n-start,len(y))
 mix[start:start+k]+=wave[:k]
 if len(y)>k:mix[:len(y)-k]+=wave[k:]
def key(b,m,d,vol,pan,lead=False):
 x=grid(d*beat+.49)
 f=Hz(m)*R(.999,1.001)
 p=two*f*x
 env=(1-np.exp(-x*220))*np.exp(-x*(1.02 if lead else .74))*np.exp(-np.maximum(x-d*beat,0)*14)
 hammer=.48*np.exp(-x*5)*np.sin(p*2.004)+.12*np.exp(-x*19)*np.sin(p*5.002)
 y=.65*np.sin(p+hammer)+.32*np.sin(p*.998+.23*np.sin(x*5))+.19*np.sin(p*2.0006+.12)*np.exp(-x*2)
 if lead:y+=.26*np.cos(p*3.997)*np.exp(-x*3)+.13*np.sin(p*6.01)*np.exp(-x*6)
 put(b,env*y,vol,pan)
 put(b+.753,env*y,.13*vol,-pan)
 put(b+1.51,env*y,.048*vol,pan)
def bass(b,m,d,v):
 x=grid(beat*d+.23);p=two*Hz(m)*(x+.00034*(1-np.exp(-60*x)))
 env=(1-np.exp(-225*x))*np.exp(-x*.99-30*np.maximum(x-d*beat,0))
 put(b,env*np.tanh(np.sin(p)+.45*np.sin(2*p)*np.exp(-x*2)+.15*np.sin(3*p)*np.exp(-x*5)),v)
def kit(b,f,g,pan):
 x=grid(.38)
 if f==0:
  y=np.sin(two*(54*x+1.41*(1-np.exp(-45*x))))*np.exp(-15*x)
 elif f==1:
  y=filt(rng.normal(size=len(x)),[4800,12800],'bandpass')*np.exp(-38*x)*(1-np.exp(-115*x))
 elif f==2:
  y=filt(rng.normal(size=len(x)),[1300,5100],'bandpass')*np.exp(-29*x)+.28*np.sin(two*415*x)*np.exp(-46*x)
 else:y=(np.sin(two*f*x+.8*(1-np.exp(-41*x)))+.3*np.sin(two*1.65*f*x))*np.exp(-20*x)
 put(b,y*(1-np.exp(-x*980)),g,pan)
# Fmaj9, Em7, Am9, Gm9, C13 with movement in the inner voices
prog=[(29,[53,57,60,64,67]),(28,[52,55,59,62,67]),(33,[55,59,60,64]),(33,[55,59,62,64]),
 (26,[53,57,60,64]),(31,[53,57,58,62]),(36,[52,58,62,69]),(36,[52,58,62,67])]
for i in range(32):
 b=i*4;m,notes=prog[i%8]
 if i%8==3 and i>=8: m,notes=38,[54,60,64,69]
 strength=.47 if i<2 or i>=29 else .78 if i in (2,3,22,23,24,25) else 1.
 for u,d,g in [(0,1.28,.051),(1.55,.46,.026),(2.54,1.14,.037)]:
  if u>0 and (i<2 or i>=30 or (i%3==1 and u<2)):continue
  for j,t in enumerate(notes):
   key(b+u+j*.015+R(.001,.013),t,d,g*R(.84,1.07),-.32+.16*j)
 bass(b+.01,m,1.32,.175)
 if i!=31:
  bass(b+1.54,m+7,.34,.106*strength)
  bass(b+2.52,m+12 if i%2 else m,.82,.138*strength)
 if i%4==3 and i!=31:bass(b+3.55,prog[(i+1)%8][0]+1,.26,.094)
 if i>0 and i<31:
  for j in range(16):
   kit(b+j*.25+(.026 if j%2 else .004)+R(-.006,.006),1,[.021,.014,.047,.018][j%4]*strength*R(.86,1.14),.33 if j%2 else -.4)
  for t in ([0,2.54] if i%2==0 else [0,1.78,2.52]):kit(b+t,0,.173*strength*(1 if t!=1.78 else .42),0)
  for t in [1.02,3.03]:kit(b+t,2,.076*strength,-.18)
  for j,t in enumerate([.78,1.53,2.27,3.54] if i%2 else [.54,1.78,3.27]):
   kit(b+t,[216,324,247,218][j],.03*strength,.26)
for i in [0,8,16,24]:
 phr=[(.55,76), (1.54,79),(2.52,81),(4.05,79),(5.54,74),(7.75,71),(8.51,72)] if i!=16 else [(1,72),(2.5,76),(3.54,79),(5.53,74),(8,71)]
 if i==24:phr=[(21.5,74),(22.55,77),(24,76),(26.55,72),(29.5,67)]
 for b,m in phr:key(i*4+b,m,1.03,.042,.12,True)
# Discrete early reflections and short diffuse tail
dry=mix.copy()
for j in range(62):
 dt=R(.02,1.25)
 mix+=np.roll(dry[:,::(-1 if j%2 else 1)],int(dt*sr),axis=0)*(.062*np.exp(-dt*2.68)*(-1)**j)
sf.write(out/'sunrise.wav',np.tanh(mix*1.56),sr,subtype='PCM_24')
