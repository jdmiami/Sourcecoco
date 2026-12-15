import sys,subprocess,os,time,base64,shutil,threading,http.server,pathlib
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
http=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=http.serve_forever,daemon=True).start()
out=pathlib.Path(os.getenv('GPUAI_OUTPUTS_DIR','clips'))
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 def start(api):
  args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-gpu']+api
  b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=args)
  p=b.new_page(viewport={'width':390,'height':844})
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda m: errors.append(m.text[:1300]) if m.type=='error' else None)
  p.goto('http://127.0.0.1:%s/cinema.html'%http.server_port)
  gpu=p.evaluate('window.ready')
  print(gpu,flush=True)
  return b,p,errors
 b,p,errors=start(['--use-gl=angle','--use-angle=vulkan','--enable-features=Vulkan','--disable-vulkan-surface'] if os.getenv('VK') else [])
 spec=p.evaluate('window.spec')
 for id in sys.argv[1:]:
  name,*limits=id.split(':')
  a,z=map(int,limits) if limits else (0,spec[name]['frames'])
  target=out/(name+('-'+str(a).zfill(4) if limits else '')+'.mp4')
  proc=subprocess.Popen(['ffmpeg','-v','error','-y','-r','30','-f','image2pipe','-vcodec','mjpeg','-i','-','-an','-c:v','libx264','-threads','3','-preset','veryfast','-crf','15','-maxrate','11M','-bufsize','16M','-g','30','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],stdin=subprocess.PIPE)
  t=time.time()
  for i in range(a,z):
   data=base64.b64decode(p.evaluate('([name,i])=>frame(name,i)',[name,i]))
   if errors:raise RuntimeError(errors[:3])
   if len(data)<8000:raise RuntimeError('blank frame')
   proc.stdin.write(data)
   if (i-a)%30==0:print(id,i,len(data),round(time.time()-t,2),flush=True)
  proc.stdin.close()
  assert proc.wait()==0
  assert int(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',str(target)]).split(b',')[0])==z-a
  print('finished',id,round(time.time()-t,1),flush=True)
 b.close()
