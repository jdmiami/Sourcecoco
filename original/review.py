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
c.setTitle('Source Coco   /   From grove to glass   /   Film review')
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
 label(686,946,f'{no:02d}    /    13','Medium',10,dim,True)
def still(p,y,x,w):
 c.drawImage(str(p),x,H-y-w*16/9,w,w*16/9)
def ff(*args):
 sp.run(['ffmpeg','-nostdin','-v','error','-threads','2','-y',*args],check=True)
def sample(root,key,index):
 target=tmp/('before' if root==previous else 'now')
 target.mkdir(exist_ok=True)
 img=target/f'{key}-{index}.jpg'
 if not img.exists():ff('-ss',str(index/30),'-i',root/f'{key}.mp4','-filter_threads','2','-vf','scale=486:864,format=yuvj420p','-frames:v','1','-q:v','2',img)
 return img
def stamp(s):
 return f'{int(s)//60:02d}:{int(s)%60:02d}'
now=Path('clips')
page(1,'FILM REVIEW     /     MIAMI TO HOMESTEAD AND BACK',True)
label(34,126,'From grove to glass','Serif',64,light)
label(34,161,'Three harvested. One opened. One taste. One full jar.','Sans',17,gold)
for i,(clip,k) in enumerate([('walk',49),('open-0',14),('cold-service',260),('cold-office',125)]):
 still(sample(now,clip,k),190,34+164*i,159)
label(34,517,'Review order','Serif',33,light)
label(686,514,'TIME IN THE CLEAN FILM','Medium',10,gold,True)
rows=[
 ('01','Three fruit','One flight and one harvest for every order size.','00:00–00:19'),
 ('02','Temperature','The choice follows the wheelbarrow. Only Cold Reserve gets ice.','00:19–00:28'),
 ('03','Time and address','The window controls the daylight grade. Enter the address during the drive.','00:28–00:46'),
 ('04','At the curb','Change the entrance at the delivery prompt, before the first opening.','00:46–00:57'),
 ('05','A single glass','Taste, strain, seal and place the same jar at the chosen destination.','00:57–01:28')]
for i,(n,key,detail,ts) in enumerate(rows):
 y=536+i*60;rule(y,'#426255')
 label(34,y+23,n,'Medium',12,gold);label(71,y+23,key,'Medium',15,light)
 label(71,y+44,detail,'Sans',12,gold);label(686,y+22,ts,'Medium',11,gold,True)
label(34,867,'The harvest represents an order. Actual fruit yield varies.','Italic',21,light)
label(34,894,'The site accelerates the flight. Moving prompts and three-second turns follow each visitor.','Sans',12,gold)
c.showPage()
page(2,'CAMERA STUDY    /    HOMESTEAD')
label(34,111,'Following one parcel','Serif',43)
label(34,143,'The same lens looks straight down the row until the camera is inside the grove.','Sans',14)
indices=[('miami-4',126),('miami-4',139),('grove',14),('grove',40)]
for j,(key,i) in enumerate(indices):
 x=34+j*164
 label(x,175,'FRAME '+str(i+1+(140 if key=='grove' else 0)),'Medium',10,muted)
 still(sample(previous,key,i),186,x,159)
 still(sample(now,key,i),532,x,159)
label(34,491,'PREVIOUS     /     The distant canopy used a separate simplified model.','Medium',12)
label(34,840,'CURRENT     /     Follow the same fronds from the aerial into the grove.','Medium',12)
label(34,873,'The camera keeps north at the top until it moves beneath the crown.','Sans',12,muted)
label(34,894,'The north road and field edges come from the aerial. The planting plan and access lane are illustrative.','Sans',12,muted)
c.showPage()
page(3,'GROUND STUDY    /    HOMESTEAD',True)
label(34,112,'The route out of the grove','Serif',44,light)
label(34,144,'The track continues east between the palm rows and passes through the farm gate.','Sans',14,gold)
def crop(key,i,y,h,x,top,w):
 dst=tmp/f'ground-{key}-{i}.jpg'
 ff('-ss',str(i/30),'-i',now/f'{key}.mp4','-filter_threads','2','-vf',f'crop=1080:{h}:0:{y},format=yuvj420p','-frames:v','1','-q:v','1',dst)
 c.drawImage(str(dst),x,H-top-w*h/1080,w,w*h/1080)
