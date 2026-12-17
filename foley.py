"""Build from the original cue definitions and field recordings listed in audio/credits.txt."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pathlib import Path
import sys
recipe=Path('sound.py').read_text()
exec(recipe[:recipe.index('for sign in')].replace('rate=44100','rate=48000'))
assert abs(dur-2644/30)<.0001
def recording(idx):
 y,sr=sf.read(Path(sys.argv[2])/f'{idx}.wav')
 return resample_poly(y,160,147,axis=0).astype('f')
leaves,glass,tapwater,steel=map(recording,[1,2,3,4])
def field(t,source,start,d,v,speed=1):
 i=round(t*rate)
 x=source[int(start*rate):int((start+d)*rate)]
 x=resample_poly(x,100,round(speed*100),axis=0)
 x=x[:len(mix)-i]
 a=min(round(.055*rate),len(x)//2)
 x[:a]*=np.linspace(0,1,a)[:,None];x[-a:]*=np.linspace(1,0,a)[:,None]
 mix[i:i+len(x)]+=x*v
def save(k,gain):
 sf.write(root/(k+'.wav'),np.tanh(mix*gain),rate,subtype='PCM_24')
part=recipe[recipe.index('stroke(2.05'):recipe.index('mix[-rate')]
ice=part[part.index('stroke(t+.4,1.98'):part.index('tap(t+5.04')]
part=part.replace(ice,'').replace('tap(t+.56,113,.22)','tap(t+.56,113,.16)').replace('t+3.43','t+3.43')
exec(part)
field(5.1,leaves,1.24,4.2,.24,.91)
field(9.53,leaves,7,3.1,.22,1.14)
field(at['walk'],leaves,3.8,5,.077,.57)
field(at['pack']+7.82,steel,.45,.28,.125,.61)
for d in [2.37,8.52,9.64,10.74]:field(at['unfold']+d-.03,steel,.74,.19,.077,.87)
field(at['unfold']+8.53,glass,0,.84,.105,.66)
field(at['open-0']+1.01,leaves,1.8,.61,.25,.75)
for tag,start,d,k in [('open-0',4.93,2.21,.061),('taste-0',.86,1.18,.041),('strain-0',1.94,2.41,.048)]:
 field(at[tag]+start,tapwater,3.8,d,k,.97)
field(at['taste-0']+6.9,glass,0,.47,.055,1.23)
field(at['seal']+1.22,glass,0,.72,.085,.82)
field(at['home']+3.41,glass,0,.59,.085,.68)
mix[-22000:]*=np.linspace(1,0,22000)[:,None]
save('action',1.9)
mix.fill(0);t=at['pack']+2.87
exec(ice)
field(t+.42,steel,.27,2.1,.14,1.14)
save('ice',1.52)
# Ambiences wrap independently of the picture. Use exact integer cycles for motor tones.
for room in ('bay','farm','road','curb','home','gym','yoga','office'):
 mix=np.zeros((rate*16,2),np.float32)
 for sign in [-1,1]:
  for j in range(5):
   stroke(.1,15.8,85,385,.008,.36,.54*sign)
   stroke(.1,15.8,440,3300,.002,.32,.85*sign)
   mix=np.roll(mix,rate*3,axis=0)
 if room=='farm':
  field(.5,leaves,0,14.5,.1)
  for t in (1.3,6.2,12.7):
   for u in range(3):note(t+u*.16,2650-120*u,.151,.007,-.52,4200)
 if room in ['bay','curb']:
  for j in range(3):stroke(j*4.5,6.2,350,3200,.016,2.9,.54-j*.36)
 if room=='road':
  for h in (68,136,204):
   x=tab(16);place(0,.032*(68/h)*np.sin(2*np.pi*h*x+3*np.sin(x*2*np.pi/8)))
  for j in range(4):stroke(j*3.9+.77,2.5,170,1430,.042,1.12,-.56)
 if room=='gym':
  for j in range(3):tap(2+j*5,113,.07);tap(2.1+j*5,610,.027)
 if room=='office':
  for j in range(10):tap(2.41+j*.18+R(-.04,.07),R(290,410),.028)
 if room=='yoga':note(.72,523,12,.024,.27,0,True)
 if room=='home':field(4,leaves,4.1,5.6,.032)
 save(room,1.5)
