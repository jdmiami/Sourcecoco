# Bridge the browser's evaluated meshes into a sequential Cycles job.
import sys,os,pathlib,threading,http.server,shutil,time
from playwright.sync_api import sync_playwright
class Plate(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_POST(self):
  assert self.path=='/negative'
  dest.write_bytes(self.rfile.read(int(self.headers['Content-Length'])))
  self.send_response(200);self.end_headers()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Plate)
threading.Thread(target=srv.serve_forever,daemon=True).start()
spool=pathlib.Path(os.getenv('ROLL','roll'))
spool.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),headless=True,args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage','--disable-gpu-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disk-cache-size=1500000'])
 p=b.new_page(viewport={'width':540,'height':960})
 p.on('pageerror',lambda m:print('FAIL',m,flush=True))
 p.add_init_script('window.trace=true')
 for spec in sys.argv[1:]:
  name,a,e=spec.split(':')
  if name in ('drive','arrival','cruise'):p.add_init_script('window.street=true')
  p.goto('http://127.0.0.1:%d/capture.html'%srv.server_port+('?'+name if name.startswith('place-') or name=='idle-office' else ''))
  print(p.evaluate('window.ready'),flush=True)
  for i in range(int(a),int(e)):
   dest=spool/f'{name}-{i:04}.bin'
   print(dest,p.evaluate('([id,i])=>window.frame(id,i)',[name,i]),flush=True)
 b.close()
