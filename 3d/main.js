import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {buildHouse} from './house/model.js';
import {plan as housePlan} from './house/layout.js';
import {createArchitectureDetails} from './house/architecture-details.js';
import {products} from './content/products.js';
import originalHTML from '../2d/index.html?raw';

const $=s=>document.querySelector(s),source=new DOMParser().parseFromString(originalHTML,'text/html');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');let world,returnFocus,enterAfterStory=false;
const stops=[
 {p:0,title:'A little house.<br><em>A world of ideas.</em>',kicker:'MOHAMMAD IHRAIZ / COME ON IN',description:'Software, curiosity, and the things I care about making.',action:'Come inside',destination:.46},
 {p:housePlan.stops.welcome,title:'A generalist,<br><em>on purpose.</em>',kicker:'AT THE DOOR',description:'A short introduction, then the door is yours to open.',action:'Read & enter',detail:'about'},
 {p:housePlan.stops.collection,title:'A place for things<br><em>worth making.</em>',kicker:'THE COLLECTION',description:'Published products, and the ideas still taking shape.',action:'Explore the collection',detail:'yard'},
 {p:housePlan.stops.products,title:'Out in <em>the world.</em>',kicker:'SHIPPED',description:'Six products. The work behind them.',action:'Explore the products',detail:'yard'},
 {p:housePlan.stops.prototypes,title:'Still <em>taking shape.</em>',kicker:'IN PROGRESS',description:'Omailo, Onfinity, Flaremap, KSwatch, Pathfinder and E-Commerce. Ideas becoming useful things.',action:'Meet the projects',detail:'prototypes'},
 {p:housePlan.stops.mobile,title:'Mobile, with<br><em>shared foundations.</em>',kicker:'THE MOBILE WORKSHOP',description:'Android, Kotlin Multiplatform, and the work that connects them.',action:'Read the mobile story',detail:'mobile'},
 {p:housePlan.stops.systems,title:'Services that<br><em>hold up.</em>',kicker:'THE GROUND-FLOOR WORKSHOP',description:'Identity, shop services, events and data. A model of the work behind the interface.',action:'Read the systems story',detail:'backend'},
 {p:housePlan.stops.fullstack,title:'Whole Product,<br><em>Built Solo</em>',kicker:'THE SAME WORKSHOP',description:'From storefront and admin panel to data, deployment and ownership.',action:'Read the full-stack story',detail:'freelance'},
 {p:housePlan.stops.gaming,title:'Still a gamer<br><em>at heart.</em>',kicker:'WHERE I PLAY',description:'Unity, C#, and the curiosity that started it all.',action:'Read the game-dev story',detail:'games'},
 {p:housePlan.stops.hearth,title:"Let's build<br><em>something.</em>",kicker:'THE HEARTH',description:'A warm place to finish. A good place to begin a conversation.',action:'Get in touch',detail:'contact'},
];
// Numbers come from the stop order, so they always match the journey navigation.
stops.forEach((stop,i)=>{if(i)stop.kicker=`${String(i+1).padStart(2,'0')} / ${stop.kicker}`;});
let stopIndex=-1;
function showDetails(id){
 if(!$('#details').open)returnFocus=document.activeElement;enterAfterStory=id==='about'&&+document.body.dataset.progress<.56;let content;
 if(id.startsWith('product:')){
  const product=products.find(p=>p.id===id.slice(8)),card=source.querySelectorAll('#yard .product')[product.card];
  content=document.createElement('div');const img=document.createElement('img');img.className='product-logo';img.src=product.icon;img.alt=product.name;
  const title=document.createElement('h2');title.id='detail-title';title.textContent=product.name;content.append(img,title);
  for(const selector of ['.p-desc','.p-role','.p-tags']){const p=document.createElement('p');p.textContent=card.querySelector(selector).textContent;content.append(p);}
  const a=document.createElement('a');a.href=card.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Visit the product ↗';content.append(a);
 }else if(id==='about'){
  content=source.querySelector('#about .content').cloneNode(true);content.querySelector('h2').id='detail-title';
 }else if(id==='architecture'){
  content=createArchitectureDetails();
 }else if(id==='f1'||id==='gaming'){
  content=document.createElement('div');const title=document.createElement('h2');title.id='detail-title';title.textContent=id==='f1'?'Formula 1':'Play & create';const description=document.createElement('p');description.textContent=id==='f1'?'A small collection of open-wheel models in scarlet, papaya and silver, with racing artwork above. A corner for the shapes and engineering of racing.':'AK-47 Redline and AWP Asiimov display models, butterfly and karambit miniatures, headsets, mice and a retro computer. Posters, a controller, Android and a terminal robot bring gaming and programming together.';content.append(title,description);
 }else if(['mobile','backend','freelance','games'].includes(id)){
  content=source.querySelector(`#study-${id} .study-inner`).cloneNode(true);content.querySelector('.close')?.remove();content.querySelector('h2').id='detail-title';
  if(id==='freelance'){const button=document.createElement('button');button.className='architecture-details-open';button.textContent='Architecture & Design System →';button.addEventListener('click',()=>showDetails('architecture'));content.append(button);}
 }else if(id==='contact'){
  content=source.querySelector('#contact .content').cloneNode(true);content.querySelector('h2').id='detail-title';content.querySelectorAll('a[href]').forEach(a=>{const href=a.getAttribute('href');if(!/^(https?:|mailto:)/.test(href))a.href=new URL(href,new URL('../2d/',location.href)).href;});
 }else if(id==='prototypes'){
  content=document.createElement('div');content.innerHTML='<h2 id="detail-title">Taking shape.</h2><p>Projects currently in progress.</p>';source.querySelectorAll('#yard .ip-item').forEach(item=>content.append(item.cloneNode(true)));
 }else{content=source.querySelector('#yard .content').cloneNode(true);content.querySelectorAll('.close').forEach(el=>el.remove());content.querySelector('h2').id='detail-title';content.querySelector('.ip-label').firstChild.textContent='Taking shape ';}
 if(enterAfterStory){const button=document.createElement('button');button.id='enter-house';button.textContent='Enter the house →';button.addEventListener('click',()=>$('#details').close());content.append(button);}
 $('#close').setAttribute('aria-label',enterAfterStory?'Close story and enter the house':'Close details');$('#detail-content').replaceChildren(content);$('#details').showModal();$('#details').scrollTop=0;$('#close').focus({preventScroll:true});
}
$('#close').addEventListener('click',()=>$('#details').close());$('#details').addEventListener('close',()=>{returnFocus?.focus({preventScroll:true});if(enterAfterStory){enterAfterStory=false;world.go(.65,2400);}});
$('#details').addEventListener('click',e=>{if(e.target!==$('#details'))return;const r=$('#details').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#details').close();});
$('#details-open').addEventListener('click',()=>{const stop=stops[Math.max(0,stopIndex)];if(stop.destination!==undefined)world.go(stop.destination);else showDetails(stop.detail);});
try{world=createWorld();}catch(error){console.error(error);$('#loading').hidden=true;$('#fallback').hidden=false;}

function createWorld(){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#758776');scene.fog=new THREE.FogExp2('#8d9a8b',.008);
 const baseFov=51,camera=new THREE.PerspectiveCamera(baseFov,innerWidth/innerHeight,.075,260),renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 // Phones and tablets: lower resolution, cheaper shadows and no AO pass keep scrolling smooth.
 const handheld=matchMedia('(pointer: coarse)').matches;
 function preferredPixelRatio(){const desired=handheld?Math.min(devicePixelRatio,1.25):innerWidth>=900?2:Math.min(devicePixelRatio,2);return Math.max(1,Math.min(desired,Math.sqrt(8294400/(innerWidth*innerHeight))));}
 renderer.setPixelRatio(preferredPixelRatio());renderer.setSize(innerWidth,innerHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=handheld?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;$('#scene').append(renderer.domElement);
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.02).texture;scene.environmentIntensity=.27;
 scene.add(new THREE.HemisphereLight('#e4d6b7','#3f3926',.52));
 const sun=new THREE.DirectionalLight('#ffdeac',3.6);sun.position.set(-8,5,1.8);sun.target.position.set(1.2,0,1.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.5,far:28});sun.shadow.normalBias=.014;sun.shadow.bias=-.00005;scene.add(sun,sun.target);
 {sun.position.set(-9,14,15);sun.target.position.set(0,1,6);sun.intensity=4.0;sun.shadow.mapSize.set(handheld?2048:4096,handheld?2048:4096);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:45});}
 RectAreaLightUniformsLib.init();
 for(const [x,y,z,w,intensity] of [[1.96,3.20,-.13,3.05,4.8],[1.96,2.16,-.12,3.05,3.5],[-.52,2.87,-.17,.73,3.8]]){
  const l=new THREE.RectAreaLight('#fff0d6',intensity*.72,w,.08);l.position.set(x,y,z);l.lookAt(x,y-.70,z-.35);scene.add(l);
 }
 const fill=new THREE.SpotLight('#ffd8a1',8,8,.92,.8,2);fill.position.set(-2.4,2.7,-2.1);fill.target.position.set(-2.1,.6,-2.8);scene.add(fill,fill.target);
 let ready=false;const errors=[],manager=new THREE.LoadingManager();manager.onError=url=>errors.push(url);manager.onLoad=async()=>{try{await model.ready;const query=new URLSearchParams(location.search);if(!(query.has('audit')&&query.has('unbatched')))model.optimize();
  // Compile and upload every floor and pass once while the loading screen is up.
  model.cull(0,true);renderer.shadowMap.needsUpdate=true;const culled=[];scene.traverse(o=>{if(o.frustumCulled){culled.push(o);o.frustumCulled=false;}});ao.enabled=true;if(innerWidth>=900)composer.render();renderer.render(scene,camera);culled.forEach(o=>{o.frustumCulled=true;});
  ready=true;$('#loading').hidden=true;document.body.dataset.ready='true';renderer.shadowMap.needsUpdate=true;}catch(error){console.error(error);$('#loading').hidden=true;$('#fallback').hidden=false;}};
 const model=buildHouse(scene,manager);
 const composer=new EffectComposer(renderer);
 // Canvas antialiasing does not apply to these offscreen buffers. Multisample
 // the actual scene pass and keep every pass on the same integer pixel grid.
 composer.setPixelRatio(1);for(const target of [composer.renderTarget1,composer.renderTarget2])target.samples=Math.min(4,renderer.capabilities.maxSamples);
 composer.addPass(new RenderPass(scene,camera));const ao=new GTAOPass(scene,camera,innerWidth,innerHeight);ao.blendIntensity=.45;ao.updateGtaoMaterial({radius:.32,thickness:.65,distanceExponent:1.2});composer.addPass(ao);composer.addPass(new OutputPass());let diagnosticMode='production',occlusion=true,showEverything=false;
 const controls=new OrbitControls(camera,renderer.domElement);controls.enabled=false;
 // OrbitControls sets touch-action:none on the canvas, which blocks swipe scrolling on phones.
 // Let the stylesheet decide: pan-y while touring, none while looking around.
 renderer.domElement.style.touchAction='';controls.enableDamping=true;controls.dampingFactor=.10;controls.enablePan=false;controls.minDistance=1.9;controls.maxDistance=5.8;controls.minAzimuthAngle=-.42;controls.maxAzimuthAngle=.30;controls.minPolarAngle=1.35;controls.maxPolarAngle=1.72;
 // Respond from either end on the first scroll; only a brief exhibit hold.
 const route=model.route;
 const endProgress=route.at(-1).p;
 $('#scroll-space').style.height=`${100+400*endProgress}vh`;
 let progress=0,target=0,last=performance.now(),navigating=null,inspecting=false,returnPose=null;
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null,lastHover=0;
 const pose=p=>model.pose(p);
 // Size to the large viewport so a mobile address bar showing or hiding neither
 // reallocates the canvas nor shifts scroll progress.
 const viewportProbe=document.createElement('div');viewportProbe.style.cssText='position:fixed;top:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none';document.body.append(viewportProbe);
 const stableHeight=()=>Math.round(viewportProbe.getBoundingClientRect().height)||innerHeight;let sized='';
 function resize(force){const width=innerWidth,height=stableHeight();if(!force&&sized===width+'x'+height)return;sized=width+'x'+height;const aspect=width/height;camera.aspect=aspect;camera.fov=aspect<.85?70:THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(baseFov/2))*Math.min(1,(1672/941)/aspect)));camera.updateProjectionMatrix();if(diagnosticMode==='production')renderer.setPixelRatio(preferredPixelRatio());renderer.setSize(width,height,false);const pixels=renderer.getDrawingBufferSize(new THREE.Vector2());composer.setSize(pixels.x,pixels.y);}
 function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-stableHeight());}
 addEventListener('resize',()=>resize());resize();addEventListener('scroll',()=>{if(!inspecting)target=THREE.MathUtils.clamp(scrollY/maxScroll()*endProgress,0,endProgress);},{passive:true});
 addEventListener('wheel',()=>{navigating=null;},{passive:true});addEventListener('touchstart',()=>{navigating=null;},{passive:true});
 function setInspect(value){
  inspecting=value;controls.enabled=value;document.body.classList.toggle('inspecting',value);$('#inspect').setAttribute('aria-pressed',String(value));$('#inspect').textContent=value?'Return to tour':'Look around';$('#hint').textContent=value?'DRAG TO ORBIT · PINCH TO MOVE CLOSER':'SCROLL TO EXPLORE';
  if(value){
   const p=pose(progress);controls.target.copy(p.look);controls.minPolarAngle=1.35;controls.maxPolarAngle=1.72;
   {
    const landing=(progress>=.12&&progress<=.55)||(progress>=1.1&&progress<=1.55)||(progress>=2.28&&progress<=2.75);
    if(landing){controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(new THREE.Vector3()),.08);controls.minPolarAngle=1.0;controls.maxPolarAngle=2.2;$('#hint').textContent='DRAG TO LOOK AROUND';}
    const angle=Math.atan2(camera.position.x-controls.target.x,camera.position.z-controls.target.z),distance=camera.position.distanceTo(controls.target),range=landing?1.25:(progress<.15?.20:.12);
    controls.minAzimuthAngle=angle-range;controls.maxAzimuthAngle=angle+range;controls.minDistance=landing?.08:distance*.95;controls.maxDistance=landing?.08:distance*1.05;
   }
  }else{returnPose={position:camera.position.clone(),rotation:camera.quaternion.clone(),start:performance.now()};}
 }
 function go(p,duration=900){if(inspecting)setInspect(false);navigating={from:progress,to:p,start:performance.now(),duration};}
 document.querySelectorAll('button[data-stop]').forEach(button=>button.addEventListener('click',()=>go(stops[+button.dataset.stop].p)));$('#reset').addEventListener('click',()=>go(0));$('#inspect').addEventListener('click',()=>{setInspect(!inspecting);});
 function hit(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pointer,camera);return ray.intersectObjects(scene.children,true).find(h=>h.object.isMesh)?.object.userData.detail;}
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const id=hit(e);if(id)showDetails(id);}down=null;});renderer.domElement.addEventListener('pointermove',e=>{if(performance.now()-lastHover<100||down)return;lastHover=performance.now();renderer.domElement.style.cursor=hit(e)?'pointer':inspecting?'grab':'default';});
 function frame(now){requestAnimationFrame(frame);const elapsed=now-last,dt=Math.min(elapsed/1000,.05);last=now;if(!ready||document.hidden)return;const modal=$('#details').open;if(modal&&navigating)navigating.start+=elapsed;
  if(!modal){if(inspecting){controls.update();}else{
   if(navigating){const t=Math.min(1,(now-navigating.start)/navigating.duration);target=THREE.MathUtils.lerp(navigating.from,navigating.to,t*t*(3-2*t));scrollTo({top:target/endProgress*maxScroll(),behavior:'instant'});if(t===1)navigating=null;}
   progress=reduce.matches?target:THREE.MathUtils.damp(progress,target,14,dt);if(Math.abs(progress-target)<.00001)progress=target;const p=pose(progress);{const transit=(progress>.12&&progress<.42)||(progress>1.05&&progress<1.56)||(progress>2.28&&progress<2.75);const fov=innerWidth<700?(transit?82:progress<.60?75:progress<1.08?83:100+12*THREE.MathUtils.smoothstep(progress,1.88,1.96)*(1-THREE.MathUtils.smoothstep(progress,2.04,2.12))-28*THREE.MathUtils.smoothstep(progress,2.93,3.05)):(progress<.40?51:progress<.53?62:progress<.72?66:progress<1.08?51:62+10*THREE.MathUtils.smoothstep(progress,1.53,1.63)*(1-THREE.MathUtils.smoothstep(progress,1.68,1.78)));if(Math.abs(camera.fov-fov)>.001){camera.fov=reduce.matches?fov:THREE.MathUtils.damp(camera.fov,fov,8,dt);camera.updateProjectionMatrix();}}

   camera.position.copy(p.position);camera.lookAt(p.look);
   // Portrait screens: lift the hearth above the caption instead of framing ceiling.
   if(innerWidth<700)camera.rotateX(-.13*THREE.MathUtils.smoothstep(progress,2.93,3.05));
   if(returnPose){const t=Math.min(1,(now-returnPose.start)/650),q=camera.quaternion.clone();camera.position.lerpVectors(returnPose.position,p.position,t);camera.quaternion.slerpQuaternions(returnPose.rotation,q,t);if(t===1)returnPose=null;}
  }}
  if(model.update?.(progress,reduce.matches?0:now*.001))renderer.shadowMap.needsUpdate=true;
  // A shadow refresh must see the whole house; looking around may face any floor.
  model.cull(progress,inspecting||!!returnPose||renderer.shadowMap.needsUpdate||showEverything);
  // Contact shading is invisible at garden distance and costs a full extra pass there.
  ao.blendIntensity=.45*THREE.MathUtils.smoothstep(progress,.05,.13);ao.enabled=occlusion&&ao.blendIntensity>.001;
  const index=stops.reduce((best,stop,i)=>Math.abs(progress-stop.p)<Math.abs(progress-stops[best].p)?i:best,0);
  if(index!==stopIndex){stopIndex=index;document.body.dataset.stop=String(index);const s=stops[index];$('#title').innerHTML=s.title;$('#kicker').textContent=s.kicker;$('#description').textContent=s.description;$('#details-open').innerHTML=s.action+' <span>↗</span>';document.querySelectorAll('button[data-stop]').forEach(b=>b.setAttribute('aria-current',+b.dataset.stop===index?'step':'false'));if(innerWidth<700){const active=document.querySelector(`button[data-stop="${index}"]`),nav=active.parentElement;nav.scrollLeft=active.offsetLeft-nav.offsetLeft-nav.clientWidth/2+active.offsetWidth/2;}}
  const travelling=stops.every(s=>Math.abs(progress-s.p)>.035);document.body.classList.toggle('travelling',!inspecting&&travelling);$('#progress').style.width=(progress/endProgress*100)+'%';document.body.dataset.progress=progress.toFixed(5);document.body.dataset.camera=camera.position.toArray().map(n=>n.toFixed(4)).join(',');
  if(!handheld&&innerWidth>=900&&diagnosticMode!=='native')composer.render();else renderer.render(scene,camera);
 }
 requestAnimationFrame(frame);target=THREE.MathUtils.clamp(scrollY/maxScroll()*endProgress,0,endProgress);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#fallback').hidden=false;});
 const api={scene,camera,pose,endProgress,objects:model.objects,components:model.components,materials:model.materials,errors,go,door:model.door,sideDoor:model.sideDoor,upperDoor:model.upperDoor,plan:model.plan,chimney:model.chimney,reset:()=>go(0)};
 if(new URLSearchParams(location.search).has('audit')){
  api.renderMode=(mode)=>{if(!['production','original','native','no-ao'].includes(mode))throw new Error('Unknown diagnostic render mode');diagnosticMode=mode;occlusion=!['native','no-ao'].includes(mode);for(const target of [composer.renderTarget1,composer.renderTarget2]){target.samples=mode==='production'?Math.min(4,renderer.capabilities.maxSamples):0;target.dispose();}renderer.setPixelRatio(mode==='production'?preferredPixelRatio():Math.min(devicePixelRatio,1.5));resize(true);};
  api.renderInfo=()=>({mode:diagnosticMode,pixelRatio:renderer.getPixelRatio(),canvas:[renderer.domElement.width,renderer.domElement.height],composer:[composer.readBuffer.width,composer.readBuffer.height],ao:[ao.width,ao.height],samples:composer.renderTarget1.samples,contextAntialias:renderer.getContext().getContextAttributes().antialias});
  api.setOcclusionEnabled=value=>{occlusion=Boolean(value);};
  api.showEverything=value=>{showEverything=Boolean(value);};
  globalThis.__portfolio3d=api;
 }
 return api;
}
