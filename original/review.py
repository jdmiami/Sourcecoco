"""Build the producer's separate shot review. Requires reportlab, fonttools, ffmpeg.
Usage: python original/review.py OLD_CLIP_DIR SCRATCH_DIR OUTPUT.pdf
"""
import json,sys,subprocess as sp
from pathlib import Path
from fontTools.ttLib import TTFont as Font
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor as C

previous,tmp,output=map(Path,sys.argv[1:])
tmp.mkdir(exist_ok=True,parents=True)
timeline=json.loads(Path('clips/routes.json').read_text())['master']['timeline']
for key,name in [('Sans','dmsansnormal400'),('Medium','dmsansnormal500'),('Serif','instrumentserifnormal400'),('Italic','instrumentserifitalic400')]:
 f=Font('assets/'+name+'.woff');f.flavor=None
 dest=tmp/(key+'.ttf');f.save(dest)
 pdfmetrics.registerFont(TTFont(key,str(dest)))
W,H=720,972
c=Canvas(str(output),pagesize=(W,H))
c.setTitle('Source Coco   /   Miami to glass   /   Material and motion review')
c.setAuthor('Source Coco')
green='#112F25';ink='#19332B';light='#F6F5EC';muted='#516658';gold='#C6CFA4';pale='#DCDDCA'
def label(x,y,txt,font='Sans',size=12,colour=ink,right=False):
 assert pdfmetrics.stringWidth(txt,font,size) <= (x-25 if right else W-x-25),txt
 c.setFont(font,size);c.setFillColor(C(colour))
 (c.drawRightString if right else c.drawString)(x,H-y,txt)
def rule(y,clr=pale):
 c.setStrokeColor(C(clr));c.setLineWidth(.65);c.line(34,H-y,W-34,H-y)
def page(no,section,dark=False):
 c.setFillColor(C(green if dark else light));c.rect(0,0,W,H,fill=1,stroke=0)
 text=light if dark else ink;dim=gold if dark else muted
 label(34,43,'Source Coco','Italic',26,text)
 label(686,39,section,'Medium',10,dim,True)
 rule(59,dim if dark else pale);rule(923,dim if dark else pale)
 label(34,946,'MIAMI    /    30 FPS     •     1080 × 1920     •     2,644 FRAMES','Medium',10,dim)
 label(686,946,f'{no:02d}    /    10','Medium',10,dim,True)
def still(p,y,x,w):
 c.drawImage(str(p),x,H-y-w*16/9,w,w*16/9)
def ff(*args):
 sp.run(['ffmpeg','-v','error','-threads','2','-y',*args],check=True)
def sample(root,key,index):
 target=tmp/('before' if root==previous else 'now')
 target.mkdir(exist_ok=True)
 img=target/f'{key}-{index}.jpg'
 if not img.exists():ff('-ss',str(index/30),'-i',root/f'{key}.mp4','-filter_threads','2','-vf','scale=486:864','-frames:v','1','-q:v','2',img)
 return img
def stamp(s):
 return f'{int(s)//60:02d}:{int(s)%60:02d}'
now=Path('clips')
page(1,'MATERIAL & MOTION REVIEW     /     BRICKELL TO HOME',True)
label(34,126,'Miami to glass','Serif',64,light)
label(34,161,'Three harvested. One opened. One taste. One full jar.','Sans',17,gold)
for i,(clip,k) in enumerate([('pick',37),('drive',283),('open-0',118),('seal',85)]):
 still(sample(now,clip,k),190,34+164*i,159)
label(34,517,'Review order','Serif',33,light)
label(686,514,'TIME IN THE CLEAN FILM','Medium',10,gold,True)
rows=[
 ('01','Fruit and light','Follow the same satin green from the palm to the opening.','00:07–00:19   /   00:57–01:07'),
 ('02','Truck and cooler','Check the metal grain, road reflections and tire contact.','00:19–00:34'),
 ('03','Street and entrance','Watch the glazing, water and paving during the turn.','00:34–00:46'),
 ('04','Wood and steel','Compare the moving worktop to the close-up planks.','00:46–00:57   /   01:07–01:15'),
 ('05','Fill and finish','Follow the rising surface, seal and selected room.','01:15–01:28')]
