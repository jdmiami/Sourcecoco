import bpy,sys
s=bpy.context.scene
start,end=map(int,sys.argv[-2:])
s.frame_start=start;s.frame_end=end
s.render.resolution_x=720;s.render.resolution_y=1280
s.cycles.samples=8
s.cycles.use_denoising=True
s.cycles.denoiser='OPENIMAGEDENOISE'
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGB'
s.render.image_settings.color_depth='8'
s.render.image_settings.compression=12
s.render.filepath='//frames/####'
s.frame_set(start)
bpy.ops.render.render(animation=True)
