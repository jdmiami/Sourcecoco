"""Resolve a Source Coco studio code to its original WAV files."""
import sys,hashlib,json,re,urllib.request,io,wave
from pathlib import Path
base='https://source-coco-voice-room.vercel.app/api/transfer?'
code=sys.argv[1].strip().removeprefix('SC-')
if not re.fullmatch('[0-9a-f]{24}',code): raise ValueError('Expected a studio transfer code.')
def get(k,v):
 with urllib.request.urlopen(base+k+'='+v,timeout=35) as f:return f.read(3000000)
takes=json.loads(get('code',code))['takes']
dest=Path(sys.argv[2]) if len(sys.argv)>2 else Path('recordings')
dest.mkdir(parents=True,exist_ok=True)
for item in takes:
 name=item['name']
 if not re.fullmatch('(en|es)-[a-z]{2,12}-[0-9]{1,4}',name) or not re.fullmatch('[0-9a-f]{24}',item['id']):raise ValueError('Invalid take')
 b=get('clip',item['id'])
 if hashlib.sha256(b).hexdigest()!=item['sha']:raise ValueError('Missing audio')
 with wave.open(io.BytesIO(b),'rb') as w:
  if w.getnchannels()!=1 or w.getsampwidth()!=2:raise ValueError('Expected PCM')
 file=dest/(name+'.wav')
 if file.exists() and file.read_bytes()!=b:raise FileExistsError(file)
 file.write_bytes(b)
 print(file)
