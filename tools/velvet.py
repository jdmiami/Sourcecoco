"""Run offline on a clean take. Original WAV is never overwritten."""
from pathlib import Path
import hashlib, os, urllib.request, argparse, subprocess
import numpy as np
import onnxruntime as ort
from scipy import signal
from scipy.ndimage import uniform_filter1d
import soundfile as sf

p=argparse.ArgumentParser()
p.add_argument('input',type=Path)
p.add_argument('--reference',type=Path,help='Optional second, softer take from the same speaker')
p.add_argument('--models',type=Path,default=Path(os.environ.get('OPENVOICE_DIR','.openvoice')))
args=p.parse_args()
revision='74104c72661cc678d7ef1b743f05321d1756a5b4'
def load(name,sha):
 path=args.models/(name+'.onnx')
 if not path.exists():
  args.models.mkdir(parents=True,exist_ok=True)
  urllib.request.urlretrieve(f'https://huggingface.co/Hinotsuba/OpenVoice-ONNX-v2/resolve/{revision}/{path.name}',path)
 if hashlib.sha256(path.read_bytes()).hexdigest()!=sha:raise ValueError('Model checksum mismatch')
 options=ort.SessionOptions()
 options.intra_op_num_threads=2
 return ort.InferenceSession(str(path),options,providers=['CPUExecutionProvider'])
sr=22050
def sound(path):
 raw=subprocess.check_output(['ffmpeg','-nostdin','-loglevel','error','-i',str(path),'-vn','-ac','1','-ar',str(sr),'-t','30','-f','f32le','pipe:1'])
 x=np.frombuffer(raw,dtype='<f4')
 if len(x)<sr*.38 or abs(x).max()<.0002: raise ValueError('Need a clear, audible take')
 x=signal.sosfilt(signal.butter(2,65,'high',fs=sr,output='sos'),x)
 return x*.82/np.max(abs(x))
def spectrum(x):
 y=np.lib.stride_tricks.sliding_window_view(np.pad(x,(384,384),'reflect'),1024)[::256]
 f=np.fft.rfft(y*signal.windows.hann(1024,sym=False),axis=1)
 return np.sqrt(np.abs(f)**2+1e-6)[None].astype('f')
def soften(x):
 # Gently lower the spectral centre, rounding out hard consonants.
 low=signal.sosfilt(signal.butter(1,420,fs=sr,output='sos'),x)
 top=signal.sosfilt(signal.butter(2,5600,'high',fs=sr,output='sos'),x)
 return x+.18*low-.15*top
extract=load('tone_extract','e91c2cb696e199d2519ed8b62ca6e3c8e42cb99ca13955dd6e188051486e681c')
convert=load('tone_color','896195b84b0cb87a828bb8cab06577e9c024356bc9727b1a8f4174154bc0affa')
def embedding(x):
 return extract.run(None,{'input':spectrum(x)})[0].reshape(1,256,1)
x=sound(args.input)
# Use the performer's own timbre, with a slightly darker reference.
reference=sound(args.reference) if args.reference else x
target=embedding(soften(signal.resample_poly(reference,106,100)))
base=embedding(x)
spec=spectrum(x).transpose(0,2,1)
result=convert.run(None,dict(audio=spec,audio_length=np.array([spec.shape[-1]],np.int64),
 src_tone=base,dest_tone=base*.16+target*.84,tau=np.array([.20],np.float32)))[0].flatten()
if not np.all(np.isfinite(result)) or np.max(abs(result))<.00001:raise ValueError('Invalid output')
# A subtle tempo and pitch relaxation. Keep pauses and dynamics from the original.
y=soften(signal.resample_poly(result.astype(float),103,100))
y/=np.max(abs(y))
rms=np.sqrt(np.maximum(1e-8,uniform_filter1d(y*y,size=1800)))
y*=np.minimum(1,(.14/rms)**.38)
y[:96]*=np.linspace(0,1,96)
y[-170:]*=np.linspace(1,0,170)
out=args.input.with_name(args.input.stem+'-velvet.wav')
subprocess.run(['ffmpeg','-loglevel','error','-n','-f','f32le','-ar',str(sr),'-ac','1','-i','pipe:0','-af','loudnorm=I=-16:LRA=8:TP=-2','-ar','48000','-c:a','pcm_s24le',str(out)],input=y.astype('<f4').tobytes(),check=True)
print(out)
