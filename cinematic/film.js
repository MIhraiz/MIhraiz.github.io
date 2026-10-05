import {WebGLRenderer,Scene,OrthographicCamera,PlaneGeometry,Mesh,ShaderMaterial,TextureLoader,SRGBColorSpace,Vector2,Vector3} from 'three';

const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};

// One camera, an image-projected facade, a hinged door, and a recessed interior.
// No shot switching, timed opacity cuts, or full-frame black transition.
export function journeyPose(progress,aspect){
 const portrait=1-smooth(.65,1.2,aspect);
 const approach=smooth(.035,.35,progress),enter=smooth(.67,.95,progress);
 const x0=.249*portrait,xDoor=(.650-.5)*(1672/941);
 const distance=progress<.35?.985+(.285-.985)*approach:
  progress<.67?.285-.04*smooth(.35,.67,progress):.245+(-.025-.245)*enter;
 const insidePan=smooth(.905,1,progress)*(.035+.11*portrait);
 return {
  x:x0+(xDoor-x0)*approach+insidePan,
  y:0,
  z:distance,
  doorAngle:1.48*smooth(.29,.65,progress),
  detail:smooth(.16,.34,progress),
 };
}

const vertexShader=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`;
const fragmentShader=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uExterior,uThreshold,uInterior;
uniform float uProgress,uTime,uAspect,uImageAspect,uMotion,uDoorAngle,uDetail;
uniform vec3 uCamera;
uniform vec2 uPointer,uResolution;
const vec2 DETAIL_SCALE=vec2(.280,.303);
const vec2 EXTERIOR_ANCHOR=vec2(.650,.4617);
const vec2 THRESHOLD_ANCHOR=vec2(.512,.5195);
const vec2 DOOR_MIN=vec2(.415,.252);
const vec2 DOOR_SIZE=vec2(.194,.535);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float archMask(vec2 q){
 float edges=min(min(q.x,1.-q.x),q.y);
 float cap=q.y<.69?1.:1.-length(vec2((q.x-.5)*2.,(q.y-.69)/.31));
 return smoothstep(-.001,.006,min(edges,cap));
}
vec3 interiorColour(vec3 origin,vec3 ray){
 float t=(-.32-origin.z)/ray.z;
 vec3 hit=origin+ray*t;
 float centreX=(EXTERIOR_ANCHOR.x-.5)*uImageAspect;
 vec2 uv=vec2((hit.x-centreX)/(.48*uImageAspect)+.5,(hit.y+.03)/.48+.5);
 return texture2D(uInterior,clamp(uv,vec2(.002),vec2(.998))).rgb;
}
void main(){
 vec3 origin=uCamera;
 origin.xy+=uPointer*.0025*uMotion;
 origin.xy+=vec2(sin(uTime*.11),cos(uTime*.13))*.0002*uMotion;
 // A physical dolly keeps the arch, its mask and the moving leaf registered.
 vec3 ray=vec3((vUv.x-.5)*uAspect,vUv.y-.5,-1.);
 vec3 inside=interiorColour(origin,ray);
 vec3 colour=inside;
 float facadeT=-origin.z/ray.z;
 float opening=1.;
 if(facadeT>0.){
  vec3 surface=origin+ray*facadeT;
  vec2 wideUV=vec2(surface.x/uImageAspect+.5,surface.y+.5);
  vec2 detailUV=(wideUV-EXTERIOR_ANCHOR)/DETAIL_SCALE+THRESHOLD_ANCHOR;
  vec3 wide=texture2D(uExterior,clamp(wideUV,vec2(.001),vec2(.999))).rgb;
  vec3 detail=texture2D(uThreshold,clamp(detailUV,vec2(.001),vec2(.999))).rgb;
  vec2 edge=min(detailUV,1.-detailUV);
  float feather=smoothstep(.005,.15,min(edge.x,edge.y));
  colour=mix(wide,detail,uDetail*feather);
  opening=archMask((detailUV-DOOR_MIN)/DOOR_SIZE);
  colour=mix(colour,inside,opening);
 }
 // Ray-plane intersection with a door rotating inward about its LEFT hinge.
 // The texture moves with the leaf; the arch, plants and lantern stay fixed.
 vec2 hingeUV=EXTERIOR_ANCHOR+(DOOR_MIN-THRESHOLD_ANCHOR)*DETAIL_SCALE;
 vec3 hinge=vec3((hingeUV.x-.5)*uImageAspect,hingeUV.y-.5,-.00015);
 float width=DOOR_SIZE.x*DETAIL_SCALE.x*uImageAspect;
 float height=DOOR_SIZE.y*DETAIL_SCALE.y;
 vec3 across=vec3(cos(uDoorAngle),0.,-sin(uDoorAngle));
 vec3 normal=vec3(sin(uDoorAngle),0.,cos(uDoorAngle));
 float denominator=dot(normal,ray);
 if(abs(denominator)>.00001){
  float doorT=dot(normal,hinge-origin)/denominator;
  if(doorT>0.&&doorT<origin.z+.32){
   vec3 relative=origin+ray*doorT-hinge;
   vec2 local=vec2(dot(relative,across)/width,relative.y/height);
   float leaf=archMask(local)*opening;
   vec2 textureUV=vec2(.417,.259)+local*vec2(.189,.521);
   vec3 wood=texture2D(uThreshold,clamp(textureUV,vec2(.001),vec2(.999))).rgb;
   wood*=1.-.18*sin(uDoorAngle);
   float edgeDark=smoothstep(0.,.027,local.x)*smoothstep(0.,.027,1.-local.x);
   wood*=mix(.70,1.,edgeDark);
   colour=mix(colour,wood,leaf);
  }
 }
 // Ambient particles remain subtle and stop with the motion preference.
 if(uMotion>.5){for(int i=0;i<16;i++){
  float seed=float(i)+1.,speed=.007+hash(vec2(seed,5.))*.006;
  vec2 point=vec2(fract(hash(vec2(seed,1.))+sin(uTime*.13+seed)*.012),fract(hash(vec2(seed,2.))+uTime*speed));
  vec2 delta=(vUv-point)*uResolution;
  float radius=1.+hash(vec2(seed,3.))*1.6;
  float dust=exp(-dot(delta,delta)/(radius*radius*2.));
  colour+=vec3(1.,.79,.43)*dust*.025*(.5+.5*sin(uTime*.5+seed));
 }}
 colour*=1.-.10*pow(length((vUv-.5)*vec2(1.,.8)),1.5);
 float grain=(hash(gl_FragCoord.xy+floor(uTime*12.))-.5)*.003;
 gl_FragColor=vec4(max(vec3(0.),colour+grain),1.);
 #include <colorspace_fragment>
}`;

