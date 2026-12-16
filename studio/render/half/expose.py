"""Render only this shard of the continuous 30 Hz camera move."""
import bpy as b,sys,os,json,time
from pathlib import Path
job=json.loads(Path('studio/render/half/run.json').read_text())
s=b.context.scene;part=int(sys.argv[-1])
s.render.resolution_x=job['width'];s.render.resolution_y=job['height'];s.cycles.samples=job['spp']
s.render.use_border=True;s.render.use_crop_to_border=False;s.render.border_min_x=.16;s.render.border_max_x=.84;s.render.border_min_y=.655;s.render.border_max_y=1.;s.render.use_persistent_data=True;s.cycles.use_denoising=True
s.cycles.denoiser='OPENIMAGEDENOISE';s.cycles.denoising_input_passes='RGB_ALBEDO_NORMAL'
s.cycles.denoising_prefilter='ACCURATE'
s.render.image_settings.file_format='PNG';s.render.image_settings.color_depth='8';s.render.image_settings.compression=10
Path('frames').mkdir(exist_ok=True)
for i in range(21+part*job['size'],21+min((part+1)*job['size'],job['count'])):
 s.frame_set(i)
 lid=s.objects['Wide mouth | helical band'];jar=s.objects['Ball | 64 US fl oz']
 if i>=40:assert abs((lid.rotation_euler.z-jar.rotation_euler.z)/(3*3.14159265359)*.012+.21018-lid.location.z)<.000001
 s.render.filepath=os.path.abspath('frames/%03d.png'%i)
 start=time.time();b.ops.render.render(write_still=True)
 print('Took',i,round(time.time()-start,2),flush=True)
