from playwright.sync_api import sync_playwright
import sys,os,base64,time,pathlib,shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),headless=True,args=['--no-sandbox','--no-proxy-server','--disable-dev-shm-usage','--disable-gpu-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disk-cache-size=1500000'])
 p=b.new_page(viewport={'width':540,'height':960})
 p.on('console',lambda m:print(m.type,m.text[:650],flush=True) if m.type=='error' else None)
 p.on('pageerror',lambda m:print('FAIL',m,flush=True))
 p.goto('http://127.0.0.1:3070/capture.html'+('?'+sys.argv[1].split(':')[0] if sys.argv[1].startswith('place-') else ''))
 print(p.evaluate('window.ready'),flush=True)
 for spec in sys.argv[1:]:
  name,a,e=spec.split(':');start=time.time()
  for i in range(int(a),int(e)):
   path=pathlib.Path(f'frames/{name}-{i:04}.jpg')
   path.parent.mkdir(exist_ok=True)
   data=p.evaluate('([id,i])=>window.frame(id,i)',[name,i])
   path.write_bytes(base64.b64decode(data))
   if (i-int(a))%30==0:print(name,i,round(time.time()-start,3),flush=True)
 b.close()
