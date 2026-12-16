import * as T from 'three'

// The depth buffer comes from the current camera. Distant surfaces scatter
// light over a wider disk, preserving the silhouette of the subject.
export function makeLens(renderer){
  const highPrecision=renderer.extensions.has('EXT_color_buffer_float')
  if(!highPrecision)return null
  const target=new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)
  })
  const size=new T.Vector2()
  const uniforms={
    film:{value:target.texture},depthMap:{value:target.depthTexture},
    planes:{value:new T.Vector2()},focus:{value:1},aperture:{value:0},
    size:{value:size},time:{value:0}
  }
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    varying vec2 coord;
    uniform sampler2D film,depthMap;
    uniform vec2 planes,size;
    uniform float focus,aperture,time;
    float depthAt(vec2 p){
      return planes.x*planes.y/mix(planes.y,planes.x,texture2D(depthMap,p).x);
    }
    // Symmetric pairs cancel a planar slope. Restrict occlusion to nearby
    // geometry so a passing palm can never darken the distant horizon.
    float contact(float z){
      float r=clamp(.038/z,.0018,.032);
      vec2 d=vec2(.921,.389);
      float sum=0.;
      for(int j=0;j<7;j++){
        float scale=.13+.134*float(j);
        vec2 off=d*vec2(size.y/size.x,1.)*(r*scale);
        vec2 v=z-vec2(depthAt(coord-off),depthAt(coord+off));
        float h=max(.0025,z*r*scale);
        vec2 angle=clamp((v-.001)/h,-.72,.72)*(1.-smoothstep(vec2(.044),vec2(.114),abs(v)));
        sum+=max(0.,angle.x+angle.y);
        d=mat2(.362,.932,-.932,.362)*d;
      }
      return min(.54,.135*sum);
    }
    void main(){
      float z=depthAt(coord);
      float blur=clamp(abs(1.-focus/z)*aperture,0.,.021);
      vec3 col=texture2D(film,coord).rgb;
      if(blur*size.y>.55){
        float weight=1.;
        vec2 turn=vec2(1.,0.);
        for(int j=0;j<18;j++){
          turn=mat2(-.73737,.67549,-.67549,-.73737)*turn;
          vec2 uv=coord+turn*blur*sqrt((float(j)+.5)/18.)*vec2(size.y/size.x,1.);
          float sampleDepth=depthAt(uv);
          float w=smoothstep(.86*z,z,sampleDepth)+.02;
          vec3 sampleColor=texture2D(film,uv).rgb;
          w*=1.+min(1.6,dot(sampleColor,vec3(.19,.62,.19))*.45);
          col+=sampleColor*w;
          weight+=w;
        }
        col/=weight;
      }
      if(aperture>.0006&&z<8.)col*=1.-contact(z)*(1.-smoothstep(4.,8.,z));
      vec2 p=coord-.5;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*15.),vec2(.06711,.005837))))-.5;
      col*=vec3(1.081,1.018,.969)*(1.057-.69*dot(p,p));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float l=dot(gl_FragColor.rgb,vec3(.21,.715,.075));
      gl_FragColor.rgb=mix(vec3(l),gl_FragColor.rgb,.93)+vec3(.021,.016,.017)*(1.-smoothstep(.015,.41,l))+grain*.018;
    }`
  }))
  quad.frustumCulled=false
  const camera=new T.Camera()
  return function expose(rig){
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x,size.y)
    uniforms.planes.value.set(rig.cam.near,rig.cam.far)
    uniforms.focus.value=rig.distance
    uniforms.aperture.value=rig.aperture
    uniforms.time.value=rig.weather.clock.value
    renderer.setRenderTarget(target)
    renderer.render(rig.scene,rig.cam)
    renderer.setRenderTarget(null)
    renderer.render(quad,camera)
  }
}
