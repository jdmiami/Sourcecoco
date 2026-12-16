"""Green bracts and a broken, transverse flower stalk. Local crown plane, Z up."""
from math import sin,cos,pi,sqrt
import random,json
def cap(n,detail=True):
 rng=random.Random(392+n)
 v=[];c=[];tri=[]
 # Work in millimetres. Colour channels are linear.
 def add(x,y,z,tone):
  v.append([round(i*.001,7) for i in (x,y,z)])
  c.append([round(max(.001,col),4) for col in tone])
 def surface(nx,ny,fn):
  for j in range(ny+1):
   for i in range(nx+1):
    h=len(v)
    fn(i/nx,j/ny)
    if i and j:tri.extend(((h-nx-2,h-nx-1,h),(h-nx-2,h,h-1)))
 for level,radius in enumerate((33.2,26.5,17.9) if detail else (30.4,24.8,17.9)):
  for petal in range(3):
   phase=petal*2*pi/3+level*1.093+n*1.263
   size=(.95+.085*rng.random())*radius
   def leaf(u,t):
    w=2*u-1
    a=phase+w*1.182+.072*t
    split=max(0,cos(4.4*pi*w+phase))**28
    R=size*(1-.17*w*w+.028*sin(w*10+phase)+.013*sin(33*w)-.061*split)
    r=.12+(R-.12)*t
    z=2.44+.45*cos(3*a+.2)*t+1.82*level+1.23*w*t+(2.4+level*.55)*sin(pi*t)*(.81-.24*w*w)-.62*t**7
    if detail:z-=1.9*t**6*(r/33)**5
    z+=.14*t*sin(17*a+2*t)+.09*sin(71*a)*t
    s=.66+.19*t+.14*cos(6*w+phase)+.084*sin(53*w+t)+rng.random()*.14
    col=(.096+.12*t**3,.182+.072*t,.026)
    if t>.87:col=(.31,.279,.058)
    if t>.953-.047*split or abs(w)>.976:col=(.079,.026,.008)
    add(r*cos(a),r*sin(a),z,[i*s for i in col])
   surface(80 if detail else 34,26 if detail else 12,leaf)
 def stem(points,old):
  # Cross sections perpendicular to the arm. The short broken end has a pale core.
  angle=([.24,-.29,.42] if detail else [.24,-.55,.42])[n%3]
  def stalk(u,t):
   k=min(len(points)-2,int(t*(len(points)-1)))
   part=t*(len(points)-1)-k
   p,q=points[k:k+2];a=u*2*pi
   x,y,z,r=[a+(b-a)*part for a,b in zip(p,q)]
   rib=.078*sin(8*a+t*3)+.04*sin(15*a)
   radius=r*(1+rib)
   x+=.52*sin(7*a)*t
   y+=radius*cos(a);z+=radius*sin(a)
   tone=(.17,.224,.045) if t<.71 else (.14,.068,.019)
   if old and .22<t<.49:tone=(.058,.032,.016)
   if t>.89:tone=(.585,.327,.136)
   if detail and old:z+=max(0,-x-17)*.206
   add(cos(angle)*x-sin(angle)*y,sin(angle)*x+cos(angle)*y,z,[b*(.87+1.52*rib+rng.random()*.16)for b in tone])
  surface(40 if detail else 20,(len(points)-1)*4,stalk)
 stem([(-2,0,7,6),(6,0,9,5.6),(12,-1,10,4.9),(17,-2,11,4.5),(19,-2,10.9,4),(19.1,-2,10.9,.01)],False)
 L=([1,.995,1.19] if detail else [1,.68,1.19])[n%3]
 stem([(0,0,8,5),(-8,0,10,4.7),(-14,1,11,3.45),(-18,2,11,3.2),(-24*L-4,2,10,3.5),(-32*L-4,5,9,3),(-33*L-4,5,9,3.65),(-41*L-3,5,7,2.65),(-46*L-4,3,6,2.35),(-46*L-4.1,3,6,.01)],True)
 for i in range(32 if detail else 9):
  a=rng.random()*2*pi;rad=rng.random()*3.45
  x=18.6;y=-2+cos(a)*rad;z=10.9+sin(a)*rad;l=rng.uniform(.7,3)
  stem([(x,y,z,.105),(x+l,y+.22,z+.36,.045)],False)
 return v,c,tri
if __name__=='__main__':
 with open('source/calyx.json','w')as f:json.dump([cap(n,False)for n in range(3)],f,separators=(',',':'))
