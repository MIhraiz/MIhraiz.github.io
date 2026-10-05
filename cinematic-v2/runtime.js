import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {batchStatic} from './static.js';
import {createWalker} from './walker.js';
import {sampleJourney} from './path.js';
import {chapters,route} from './journey.js';

export function startRuntime({scene,renderer,camera,door,lights,flames,firelight,flies,ambientActions,animated,models,manager,assetFailures,container,onChapter,onDetail}){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches,progress=0,target=0,clock=0,last=performance.now(),maxScroll=1,navigation=null,rejoin=null,ready=false,quality=innerWidth>=900,stopped=false;
 const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
 const ao=new GTAOPass(scene,camera,innerWidth,innerHeight);ao.blendIntensity=.72;ao.updateGtaoMaterial({radius:.45,distanceExponent:1.2,thickness:1.2});composer.addPass(ao);composer.addPass(new OutputPass());
 const practicals=lights.map(l=>({source:l,position:new THREE.Vector3(),distance:0}));lights.forEach(l=>l.visible=false);
 const slots=Array.from({length:3},(_,i)=>{const l=i===0?new THREE.SpotLight('#fff',0,8,Math.PI*.44,.6,2):new THREE.PointLight('#fff',0,8,2);l.castShadow=i===0;if(l.shadow){l.shadow.mapSize.set(768,768);l.shadow.bias=-.0002;l.shadow.normalBias=.035;}scene.add(l);if(l.isSpotLight)scene.add(l.target);return l;});
 scene.updateMatrixWorld(true);
 const solids=[];scene.traverse(m=>{if(!m.userData.solid)return;for(let a=m;a;a=a.parent)if(a===door)return;m.geometry.computeBoundingBox();solids.push({name:m.name||m.parent.name||'furnishing',bounds:m.geometry.boundingBox.clone(),inverse:m.matrixWorld.clone().invert()});});
 const walker=createWalker(camera,renderer.domElement,scene,door);
 batchStatic(scene,new Set([door,...animated.map(a=>a.obj),...flames]));
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let pointerDown=null,lastPick=0,lastDoor=0,lastLight='';
 function readScroll(){target=THREE.MathUtils.clamp(scrollY/maxScroll,0,1);}
 function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h);composer.setSize(w,h);camera.aspect=w/h;camera.fov=w<700?82:60;camera.updateProjectionMatrix();maxScroll=Math.max(1,document.documentElement.scrollHeight-h);readScroll();}
 addEventListener('resize',resize);addEventListener('scroll',readScroll,{passive:true});resize();
 const cancel=()=>{navigation=null;};addEventListener('wheel',cancel,{passive:true});addEventListener('touchstart',cancel,{passive:true});
 function ambientButton(){document.querySelector('#motion').setAttribute('aria-pressed',String(!paused));document.querySelector('#motion').textContent=paused?'Motion off':'Motion on';}
 ambientButton();reduce.addEventListener('change',e=>{paused=e.matches;ambientButton();});
 function picked(e){pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);ray.setFromCamera(pointer,camera);const first=ray.intersectObjects(scene.children,true).find(hit=>hit.object.isMesh);return first?.object.userData.detail||null;}
 renderer.domElement.addEventListener('pointerdown',e=>{pointerDown={x:e.clientX,y:e.clientY};});
 renderer.domElement.addEventListener('pointerup',e=>{if(pointerDown&&Math.hypot(pointerDown.x-e.clientX,pointerDown.y-e.clientY)<6&&!walker.dragged){const detail=picked(e);if(detail)onDetail(detail);}pointerDown=null;});
 renderer.domElement.addEventListener('pointermove',e=>{if(performance.now()-lastPick<100||pointerDown)return;lastPick=performance.now();renderer.domElement.style.cursor=picked(e)?'pointer':'grab';});
 const position=new THREE.Vector3(),look=new THREE.Vector3();
 function nearChapter(){
  if(!walker.enabled)return chapters.reduce((a,b)=>Math.abs(a.progress-progress)<Math.abs(b.progress-progress)?a:b);
  const {x,y,z}=camera.position;let id;
  if(Math.abs(x)>6.15||Math.abs(z)>6.15)id='outside';else if(y<3.8)id=z>0?(x<1.2?'entry':'mobile'):(x>0?'freelance':'stairs');else id=z<0?(x>0?'backend':'stairs'):(x>0?'games':'contact');
  return chapters.find(c=>c.id===id);
 }
 function frame(now){
  if(stopped)return;requestAnimationFrame(frame);const elapsed=now-last,dt=Math.min(elapsed/1000,.045);last=now;if(document.hidden||!ready)return;
  const modal=document.querySelector('#details').open;
  if(modal){if(navigation)navigation.start+=elapsed;if(rejoin)rejoin.start+=elapsed;}
  if(!modal){
   if(walker.enabled)walker.update(dt);
   else if(rejoin){
    const t=Math.min(1,(now-rejoin.start)/rejoin.duration),s=t*t*(3-2*t);camera.position.lerpVectors(rejoin.from,rejoin.to,s);camera.quaternion.slerpQuaternions(rejoin.rotation,rejoin.endRotation,s);
    if(t===1){progress=target=rejoin.p;scrollTo({top:progress*maxScroll,behavior:'instant'});const destination=rejoin.after;rejoin=null;if(destination!==undefined)api.navigate(destination);}
   }else{
    if(navigation){const t=Math.min(1,(now-navigation.start)/navigation.duration),s=t*t*(3-2*t);target=THREE.MathUtils.lerp(navigation.from,navigation.to,s);scrollTo({top:target*maxScroll,behavior:'instant'});if(t===1)navigation=null;}
    progress=reduce.matches?target:THREE.MathUtils.damp(progress,target,12,dt);if(Math.abs(progress-target)<.000012)progress=target;
    const pose=sampleJourney(progress,innerWidth<700);camera.position.copy(pose.position);look.copy(pose.look);if(innerWidth<700)look.y-=.16;camera.lookAt(look);walker.look();
   }
  }
  const opening=walker.enabled||rejoin?1:THREE.MathUtils.smoothstep(progress,.042,.093);door.rotation.y=THREE.MathUtils.damp(door.rotation.y,-opening*Math.PI*.53,9,dt);
  if(Math.abs(lastDoor-door.rotation.y)>.04){renderer.shadowMap.needsUpdate=true;lastDoor=door.rotation.y;}
  const inside=Math.abs(camera.position.x)<6.2&&camera.position.z<6.4&&camera.position.z>-6.2;
  scene.fog.density=THREE.MathUtils.damp(scene.fog.density,inside?.003:.011,3,dt);
  for(const p of practicals){p.source.getWorldPosition(p.position);p.distance=p.position.distanceTo(camera.position);}
  practicals.sort((a,b)=>a.distance-b.distance);const signature=practicals.slice(0,3).map(p=>p.source.uuid).join();
  if(signature!==lastLight){renderer.shadowMap.needsUpdate=true;lastLight=signature;}
  slots.forEach((l,i)=>{const p=practicals[i];l.position.copy(p.position);if(l.isSpotLight)l.target.position.copy(p.position).add(new THREE.Vector3(0,-4,0));l.color.copy(p.source.color);l.intensity=THREE.MathUtils.damp(l.intensity,p.distance<10?p.source.intensity:0,5,dt);l.distance=p.source.distance;});
  if(!paused&&!modal){clock+=dt;ambientActions.forEach(fn=>fn(clock));flames.forEach((f,i)=>f.scale.y=1+Math.sin(clock*6+i)*.1);firelight.intensity=28+Math.sin(clock*7)*2;flies.position.y=Math.sin(clock*.3)*.1;}
  const chapter=nearChapter(),travelling=!walker.enabled&&Math.abs(chapter.progress-progress)>.04;
  onChapter(chapter,progress,travelling);document.querySelector('#mode-label').textContent=walker.enabled?'EXPLORING':'SCROLL TO WALK';
  const dot=document.querySelector('#map-dot');dot.setAttribute('cx',String(43+(camera.position.x/6)*30));dot.setAttribute('cy',String(41+(camera.position.z/6)*30));document.querySelector('#map-floor').textContent=camera.position.y>3.8?'UPPER FLOOR':'GROUND FLOOR';
  container.dataset.progress=progress.toFixed(5);container.dataset.camera=camera.position.toArray().map(v=>v.toFixed(4)).join(',');container.dataset.door=door.rotation.y.toFixed(5);container.dataset.floor=camera.position.y>3.8?'upper':'ground';container.dataset.ready='true';
  if(quality)composer.render();else renderer.render(scene,camera);
 }
 async function readyScene(){await Promise.all(models.pending);walker.includeFurnishings();batchStatic(scene,new Set([door,...animated.map(a=>a.obj),...flames]));ready=true;container.dataset.assetsReady='true';document.body.dataset.ready='true';document.querySelector('#loading').hidden=true;renderer.shadowMap.needsUpdate=true;}
 readyScene().catch(e=>{console.error(e);document.querySelector('#loading').hidden=true;container.dataset.assetsReady='partial';ready=true;});
 requestAnimationFrame(frame);
 document.querySelector('#quality').textContent=quality?'Detail: high':'Detail: light';
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();document.querySelector('#fallback').hidden=false;});
 renderer.domElement.addEventListener('webglcontextrestored',()=>{document.querySelector('#fallback').hidden=true;renderer.shadowMap.needsUpdate=true;});
 function explore(value,after){
  if(value===false&&walker.enabled){
   const candidates=[];for(let i=0;i<=1200;i++){const p=i/1200,pose=sampleJourney(p,innerWidth<700);if(Math.abs(pose.position.y-camera.position.y)>.6)continue;candidates.push({p,pose,d:pose.position.distanceToSquared(camera.position)});}candidates.sort((a,b)=>a.d-b.d);
   const chosen=candidates.slice(0,160).find(c=>walker.clearLine(camera.position,c.pose.position));
   if(!chosen){document.querySelector('#scroll-hint').textContent='STEP INTO THE OPEN FLOOR TO REJOIN THE TOUR';return false;}
   const m=new THREE.Matrix4().lookAt(chosen.pose.position,chosen.pose.look,new THREE.Vector3(0,1,0));
   rejoin={p:chosen.p,from:camera.position.clone(),to:chosen.pose.position,rotation:camera.quaternion.clone(),endRotation:new THREE.Quaternion().setFromRotationMatrix(m),start:performance.now(),duration:Math.max(800,Math.sqrt(chosen.d)*700),after};
  }
  walker.toggle(value);navigation=null;document.querySelector('#explore').setAttribute('aria-pressed',String(walker.enabled));document.querySelector('#explore').textContent=walker.enabled?'Resume guided tour':'Explore freely';document.querySelector('#scroll-hint').textContent=walker.enabled?'WASD / ARROWS TO WALK · DRAG TO LOOK':'SCROLL TO WALK · DRAG TO LOOK';
 }
 const api={
  navigate(p){if(walker.enabled){explore(false,p);return;}if(rejoin){rejoin.after=p;return;}walker.resetLook();navigation={from:progress,to:p,start:performance.now(),duration:Math.max(1200,Math.abs(p-progress)*24000)};},
  toggleMotion(){paused=!paused;ambientButton();},toggleExplore(){explore(!walker.enabled);},
  toggleQuality(){quality=!quality;document.querySelector('#quality').textContent=quality?'Detail: high':'Detail: light';},
  audit(){const collisions=[];for(const portrait of [false,true])for(let i=0;i<=1600;i++){const p=i/1600,{position}=sampleJourney(p,portrait);for(const s of solids){if(s.bounds.containsPoint(position.clone().applyMatrix4(s.inverse)))collisions.push({p,portrait,position:position.toArray(),name:s.name});}}
   let meshes=0,triangles=0;scene.traverse(m=>{if(m.isMesh){meshes++;triangles+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.isInstancedMesh?m.count:1);}});
   return {samples:3202,collisions,failures:assetFailures,meshes,triangles,mode:walker.enabled?'explore':'guided',camera:camera.position.toArray(),geometryBased:true};},
  sampleJourney,scene,camera,door,
 };
 if(new URLSearchParams(location.search).has('audit'))globalThis.__v2=api;
 return api;
}
