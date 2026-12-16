import * as T from 'three'

export const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z)
export const {sin,cos,PI,sqrt} = Math
export const mix = (a,b,t) => a+(b-a)*t
export function ramp(t,a=0,b=1){
  const x=T.MathUtils.clamp((t-a)/(b-a),0,1)
  return x*x*x*(10+x*(-15+6*x))
}
export function random(seed){
  return ()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
}
export function group(parent,x=0,y=0,z=0){
  const g=new T.Group()
  parent.add(g)
  g.position.set(x,y,z)
  return g
}
export function mesh(parent,geometry,material,x=0,y=0,z=0){
  const o=new T.Mesh(geometry,material)
  parent.add(o)
  o.position.set(x,y,z)
  return o
}
export function material(color,roughness=.7,metalness=0){
  return new T.MeshStandardMaterial({color,roughness,metalness})
}
const cube=new T.BoxGeometry()
const bush=new T.IcosahedronGeometry(1,0)
const drum=new T.CylinderGeometry(1,1,1,12)
const flat=new T.MeshLambertMaterial()
export function instances(parent,geometry,mat,items,cast=false){
  if(!items.length)return
  const result=new T.InstancedMesh(geometry,mat,items.length)
  const dummy=new T.Object3D()
  items.forEach(([color,x,y,z,w,h,d,yaw=0,pitch=0,roll=0],index)=>{
    dummy.position.set(x,y,z)
    dummy.scale.set(w,h,d)
    dummy.rotation.set(pitch,yaw,roll,'YXZ')
    dummy.updateMatrix()
    result.setMatrixAt(index,dummy.matrix)
    result.setColorAt(index,new T.Color(color))
  })
  parent.add(result)
  result.castShadow=cast
  result.receiveShadow=true
  return result
}
export function batch(parent){
  const boxes=[],shrubs=[],poles=[],lights=[]
  return {
    block:(...a)=>boxes.push(a),
    ball:(...a)=>shrubs.push(a),
    cylinder:(...a)=>poles.push(a),
    shine:(...a)=>lights.push(a),
    finish(cast=false){
      instances(parent,cube,flat,boxes,cast)
      instances(parent,bush,flat,shrubs,cast)
      instances(parent,drum,flat,poles,cast)
      instances(parent,cube,new T.MeshBasicMaterial(),lights)
    }
  }
}
const noise=`
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
  return .53*noise(p)+.27*noise(p*2.1)+.14*noise(p*4.3)+.06*noise(p*8.6);
}`
export function daylight(rig){
  const clock={value:0}
  const sky=mesh(rig.scene,new T.SphereGeometry(1,32,18),new T.ShaderMaterial({
    depthWrite:false,side:T.BackSide,uniforms:{clock},
    vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${noise}
    void main(){
      vec3 d=normalize(ray);
      float y=max(0.,d.y);
      vec3 sun=normalize(vec3(-.34,.27,-1.));
      float spot=max(dot(sun,d),0.);
      vec3 air=mix(vec3(1.,.75,.46),vec3(.08,.39,.57),smoothstep(.01,.71,y));
      vec2 q=d.xz/(y+.07)*1.6+vec2(clock*.022,0);
      float f=smoothstep(.46,.78,fbm(q*vec2(.72,1.7)));
      air=mix(air,vec3(1.,.87,.71),f*.78);
      air+=vec3(1.,.57,.15)*(.52*pow(spot,7.)+2.*pow(spot,122.)+6.*pow(spot,3500.));
      gl_FragColor=vec4(air,1.);
      #include <colorspace_fragment>
    }`
  }))
  sky.renderOrder=-20
  return {clock,sky}
}

// Miami-Dade County GIS Groups, MDCImagery_WebMercator. Coordinates in
// local Mercator kilometres, north toward negative Z, origin -80.2195,25.7855.
export function createBay(rig){
  const root=rig.roots.bay.root
  const image=rig.props.aerial
  image.anisotropy=Math.min(4,rig.r.capabilities.getMaxAnisotropy())
  const uniforms={clock:rig.weather.clock,photo:{value:image},county:{value:rig.props.route},...Object.fromEntries(
    ['dadeland','redland','nursery','orchard','field','groves','close'].map(k=>[k,{value:rig.props.terrain[k]}]))}
  // Multiple altitudes of cloud and a low bank on the final approach.
  const clouds=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `
  const ground=mesh(root,new T.PlaneGeometry(150,150),new T.ShaderMaterial({
    uniforms,
    vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:`uniform sampler2D photo,county,dadeland,redland,nursery,orchard,field,groves,close;
      uniform float clock;
      varying vec2 pos;
      ${noise}
      ${clouds}
      // Scene coordinates are Mercator kilometres. Lock every registered
      // crop to the ground, feathering its border and filtering its mip chain.
      vec3 survey(vec3 base,sampler2D tile,vec2 p,float span,float top){
        vec2 q=p/span;
        float w=(1.-smoothstep(.355,.492,max(abs(q.x),abs(q.y))))*
          (1.-smoothstep(top*.63,top,cameraPosition.y));
        return mix(base,texture2D(tile,.5+q).rgb,w);
      }
      void main(){
        vec2 u=vec2(.5)+pos/vec2(25.716,-19.903);
        // County imagery blended over matching EPSG:3857 coordinates.
        vec2 r=.5+(pos-vec2(-14.193235,15.877792))/vec2(56.,-63.);
        vec2 g=(pos-vec2(-28.119971,31.850009))*vec2(1.,-1.);
        float city=1.-smoothstep(.38,.482,max(abs(u.x-.5),abs(u.y-.5)));

        vec3 rgb=mix(texture2D(county,r).rgb,texture2D(photo,u).rgb,city);
        rgb=survey(rgb,dadeland,g-20.4,28.6,31.);
        rgb=survey(rgb,redland,g-8.1,15.7,23.);
        rgb=survey(rgb,nursery,g-3.1,7.9,15.);
        rgb=survey(rgb,orchard,g-1.,3.5,8.);
        rgb=survey(rgb,field,g-.26,1.33,4.1);
        rgb=survey(rgb,groves,g,.48,1.9);
        rgb=survey(rgb,close,g,.16,.84);
        float coast=smoothstep(.018,.09,rgb.g-rgb.r)*smoothstep(.05,.24,rgb.b);
        float marine=smoothstep(1.,4.,pos.x);
        rgb=mix(rgb*vec3(1.12,1.03,.895),rgb*vec3(.43,1.49,1.74),marine*coast);
        rgb+=vec3(0.,.085,.119)*marine*coast;
        float shade=smoothstep(.52,.68,bank(pos+vec2(-.42,.49),clock));
        vec3 light=pow(rgb,vec3(2.17))*1.42;
        light*=1.-.36*shade*smoothstep(.18,.6,cameraPosition.y);
        light+=vec3(.012,.024,.023);
        float fade=smoothstep(.426,.496,max(abs(r.x-.5),abs(r.y-.5)));
        fade=max(fade,smoothstep(.82,.86,u.x)*(1.-smoothstep(.26,.35,u.y)));
        float haze=smoothstep(1.,21.,length(cameraPosition.xz-pos));
        light=mix(light,vec3(.56,.71,.84),.48*haze);
        light=mix(light,vec3(.87,.94,1.),fade);
        // Integrate the low cloud in world coordinates between its base
        // and the lens. Once below the base the view is completely clear.
        float height=cameraPosition.y;
        float veil=0.;vec3 scatter=vec3(0.);
        if(height>.205 && height<2.25){
          float thickness=min(.62,height)-.205;
          vec3 ray=vec3((pos-cameraPosition.xz)/height,-1.);
          float trans=1.;
          vec3 fog=vec3(0.);
          for(int j=0;j<9;j++){
            float h=.205+(float(j)+.5)*thickness/9.;
            vec2 p=(pos-ray.xy*h-vec2(-28.12,31.85))*15.;
            p+=vec2(.14,-.08)*clock;
            float slice=h*21.;
            float d=mix(noise(p+floor(slice)*31.),noise(p+ceil(slice)*31.),smoothstep(0.,1.,fract(slice)));
            float billow=.38*d+.62*fbm(p*.69+vec2(h*3.,-h));
            float density=smoothstep(.395,.74,billow)*smoothstep(.205,.31,h)*(1.-smoothstep(.49,.62,h));
            float extinction=1.-exp(-density*thickness*.32);
            vec3 c=mix(vec3(.38,.49,.54),vec3(1.31,1.19,1.02),smoothstep(.21,.62,h));
            fog+=trans*extinction*c;
            trans*=1.-extinction;
          }
          float amount=1.-smoothstep(1.2,2.25,height);
          veil=amount*(1.-trans);scatter=amount*fog;
          light=light*(1.-veil)+scatter;
        }
        gl_FragColor=vec4(light,1.);
        #include <colorspace_fragment>
      }`
  }))
  ground.rotation.x=-PI/2
  // Reproject the Miami material in local metres, with a hole cut in the
  // survey at the parcel. The orchard is already underneath it at altitude.
  const map=ground.material.clone()
  map.uniforms=uniforms
  map.transparent=true;map.depthTest=false;map.depthWrite=false
  map.vertexShader=map.vertexShader.replace('pos=world.xz;',`pos=(world.xz-cameraPosition.xz)*cameraPosition.y/(cameraPosition.y-world.y)+cameraPosition.xz;
    pos=pos*.001+vec2(-28.119971,31.850009);`)
  map.fragmentShader=map.fragmentShader.replaceAll('cameraPosition','eye').replace('vec3 survey(', 'vec3 eye; vec3 survey(')
    .replace('void main(){',`void main(){
      eye=cameraPosition*.001+vec3(-28.119971,0.,31.850009);`)
    .replace('gl_FragColor=vec4(light,1.);',`
      // Bounds follow the north road, west track, east tree line and
      // south headland. The eastern end of the south line steps north.
      vec2 m=g*vec2(1000.,-1000.);
      float north=-105.-.012*m.x;
      float south=114.-.016*m.x-11.*smoothstep(148.,171.,m.x);
      float inside=min(min(m.x+190.,260.-m.x),min(m.y-north,south-m.y));
      float parcel=smoothstep(0.,9.,inside);
      float reveal=1.-smoothstep(.46,1.02,eye.y);
      // Composite the cloud integral over both surfaces with exactly
      // the same transmission. Only the ground source changes.
      float w=parcel*reveal;
      float atmosphere=.045*smoothstep(.03,.22,eye.y);
      float alpha=1.-w*(1.-veil)*(1.-atmosphere);
      vec3 energy=mix(light,scatter+(1.-veil)*atmosphere*vec3(.31,.355,.388),w);
      gl_FragColor=vec4(energy/max(.0001,alpha),alpha*smoothstep(.038,.076,eye.y));`)
  rig.parcel=mesh(rig.roots.orchard.root,new T.PlaneGeometry(1850,1850),map,0,0,0)
  rig.parcel.rotation.x=-PI/2;rig.parcel.renderOrder=100
  
  for(const [height,scale,seed] of [[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){
    const bank=mesh(root,new T.PlaneGeometry(120,120),new T.ShaderMaterial({
      uniforms:{...uniforms,scale:{value:scale},seed:{value:seed},level:{value:height}},
      transparent:true,depthWrite:false,side:T.DoubleSide,
      vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,
      fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${noise}
        ${clouds}
        void main(){
          vec2 q=pos*scale+seed;
          float t=clock/scale;
          float f=bank(q,t);
          float edge=smoothstep(.16,.67,length((pos-cameraPosition.xz)/max(1.,cameraPosition.y-2.)));
          float vapor=smoothstep(.53,.73,f+.072*edge);
          float overhead=smoothstep(.025,.04+.12*level,cameraPosition.y-level);
          vapor*=overhead*mix(.50,1.,edge);
          float depth=fbm(q*3.6+t*vec2(.25,.103));
          float slope=f-bank(q+vec2(.39,-.29),t);
          float lit=clamp((f-.47)*2.55+.21*depth+1.72*slope,0.,1.);
          vec3 color=mix(vec3(.36,.48,.57),vec3(1.62,1.47,1.24),lit);
          gl_FragColor=vec4(color,vapor*(.48+.39*edge)*(.66+.39*depth));
          #include <colorspace_fragment>
        }`
    }),0,height,0)
    bank.rotation.x=-PI/2
  }
  rig.bay=t=>{
    const time=rig.weather.clock.value
    const cam=rig.cam
    const wide=ramp(cam.aspect,.64,1.67)
    const x=3.95-2.18*wide+.19*sin(time*.235)
    const z=.74-1.25*wide+.13*cos(time*.29)
    const altitude=Math.min(24.1,20.2/cam.aspect/.65)+.21*sin(time*.47)
    const [east,south]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][rig.zone]
    // Mercator north is -Z. A fixed nadir basis avoids lookAt's pole
    // singularity, including during the initial vertical crane.
    const crane=ramp(t,0,1.12), u=ramp(t,.54,4.65)
    const a=V(x,altitude+2.45*crane,z)
    const flight=new T.CubicBezierCurve3(a,V(east,altitude+3,south),
      V(-28.12,7.6,31.85),V(-28.119971,.180,31.850009))
    flight.getPoint(u,cam.position)
    // A shallow log-speed tail keeps the lens travelling across the edit.
    if(t>4.27)cam.position.y-=.046*ramp(t,4.27,4.88)
    cam.rotation.set(-PI/2,0,0)

  }
}
