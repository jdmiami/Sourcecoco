import * as T from 'three'

// Packed linear texture. RG hold the tangent XY, B is roughness.
export function oak(m,map,detail){
 for(const t of [map,detail]){
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
 }
 map.colorSpace=T.SRGBColorSpace
 m.map=map;m.normalMap=m.roughnessMap=detail
 m.normalScale.set(.64,.64)
 m.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader
    .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *=','mapN.z=sqrt(max(.0001,1.-dot(mapN.xy,mapN.xy)));mapN.xy *='))
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*(.68+.84*texture2D(roughnessMap,vRoughnessMapUv).b);')
 }
}
export function plank(mesh,i,sign){
 const {position:p,uv}=mesh.geometry.attributes
 for(let k=0;k<p.count;k++)uv.setXY(k,.5+(p.getX(k)+.102*(i-3.5)+.3*p.getY(k))/.89,.5+(p.getZ(k)+.158*sign+.5*p.getY(k))/.89)
}
function surface(mat,albedo,rough,light){
 mat.customProgramCacheKey=()=>albedo
 mat.onBeforeCompile=s=>{
  const attrs='varying vec3 surfaceP;\n'
  s.vertexShader=attrs+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceP=position;')
  s.fragmentShader=attrs+`
 float lattice(vec3 a){
    a=fract(a*vec3(.1031,.103,.0973));a+=dot(a,a.yxz+33.33);
    return fract((a.x+a.y)*a.z);
 }
 float pores(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec2 v=vec2(0.);
   for(int k=0;k<2;k++){
    vec3 r=i+vec3(0.,0.,float(k));
    v[k]=mix(mix(lattice(r),lattice(r+vec3(1,0,0)),f.x),mix(lattice(r+vec3(0,1,0)),lattice(r+vec3(1,1,0)),f.x),f.y);
   }
   return mix(v.x,v.y,f.z);
 }
 `+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nvec3 mm=surfaceP*1000.;\n'+albedo)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough)
  .replace('#include <opaque_fragment>',light+'\n#include <opaque_fragment>')
 }
}
export function brushed(m){
 surface(m,`
  float band=mm.y+.031*sin(mm.x*.86)+.02*cos(mm.z*.53);
  float aa=1.-smoothstep(.15,.85,fwidth(band));
  float lines=aa*(pores(vec3(band*4.2,mm.xz*.024))-.5)+.39*(pores(vec3(band*.94,mm.xz*.012))-.5);
  diffuseColor.rgb*=.96+.24*lines;`, 'roughnessFactor=.208+.128*lines;',`
   float softbox=exp(-pow(abs(normal.x-.32)*8.,2.))+.7*exp(-pow(abs(normal.x+.71)*13.,2.));
   outgoingLight+=vec3(.81,.89,.93)*softbox*(.21+lines*.05);
  `)
}
