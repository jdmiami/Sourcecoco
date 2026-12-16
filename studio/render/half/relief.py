"""Generate the mould height field from cubic pen strokes in the front elevation."""
import numpy as np, cv2 as cv
from pathlib import Path
S=2
a=np.zeros((1300*S,1000*S),np.uint8)
def pen(w,pts,tone=255):
 p=np.asarray(pts).reshape(-1,2)
 for k in range(0,len(p)-3,3):
  u,v,x,y=p[k:k+4]
  for t in np.linspace(0,1,170):
   pos=u*(1-t)**3+3*v*t*(1-t)**2+3*x*t*t*(1-t)+y*t**3
   r=w if isinstance(w,(float,int)) else (w[k//3]*(1-t)+w[k//3+1]*t)
   cv.circle(a,tuple(np.rint(pos*S).astype(int)),max(1,int(S*r*.5)),tone,-1)
def oval(x,y,w,h,angle,r,tone=255):
 cv.ellipse(a,(x*S,y*S),(w*S,h*S),angle,0,360,tone,r*S,cv.LINE_AA)
# Embossing under the calligraphic name
oval(540,833,241,193,-11,16,173)
oval(540,833,225,178,-11,6,115)
pen(11,[406,722,506,765,559,708,631,699,676,698,695,724,659,726,634,727,607,705,661,680],160)
for row,(x,y,n) in enumerate([(481,786,5),(498,821,4),(495,861,4),(517,899,3),(542,939,2),(561,966,1)]):
 for i in range(n):oval(x+i*39,y-int(5*np.sin(i*2+row)),15,16,0,10,161+i*6)
pen(12,[450,852,407,832,386,770,407,744,427,713,457,783,432,801,481,767,466,818,450,852],160)
pen(12,[688,805,719,814,709,866,667,883,681,854,631,870,654,836,624,837,648,778,688,805],160)
# Lower sweep and large B with narrow hairlines and full downstrokes.
pen([8,20,15,10],[94,349,21,300,139,187,273,175,435,157,474,255,365,341,319,376,265,391,231,391])
pen([5,34,14],[361,128,272,175,207,406,115,579,99,608,88,615,87,621])
pen([10,28,14,9],[226,392,393,326,417,517,261,581,145,634,141,535,210,474,243,444,305,413,314,457])
pen([9,30,13,12,6],[516,356,459,309,345,477,405,499,446,518,513,398,544,334,520,379,480,500,540,457,660,365,787,56,713,111])
pen([9,32,13,24,7],[715,110,678,130,577,357,590,421,604,524,883,121,849,77,798,29,667,358,724,392,748,411,780,389,803,363])
pen([6,19,13],[779,398,806,377,845,372,875,379,900,382,911,375,913,364])
pen([19,30,7],[230,692,413,606,627,516,868,445,908,433,926,432,946,425])
oval(910,505,26,27,0,6,226)
cv.putText(a,'R',(898*S,518*S),cv.FONT_HERSHEY_SIMPLEX,1.08,235,3,cv.LINE_AA)
for i,c in enumerate('WIDE MOUTH'):
 font=cv.FONT_HERSHEY_SIMPLEX
 w,h=cv.getTextSize(c,font,3.15*S,10*S)[0]
 cv.putText(a,c,(int((99+89*i)*S-w/2),1180*S),font,3.15*S,235,10*S,cv.LINE_AA)
a=cv.GaussianBlur(a,(0,0),6.3*S)
a=cv.resize(a,(1000,1300),interpolation=cv.INTER_AREA)
cv.imwrite(str(Path(__file__).with_name('relief.png')),a)
