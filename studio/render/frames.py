"""Run in Blender with the packed scene Ritual.blend open, followed by -- camera start end."""
import bpy,sys
cam,start,end=map(int,sys.argv[-3:])
s=bpy.context.scene
s.timeline_markers.clear()
s.camera=next(o for o in s.objects if o.name.startswith('Cam_%02d_'%cam))
s.frame_start=start;s.frame_end=end
s.render.resolution_x,s.render.resolution_y=(1920,1080) if cam==8 else (1080,1920)
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_depth='16'
s.render.image_settings.color_mode='RGB'
s.render.image_settings.compression=12
s.render.filepath='//frames/####'
s.cycles.samples=8
s.cycles.use_adaptive_sampling=False
s.cycles.use_denoising=True
s.cycles.denoiser='OPENIMAGEDENOISE'
bpy.ops.render.render(animation=True)