export async function createFilm(canvas,urls){
 const renderer=new WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});
 renderer.outputColorSpace=SRGBColorSpace;
 const loader=new TextureLoader();let textures;
 try{textures=await Promise.all(urls.map(url=>loader.loadAsync(url)));}catch(error){renderer.dispose();throw error;}
 textures.forEach(texture=>{texture.colorSpace=SRGBColorSpace;});
 const uniforms={uExterior:{value:textures[0]},uThreshold:{value:textures[1]},uInterior:{value:textures[2]},uProgress:{value:0},uTime:{value:0},uAspect:{value:1},uImageAspect:{value:1672/941},uMotion:{value:1},uDoorAngle:{value:0},uDetail:{value:0},uCamera:{value:new Vector3()},uPointer:{value:new Vector2()},uResolution:{value:new Vector2(1,1)}};
 const material=new ShaderMaterial({uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false});
 const scene=new Scene();scene.add(new Mesh(new PlaneGeometry(2,2),material));
 const camera=new OrthographicCamera(-1,1,1,-1,0,1);
 function resize(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(2600000/(w*h))));renderer.setSize(w,h,false);uniforms.uAspect.value=w/h;uniforms.uResolution.value.set(w,h);}
 resize();addEventListener('resize',resize);
 return {
  render(progress,time,pointer,motion){
   const pose=journeyPose(progress,uniforms.uAspect.value);
   uniforms.uProgress.value=progress;uniforms.uTime.value=time;uniforms.uPointer.value.copy(pointer);uniforms.uMotion.value=motion?1:0;
   uniforms.uCamera.value.set(pose.x,pose.y,pose.z);uniforms.uDoorAngle.value=pose.doorAngle;uniforms.uDetail.value=pose.detail;
   renderer.render(scene,camera);
   canvas.dataset.doorAngle=pose.doorAngle.toFixed(5);canvas.dataset.cameraDepth=pose.z.toFixed(5);
   return false;
  },
  dispose(){removeEventListener('resize',resize);textures.forEach(t=>t.dispose());material.dispose();scene.children[0].geometry.dispose();renderer.dispose();},
 };
}
