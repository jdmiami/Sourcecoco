"""A separate stereo effects stem. No recorded speech or interface cues."""
import sys, json, math
from pathlib import Path
from shots import chunks
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io.wavfile import write
root=Path(sys.argv[1])
rate=44100
lengths={a['clip']:a['end'] for a in chunks()}
frames={'miami-4':140,'grove':82,'crown':90,**lengths}
del frames['gym'],frames['yoga'],frames['home']
frames.update(seal=90,home=126)
now=0;at={}
for k,v in frames.items():
 at[k]=now/30;now+=v
dur=now/30
print(at,dur)
mix=np.zeros((round(dur*rate),2),np.float32)
rng=np.random.default_rng(68414)
R=rng.uniform
def tab(d):return np.arange(int(d*rate))/rate
def place(t,s,pan=0.):
 i=round(rate*t);l=min(len(mix)-i,len(s))
 if l>0:mix[i:i+l]+=s[:l,None]*np.sqrt([1-pan,1+pan])
def stroke(t,d,low,hi,vol,edge=.1,pan=0,decay=0):
 x=tab(d);n=sosfilt(butter(2,[low,hi],btype='band',fs=rate,output='sos'),rng.normal(size=len(x)))
 env=np.sin(np.pi*.5*np.clip(np.minimum(x,d-x)/edge,0,1))**2
 mod=.88+.12*np.sin(5*x+2*t)+.11*np.cos(x*1.47)+.17*np.sin(1.03*x+1.1)
 place(t,vol*mod*env*n/(n.std()+1e-8)*np.exp(-decay*x),pan)
def note(t,hz,d,vol,pan=0,curve=0,hold=False):
 x=tab(d);env=np.sin(np.pi*x/d)**2 if hold else (1-np.exp(-x*1580))*np.exp(-6*x/d)
 place(t,vol*np.sin(2*np.pi*(hz*x+curve*x*x*.5))*env,pan)
def tap(t,f,g,pan=0):
 stroke(t,.095,1050,7900,g*.31,.0015,pan,57)
 for r,a in [(1,1),(2.37,.3),(3.78,.18)]:note(t,f*r,.29/r**.6,g*a,pan,-f*.24)
def stream(t,d,f,pan=0):
 stroke(t,d,520,4200,.015,.12,pan)
 stroke(t,d,90,445,.018,.21,pan)
 for u in np.arange(.04,d-.065,.008):
  freq=f*R(.66,3.1)*(1+.39*u/d)
  note(t+u+R(0,.006),freq,R(.015,.062),R(.006,.053)*np.sin(np.pi*u/d)**.35,pan+R(-.14,.14),freq*R(2,12))
 note(t+d+.075,f*1.92,.093,.031,pan,f*9)
for sign in [-1,1]:
 for i in np.arange(0,dur-1,5.6):
  stroke(i,7.5,80,510,.008,1.87,sign*.62)
  stroke(i,7.5,1070,5400,.002,2.2,sign*.72)
for i in np.arange(0,dur-2,9.6):
 for k,f in enumerate([110,164.8138,246.94,329.63,415.305,493.88]):
  h=f*[1,1.12246,1.33484,1][int(i/9.6)%4]
  note(i+.35*k,h,12.35,.018*(.77**k),R(-.62,.62),.003,True)
  note(i+.21*k,h*1.002,12,.008*(.75**k),R(-.54,.54),-.004,True)
stroke(2.05,5.15,62,410,.035,2.2)
for t in (7.8,10.1,18.7,20.05):
 for u in np.arange(0,.5,.14):note(t+u,2450-410*u,.118,.012,R(-.79,.73),R(-5200,3000),True)
for k in range(3):
 t=at['pick']+1.18+k*1.57
 for dt in [-.58,-.32,-.13]:stroke(t+dt,.125,490,4750,.029,.038,-.2)
 tap(t,540,.14);tap(t+.016,880,.13);tap(t+.56,113,.22)
 stroke(t+.08,.44,80,405,.021,.16)
stroke(at['walk'],6.53,86,470,.027,.48)
for i in range(10):tap(at['walk']+.29+.65*i,R(76,121),R(.025,.049))
t=at['pack']+2.87
for i in range(3):tap(t+i*.047,168+i*25,.138)
stroke(t+.4,1.98,1350,8900,.031,.14)
for i in range(141):tap(t+R(.41,2.25),R(890,2850),R(.011,.047),R(-.5,.5))
tap(t+5.04,220,.145);tap(t+5.2,835,.11)
t=at['drive']
stroke(t,17.8,51,250,.031,1.85)
for u,f in [(0,55),(3.65,62),(7.2,67),(11.1,71)]:
 for i in range(1,4):note(t+u,f*i,5.5,.043/i,0,4*i,True)
for u in [4.8,9.1,13.8]:stroke(t+u,1.5,180,2450,.021,.64,-.45)
for i in [1.8,2.39,4.27,4.89,5.14,6.36,7.8,8.94,9.61,10.16,10.66,11.08]:
 tap(at['unfold']+i,R(180,520),.092,R(-.32,.32))
for k in range(3):
 t=at[f'open-{k}']
 stroke(t+1.13,.61,1050,6300,.032,.075)
 tap(t+1.41,425,.14);tap(t+1.8,310,.058)
 stroke(t+1.86,1.43,200,1750,.03,.09)
 tap(t+3.1,181,.154)
 stream(t+4.85,2.47,385,-.14)
 tap(t+7.99,124,.13)
 stroke(t+8.93,1.22,180,1230,.023,.35,-.29)
 t=at[f'taste-{k}']
 stream(t+.83,1.3,718,-.12)
 tap(t+2.79,885,.083);tap(t+6.92,1050,.07)
 t=at[f'strain-{k}']
 if k==0:tap(t+1.08,1340,.08)
 stream(t+1.79,2.71,452+71*k,.2)
 tap(t+6,643,.081)
t=at['seal']
tap(t+1.28,1295,.094)
stroke(t+1.31,1.25,980,6600,.023,.081,0)
for i in range(34):tap(t+1.32+i*.036,1580,.019)
tap(t+2.56,752,.15);tap(t+2.59,1295,.118)
tap(at['home']+3.45,245,.127)
for i,f in enumerate([659.255,987.76,1318.5]):note(at['home']+3.43+i*.113,f,.62,.055/(i+1))
mix[-rate//2:]*=np.linspace(1,0,rate//2)[:,None]
write(root/'effects.wav',rate,(np.tanh(mix*3.2)*29000).astype('int16'))
(root/'mix.json').write_text(json.dumps(at))
