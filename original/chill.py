"""Composite refracting condensation into the film using Blender lens tracks."""
from pathlib import Path
import numpy as np, cv2 as cv, json, sys, subprocess as sp, math
cv.setNumThreads(1)
tmp=Path(sys.argv[1])
def clamp(x):return np.clip(x,0.,1.)
def ramp(t):
 t=clamp(t)
 return t*t*(3-2*t)
rng=np.random.default_rng(485)
drops=[]
for j in range(1200):
 theta=rng.uniform(-1.295,1.295)
 z=rng.uniform(.008,.127)
 radius=.000105+.00143*rng.random()**7
 x=.04*theta
 if any((x-t*.04)**2+(z-k)**2 < (r+radius+.0003)**2 for t,k,r,b in drops):continue
 drops.append((theta,z,radius,.52*rng.random()))
theta,z,radius,birth=np.array(drops).T
def profile(z):
 return np.interp(z,[.002,.008,.015,.112,.121,.132,.14],[.033,.0389,.0402,.0402,.039,.034,.03])
def point(a,z):
 r=profile(z)
 return np.stack([np.sin(a)*r,-np.cos(a)*r,z,np.ones_like(z)])
def project(L,P):
 q=L@P
 return 540*(1+q[0]/q[3]),960*(1-q[1]/q[3])
def cold(img,L,elapsed):
 if elapsed<.001:return
 # Edge mist. Map a grid on the curved wall and keep its mask inside the rim.
 h=np.linspace(.004,.132,56)
 angles=np.linspace(-1.40,1.40,68)
 Z,A=np.meshgrid(h,angles)
 p=point(A.reshape(-1),Z.reshape(-1))
 X,Y=project(L,p)
 top=max(0,int(Y.min()-9));left=max(0,int(X.min()-9))
 roi=img[top:int(Y.max()+10),left:int(X.max()+10)]
 H,W=roi.shape[:2]
 shape=(len(angles),len(h))
 X=X.reshape(shape)-left;Y=Y.reshape(shape)-top
 outer=np.concatenate([np.stack([X[0,:],Y[0,:]],1),np.stack([X[:,-1],Y[:,-1]],1),np.stack([X[-1,::-1],Y[-1,::-1]],1),np.stack([X[::-1,0],Y[::-1,0]],1)])
 matte=np.zeros((H,W),np.float32)
 cv.fillPoly(matte,[np.int32(outer)],1)
 matte=cv.GaussianBlur(matte,(25,25),5)
 # Mist progressively blooms from the heel upwards as the cold water rises.
 fall=clamp((np.arange(H,dtype='f')[:,None]/H+1.4*elapsed-1.06)*4)
 mask=matte*fall*ramp(elapsed*3)
 edge=np.linspace(-1,1,W,dtype='f')[None,:]**2
 weight=mask*(.145+.235*edge)
 diff=cv.GaussianBlur(roi,(11,11),2.8)
 roi[:]=np.clip(roi.astype('f')+(diff.astype('f')-roi)*(.37*mask[:,:,None])+(np.array([231,229,214],dtype='f')-roi)*weight[:,:,None],0,255).astype('uint8')
 # Convex bead refraction, a lower caustic and a displaced small sun highlight.
 slide=.006*ramp((elapsed-1.1)*.6)*(radius>.0014)
 zz=z-slide
 X,Y=project(L,point(theta,zz))
 _,Y1=project(L,point(theta,zz+.001))
 size=abs(Y-Y1)*radius*1000*ramp((elapsed-birth-.41*z/.13)*2.3)
 src=roi.copy()
 for i in np.flatnonzero(size>.64):
  a=X[i]-left;b=Y[i]-top
  rx=size[i]*(1-.55*abs(math.sin(theta[i]))**2)
  ry=size[i]*(1.12+.26*slide[i]/.006)
  l=max(0,int(a-rx-1));t=max(0,int(b-ry-1));right=min(W,int(a+rx+2));bottom=min(H,int(b+ry+2))
  if right<=l or bottom<=t:continue
  x=(np.arange(l,right,dtype='f')[None,:]-a)/rx
  y=(np.arange(t,bottom,dtype='f')[:,None]-b)/ry
  rr=x*x+y*y
  opacity=clamp((1-rr)*min(rx,ry)*.8+.28)*.94
  ref=src[np.int32(np.clip(b-y*ry*1.59,0,H-1)),np.int32(np.clip(a-x*rx*1.31,0,W-1))]
  glow=184*np.exp(-((x+.34)**2+(y+.48)**2)*20)+86*np.exp(-((x-.08)**2+(y-.56)**2)*4.5)
  result=ref*(.87-.31*rr[:,:,None])+glow[:,:,None]
  block=roi[t:bottom,l:right]
  block[:]=np.clip(block+(result-block)*opacity[:,:,None],0,255).astype('uint8')
def encode(id,keys):
 out=Path('clips/cold-'+id+'.mp4')
 proc=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-s','1080x1920','-pix_fmt','bgr24','-r','30','-i','-','-vf','scale=out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','15','-preset','veryfast','-threads','2','-g','30','-video_track_timescale','30000','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',out],stdin=sp.PIPE)
 for key in keys:
  path='home' if id!='service' else key
  lens=json.load(open(tmp/(path+'.json')))
  cap=cv.VideoCapture('clips/'+key+'.mp4',cv.CAP_FFMPEG,[cv.CAP_PROP_N_THREADS,2])
  assert cap.isOpened()
  for j,L in enumerate(lens):
   ok,img=cap.read();assert ok
   t=(dict(home=271,seal=181).get(path,0)+j-56)/129
   cold(img,np.array(L),t)
   if j==85:cv.imwrite(str(tmp/('beads-'+key+'.jpg')),cv.resize(img,(360,640),interpolation=cv.INTER_AREA))
   proc.stdin.write(img.tobytes())
  cap.release()
 proc.stdin.close();assert proc.wait()==0
 print(out,flush=True)
for key in sys.argv[2:]:encode(key,['strain-0','seal'] if key=='service' else [key])