for i,(n,key,detail,ts) in enumerate(rows):
 y=536+i*60;rule(y,'#426255')
 label(34,y+23,n,'Medium',12,gold);label(71,y+23,key,'Medium',15,light)
 label(71,y+44,detail,'Sans',12,gold);label(686,y+22,ts,'Medium',11,gold,True)
label(34,867,'The harvest represents an order. Actual fruit yield varies.','Italic',21,light)
label(34,894,'Interactive pauses extend these times. Customer controls stay in the website layer.','Sans',12,gold)
c.showPage()
checks=[
 ('pick',69,'In the canopy','Read the three lobes in the shade.','Watch the light break across the fibers.'),
 ('walk',90,'The padded tray','Look for weight in the cushion contact.','Compare the shadow under the steel lip.'),
 ('pack',69,'Over the bed','Compare the grain direction in the deck.','Check reflected light inside the cooler.'),
 ('drive',69,'Leaving the farm','Check the roof, window seals and tires.','The cab should stay grounded in the turn.'),
 ('drive',298,'Across the bay','Look for moving reflections on steel.','Check the glass and wake behind the load.'),
 ('arrival',69,'The lobby corner','The wall now turns into a glazed frontage.','Follow the bronze trim behind the cooler.'),
 ('unfold',326,'At the worktop','Follow the grain across each bevel.','Look for contact at the base of each fruit.'),
 ('open-0',120,'The first opening','Check the pressure marks and sheen.','The fibers should stay fixed as the fruit tilts.'),
 ('strain-0',139,'The symbolic fill','The previous cut held one third here.','The new jar reaches its full level in one pass.')]
for pn in [2,3,4]:
 page(pn,'MATCHED FRAMES     /     '+['FRUIT & HANDLING','TRUCK & CITY','PREPARATION & FILL'][pn-2])
 label(34,112,'Surface comparison','Serif',43)
 label(34,142,'PREVIOUS','Medium',10,muted);label(184,142,'CURRENT','Medium',10,muted)
 label(345,142,'SAME CLIP AND FRAME','Medium',10,muted)
 for j in range(3):
  key,k,head,a,b=checks[(pn-2)*3+j];y=154+254*j
  item=next(i for i in timeline if i['id']==key)
  still(sample(previous,key,k),y,34,136)
  still(sample(now,key,k),y,184,136)
  label(345,y+64,stamp((item['at']+k)/30)+'    /    '+key.upper()+'    •    FRAME '+str(k+1),'Medium',10,muted)
  label(345,y+108,head,'Serif',32)
  label(345,y+139,a,'Sans',13)
  label(345,y+160,b,'Sans',13)
 c.showPage()
# PTS starts at zero. Explicitly include the last four frames' interval.
if not (tmp/'s089.jpg').exists():
 ff('-i','journey.mp4','-filter_threads','2','-vf','select=not(mod(n\\,30)),scale=288:512','-fps_mode','vfr','-q:v','2',tmp/'s%03d.jpg')
chapters=[
 ('Arrival in the grove','Follow the north-up descent and three releases. Only the final fruit leads the camera down.'),
 ('From cushion to ice','Check the fork, tire contact, husk shadows and the moment the metal lid closes.'),
 ('From farm to curb','Watch the truck turn. Follow the shifting horizon across the box and the waterfront windows.'),
 ('Setting the table','Look for a steady case hinge, continuous grain and the contact under each fruit.'),
 ('One taste','Watch the cork lift and the sample leave frame. The cup must land before the pitcher moves.'),
 ('One uninterrupted fill','Follow the rising water to the shoulder. Check the seal and the final shelf contact.')]
for j,(title,check) in enumerate(chapters):
 start=j*15;stop=min(88,start+14)
 page(5+j,f'ONE FRAME PER SECOND     /     {stamp(start)} – {stamp(stop)}')
 label(34,108,title,'Serif',40)
 label(34,136,check,'Sans',12)
 for i in range(start,stop+1):
  x=34+132*((i-start)%5);y=159+252*((i-start)//5)
  still(tmp/f's{i+1:03d}.jpg',y,x,123)
  label(x,y+237,stamp(i),'Medium',11)
  shot=next(s['id']for s in timeline if s['at']<=i*30<s['at']+s['frames'])
  label(x+123,y+237,shot.split('-')[0].upper(),'Sans',9,muted,True)
 c.showPage()
c.save()
