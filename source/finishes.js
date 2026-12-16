import * as T from 'three'

// Packed linear texture. RG hold the tangent XY, B is roughness.
export function oak(m,map,detail){
 for(const t of [map,detail]){
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
 }
 map.colorSpace=T.SRGBColorSpace
 m.color.setRGB(1.19,1.20,1.35);m.map=map;m.normalMap=m.roughnessMap=detail
 m.normalScale.set(1.02,1.02)
 m.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader
    .replace('#include <map_fragment>',`#include <map_fragment>
     float y=dot(diffuseColor.rgb,vec3(.22,.70,.08));
     diffuseColor.rgb=mix(vec3(y),diffuseColor.rgb,.55);
     diffuseColor.rgb*=1.06+1.08*(y-.086);
    `)
    .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *=','mapN.z=sqrt(max(.0001,1.-dot(mapN.xy,mapN.xy)));mapN.xy *='))
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*(.62+.76*texture2D(roughnessMap,vRoughnessMapUv).b);')
 }
}
export function plank(mesh,i,sign){
 const {position:p,uv}=mesh.geometry.attributes
 for(let k=0;k<p.count;k++)uv.setXY(k,.5+(p.getX(k)+.102*(i-3.5)+.3*p.getY(k))/.71,.5+(p.getZ(k)+.158*sign+.65*p.getY(k))/.71+.31*Math.sin(4.2*i))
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

// Project the survey grain in metres in the batch's local coordinate system.
// This keeps a reflection moving across the glass but the stone stuck to its wall.
export function streetscape(parent,terrain){
 const stone=terrain.concrete_floor_02,asphalt=terrain.asphalt_02
 for(const t of [stone,asphalt]){
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6
 }
 const m=new T.MeshStandardMaterial({roughness:.72})
 m.userData.stock='terrace'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{mineral:{value:stone},asphalt:{value:asphalt}})
  const vary='varying vec3 civicP;varying vec3 civicN;\n'
  s.vertexShader=vary+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   civicP=(instanceMatrix*vec4(position,1.)).xyz;
   civicN=normalize(mat3(instanceMatrix)*normal);`)
  s.fragmentShader=vary+'uniform sampler2D mineral,asphalt;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec3 nrm=abs(civicN);
    vec2 q=nrm.y>.6?civicP.xz:nrm.z>.6?civicP.xy:civicP.zy;
    vec3 tint=diffuseColor.rgb;
    float road=1.-smoothstep(.045,.091,tint.g);
    road*=step(.93,nrm.y)*step(civicP.y,.015);
    float glazing=smoothstep(.01,.06,tint.g-tint.r)*step(.78,1.-nrm.y)*step(tint.r,tint.b);
    float rock=texture2D(mineral,q*.49).g;
    float grain=texture2D(mineral,q*1.25+vec2(.18,.27)).r;
    float grit=texture2D(asphalt,q*.235).r;
    float target=mix(.47+.92*rock+.39*grain,.18+2.43*grit,road);
    diffuseColor.rgb*=mix(vec3(target),vec3(.56,.74,.8)*(.77+.36*rock),glazing);
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=mix(.5+.29*grain,.115+.049*rock,glazing);`)
     .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
     metalnessFactor=glazing*.56;`)
 }
 parent.traverse(o=>{if(o.isInstancedMesh&&o.geometry.type==='BoxGeometry'&&o.material.isMeshLambertMaterial)o.material=m})
}

export function enamel(hex,clearcoat,roughness){
 const m=new T.MeshPhysicalMaterial({color:hex,roughness,metalness:.19,clearcoat,clearcoatRoughness:.125,envMapIntensity:1.18})
 surface(m,`
 float speck=pores(mm*1.63);
 float skin=pores(mm*.075);
 float roadFilm=(1.-smoothstep(280.,800.,mm.y+65.*skin))*(.06+.11*speck);
 diffuseColor.rgb*=(1.+.032*(skin-.5)+.018*(speck-.5))*(1.-roadFilm);
 `, 'roughnessFactor+=.08*(speck-.5)+roadFilm;', '')
 return m
}
export function satin(m){
 surface(m,`
  vec2 grainCoord=vec2(mm.x+.17*mm.z,mm.y+.81*mm.z);
  float pix=max(.001,fwidth(grainCoord.y));
  float brush=pores(vec3(grainCoord*vec2(.016,1.1),.5))-.5;
  float change=pores(mm*.033)-.5;
  brush*=1.-smoothstep(.4,2.4,pix);
  diffuseColor.rgb*=.99+.112*brush+.055*change;`,
  'roughnessFactor=clamp(roughnessFactor+.157*brush+.086*change,.16,.66);','')
}
