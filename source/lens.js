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
      vec2 p=coord-.5;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*15.),vec2(.06711,.005837))))-.5;
      col*=vec3(1.023,1.,.986)*(1.03-.63*dot(p,p));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=grain*.025;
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