crop('grove',14,818,506,34,172,652)
label(34,503,'01     /     OVERHEAD','Medium',10,gold)
label(34,531,'Look for the two wheel tracks and the strip of grass between them.','Sans',14,light)
crop('walk',90,986,806,34,558,320)
crop('drive',78,1114,806,366,558,320)
label(34,823,'02     /     UNDER THE CANOPY','Medium',10,gold)
label(366,823,'03     /     LOADING AREA','Medium',10,gold)
label(34,852,'Loose soil breaks through the grass.','Sans',14,light)
label(366,852,'The tracks widen beside the truck.','Sans',14,light)
label(34,893,'Surface scans from Poly Haven     /     Grass Ground, Grass Path 2 and Grass Path 3','Sans',11,gold)
c.showPage()
checks=[
 ('grove',68,'The crown','Check the fronds behind the fruit.','Look for daylight between individual blades.'),
 ('walk',45,'The barrow','Watch the cushion and the wheel rim.','The same three fruit travel together.'),
 ('drive',350,'The waterfront','Watch the water and palm shadows.','The street continues during address entry.')]
page(4,'BEFORE AND AFTER    /    DAYLIGHT')
label(34,112,'From the farm to the bay','Serif',43)
label(34,142,'PREVIOUS','Medium',10,muted);label(184,142,'CURRENT','Medium',10,muted)
for j,(key,k,head,a,b) in enumerate(checks):
 y=154+254*j
 still(sample(previous,key,k),y,34,136)
 still(sample(now,key,k),y,184,136)
 label(345,y+64,key.upper()+'    /    FRAME '+str(k+1),'Medium',10,muted)
 label(345,y+108,head,'Serif',32)
 label(345,y+139,a,'Sans',13)
 label(345,y+160,b,'Sans',13)
c.showPage()
page(5,'TEMPERATURE    /    BEFORE PACKING')
label(34,114,'Two ways to travel','Serif',44)
for i,(title,keys,note) in enumerate([
 ('Cold Reserve',[('pack',149),('unfold',120),('cold-service',254),('cold-home',124)],'Pebble ice in the steel chest. As the water rises, moisture forms on the lower glass first.'),
 ('Natural',[('natural-pack',149),('natural-unfold',120),('seal',73),('home',124)],'The same three fruit travel dry. The glass stays clear through placement.')]):
 y=166+382*i
 label(34,y,title,'Medium',16)
 for j,(key,k) in enumerate(keys):still(sample(now,key,k),y+16,34+j*164,159)
 label(34,y+322,note,'Sans',12)
c.showPage()
page(6,'TRUCK    /    CURBSIDE SETUP')
label(34,111,'The case stays on the bed','Serif',43)
label(34,144,'The cooler opens independently. The table clears the rim before it swings toward the pavement.','Sans',13)
for j,(title,frames) in enumerate([('Unfolding the table',[4,31,59,85]),('Taking out the contents',[132,171,235,290])]):
 y=184+358*j
 label(34,y,title,'Medium',15)
 for k,i in enumerate(frames):
  x=34+164*k
  still(sample(now,'unfold',i),y+14,x,159)
  label(x,y+316,'FRAME '+str(1716+i),'Medium',10,muted)
label(34,898,'Both versions share the same rack, table and tool paths. The box stays fastened to the truck.','Sans',13)
c.showPage()
page(7,'DELIVERY    /    ONE DECISION')
label(34,111,'Where shall we deliver?','Serif',43)
label(34,149,'Choose the entrance after unpacking. Change it here as often as needed.','Sans',13)
for i,(k,title) in enumerate(zip(['home','gym','yoga','office'],['Home','Gym','Yoga studio','Office'])):
 x=34+164*i
 label(x,186,title,'Medium',15)
 still(sample(now,'place-home-'+k,89) if i else sample(now,'unfold',338),201,x,159)
 still(sample(now,'cold-'+k,125),556,x,159)
label(34,513,'Each turn leaves the worktop outside. The close shots share a neutral glazed frontage.','Sans',13)
label(34,872,'The selection carries through the seal. No second location question appears.','Sans',13)
c.showPage()
# PTS starts at zero. Explicitly include the last four frames' interval.
if not (tmp/'s089.jpg').exists():
 ff('-i','journey.mp4','-filter_threads','2','-vf','select=not(mod(n\\,30)),scale=288:512,format=yuvj420p','-fps_mode','vfr','-q:v','2',tmp/'s%03d.jpg')
chapters=[
 ('Arrival in the grove','The first aerial is softer than the grove. Check the cloud layer as it clears the final rows.'),
 ('From cushion to ice','The pan still has a regular rolled lip. The new fruit shapes are clearest on the cushion.'),
 ('From farm to curb','The road continues through the address prompt. Watch the rail pass the cooler during the turn.'),
 ('Setting the table','The wider lens shows the full inventory. Watch for the change in grain scale at the macro cut.'),
 ('One taste','The cup lands before the pitcher rises. This remains an implied taste with no hand on screen.'),
 ('One uninterrupted fill','The shot moves with the glass. Condensation is added using the camera track.')]
for j,(title,check) in enumerate(chapters):
 start=j*15;stop=min(88,start+14)
 page(8+j,f'ONE FRAME PER SECOND     /     {stamp(start)} – {stamp(stop)}')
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
