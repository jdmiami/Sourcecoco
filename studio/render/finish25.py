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
# Crop only the pixels affected by the wet glass and closure. Bounds
# include overlap for defocus and denoising at the join.
if start < 597:
    if start==1: rect=(384,616,704,988)
    elif start<451: rect=(120,160,720,1176)
    else: rect=(128,212,592,1088)
    x,y,X,Y=rect
    s.render.use_border=True
    s.render.use_crop_to_border=True
    s.render.border_min_x=x/720
    s.render.border_max_x=X/720
    s.render.border_min_y=(1280-Y)/1280
    s.render.border_max_y=(1280-y)/1280
s.frame_set(start)
bpy.ops.render.render(animation=True)
