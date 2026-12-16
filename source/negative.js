// Export the evaluated shot rather than rebuilding animation tracks in a DCC.
// Geometry buffers are transmitted only on first use or deformation.
import * as T from 'three'
const previous=new Map(),printed=new Set()
function printMap(m,meta){
 if(m.map?.image instanceof HTMLCanvasElement){
   const path='print-'+m.id+'.png'
   if(!printed.has(path)){
     printed.add(path)
     meta.prints[path]=m.map.image.toDataURL().split(',')[1]
   }
   return path
 }
 return uvFile(m.map)
}
const uvFile=tex=>tex?.image?.src?.split('/').pop()
export async function negative(r){
 const {scene,cam}=r
 scene.updateMatrixWorld(true);cam.updateMatrixWorld(true)
 const meta={camera:cam.matrixWorld.elements,fov:cam.fov,focus:r.distance,objects:[],shapes:{},prints:{}}
 const payload=[]
 let bytes=0
 const block=a=>{
   if(!a)return
   const data=a instanceof Float32Array||a instanceof Uint32Array?a:new Uint32Array(a)
   payload.push(data);const start=bytes;bytes+=data.byteLength;return [start,data.length]
 }
 scene.traverseVisible(o=>{
   if(!o.isMesh||o===r.weather.sky||o===r.parcel)return
   const m=o.material,g=o.geometry,a=g.attributes
   if(!m||m.visible===false||m.opacity<.03||!a.position||!a.position.count)return
   const tag=o.userData.stock||m.userData?.stock||''
   if(m.isShaderMaterial&&!tag||m.transparent&&m.depthWrite===false&&!tag&&!m.metalness&&!m.transmission)return
   if(m.map?.image instanceof HTMLCanvasElement&&m.transparent&&!tag)return
   const shape=g.id
   const rev=[a.position.version,g.index?.version,a.color?.version,g.drawRange.count].join('/')
   if(previous.get(shape)!==rev){
     previous.set(shape,rev)
     const idx=g.index?.array
     meta.shapes[shape]={type:g.type,pos:block(a.position.array),idx:block(idx),count:Math.min(idx?.length??a.position.count,g.drawRange.count),
       uv:block(a.uv?.array),col:m.vertexColors&&a.color?.itemSize===3?block(a.color.array):undefined,
       smooth:!m.flatShading&&!['PlaneGeometry','BoxGeometry'].includes(g.type)}
   }
   meta.objects.push({id:o.id,shape,tag,matrix:o.matrixWorld.elements,count:o.isInstancedMesh?o.count:1,
     transforms:block(o.instanceMatrix?.array),colors:block(o.instanceColor?.array),mat:m.id,
     base:m.color?.toArray()||[1,1,1],rough:m.roughness,metal:m.metalness,alpha:m.opacity,glass:m.transmission,glow:m.emissive?.toArray(),
     file:printMap(m,meta),bump:uvFile(m.bumpMap),repeat:m.map?.repeat?.toArray()})
 })
 // Render the georeferenced survey and cloud transmission on transparent film.
 if(r.parcel.visible&&cam.position.y>37){
    const rt=new T.WebGLRenderTarget(1080,1920)
    rt.texture.colorSpace=T.SRGBColorSpace
    const overlay=new T.Scene(),mesh=r.parcel.clone()
    overlay.add(mesh)
    r.r.setRenderTarget(rt);r.r.setClearColor(0,0);r.r.render(overlay,cam)
    const a=new Uint8Array(1080*1920*4)
    r.r.readRenderTargetPixels(rt,0,0,1080,1920,a)
    meta.overlay=bytes;payload.push(a)
    r.r.setRenderTarget(null);rt.dispose()
 }
 const data=new TextEncoder().encode(JSON.stringify(meta))
 const b=new Blob([new Uint32Array([data.length]),data,...payload])
 const result=await fetch('/negative',{method:'POST',body:b})
 if(!result.ok)throw Error('negative spool failed')
 return [meta.objects.length,bytes]
}
