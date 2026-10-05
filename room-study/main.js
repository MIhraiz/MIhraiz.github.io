import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {buildRoom} from './model.js';
import {buildHouse} from '../house-study/model.js';
import {createArchitectureDetails} from '../house-study/architecture-details.js';
import exteriorReferenceURL from '../cinematic/assets/production/exterior-4k.webp';
import welcomeReferenceURL from '../cinematic/assets/production/welcome-4k.webp';
import mobileReferenceURL from '../cinematic/assets/production/mobile-4k.webp';
import backendReferenceURL from '../cinematic/assets/production/backend-4k.webp';
import fullStackReferenceURL from '../cinematic/assets/production/freelance-4k.webp';
import gamesReferenceURL from '../cinematic/assets/production/games-4k.webp';
import hearthReferenceURL from '../cinematic/assets/production/hearth-4k.webp';
import {referenceURL} from './materials.js';
import {products} from '../3d/products.js';
import originalHTML from '../index.html?raw';

const $=s=>document.querySelector(s),source=new DOMParser().parseFromString(originalHTML,'text/html');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),isHouse=document.body.dataset.experience==='house';let world,returnFocus,enterAfterStory=false;
$('#reference img').src=isHouse?exteriorReferenceURL:referenceURL;
const stops=isHouse?[
 {p:0,title:'A little house.<br><em>A world of ideas.</em>',kicker:'MOHAMMAD IHRAIZ / COME ON IN',description:'Software, curiosity, and the things I care about making.',action:'Come inside',destination:.28},
 {p:.28,title:'A generalist,<br><em>on purpose.</em>',kicker:'01 / AT THE DOOR',description:'A short introduction, then the door is yours to open.',action:'Read & enter',detail:'about'},
 {p:.65,title:'A place for things<br><em>worth making.</em>',kicker:'02 / THE COLLECTION',description:'Published products, and the ideas still taking shape.',action:'Explore the collection',detail:'yard'},
 {p:.832,title:'Out in <em>the world.</em>',kicker:'03 / SHIPPED',description:'Six products. The work behind them.',action:'Explore the products',detail:'yard'},
 {p:1,title:'Still <em>taking shape.</em>',kicker:'04 / IN PROGRESS',description:'Omailo, Onfinity, and E-Commerce. Ideas becoming useful things.',action:'Meet the projects',detail:'prototypes'},
 {p:1.30,title:'Mobile, with<br><em>shared foundations.</em>',kicker:'05 / THE MOBILE WORKSHOP',description:'Android, Kotlin Multiplatform, and the work that connects them.',action:'Read the mobile story',detail:'mobile'},
 {p:1.98,title:'Services that<br><em>hold up.</em>',kicker:'06 / THE CANOPY WORKSHOP',description:'Identity, shop services, events and data. A model of the work behind the interface.',action:'Read the systems story',detail:'backend'},
 {p:2.14,title:'Whole Product,<br><em>Built Solo</em>',kicker:'07 / THE SAME WORKSHOP',description:'From storefront and admin panel to data, deployment and ownership.',action:'Read the full-stack story',detail:'freelance'},
 {p:2.36,title:'Still a gamer<br><em>at heart.</em>',kicker:'08 / WHERE I PLAY',description:'Unity, C#, and the curiosity that started it all.',action:'Read the game-dev story',detail:'games'},
 {p:2.60,title:"Let's build<br><em>something.</em>",kicker:'09 / THE HEARTH',description:'A warm place to finish. A good place to begin a conversation.',action:'Get in touch',detail:'contact'},
]:[{p:0,title:'A place for things<br><em>worth making.</em>',kicker:'ONE ROOM / THREE DIMENSIONS',description:'Published products, and the ideas still taking shape.',action:'Explore the collection',detail:'yard'},
 {p:.52,title:'Out in <em>the world.</em>',kicker:'SHIPPED / THE COLLECTION',description:'Six products. The work behind them.',action:'Explore the products',detail:'yard'},
 {p:1,title:'Still <em>taking shape.</em>',kicker:'IN PROGRESS / THE WALL SHELF',description:'Omailo, Onfinity, and E-Commerce. Ideas becoming useful things.',action:'Meet the projects',detail:'prototypes'}];
let stopIndex=-1;
function showDetails(id){
 if(!$('#details').open)returnFocus=document.activeElement;enterAfterStory=isHouse&&id==='about'&&+document.body.dataset.progress<.40;let content;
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
  if(id==='freelance'&&isHouse){const button=document.createElement('button');button.className='architecture-details-open';button.textContent='Architecture & Design System →';button.addEventListener('click',()=>showDetails('architecture'));content.append(button);}
 }else if(id==='contact'){
  content=source.querySelector('#contact .content').cloneNode(true);content.querySelector('h2').id='detail-title';content.querySelectorAll('a[href]').forEach(a=>{const href=a.getAttribute('href');if(!/^(https?:|mailto:)/.test(href))a.href=new URL(href,new URL('../',location.href)).href;});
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
 const scene=new THREE.Scene();scene.background=new THREE.Color(isHouse?'#758776':'#d2c5a0');if(isHouse)scene.fog=new THREE.FogExp2('#8d9a8b',.008);
 const baseFov=51,camera=new THREE.PerspectiveCamera(baseFov,innerWidth/innerHeight,isHouse?.075:.03,isHouse?260:55),renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 function preferredPixelRatio(){const desired=innerWidth>=900?2:Math.min(devicePixelRatio,2);return Math.max(1,Math.min(desired,Math.sqrt(8294400/(innerWidth*innerHeight))));}
 renderer.setPixelRatio(preferredPixelRatio());renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;$('#scene').append(renderer.domElement);
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.02).texture;scene.environmentIntensity=.27;
 scene.add(new THREE.HemisphereLight('#e4d6b7','#3f3926',.52));
 const sun=new THREE.DirectionalLight('#ffdeac',3.6);sun.position.set(-8,5,1.8);sun.target.position.set(1.2,0,1.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:.5,far:28});sun.shadow.normalBias=.014;sun.shadow.bias=-.00005;scene.add(sun,sun.target);
 if(isHouse){sun.position.set(-9,14,15);sun.target.position.set(0,1,6);sun.intensity=4.0;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:45});}
 RectAreaLightUniformsLib.init();
 for(const [x,y,z,w,intensity] of [[1.96,3.20,-.13,3.05,4.8],[1.96,2.16,-.12,3.05,3.5],[-.52,2.87,-.17,.73,3.8]]){
  const l=new THREE.RectAreaLight('#fff0d6',intensity*.72,w,.08);l.position.set(x,y,z);l.lookAt(x,y-.70,z-.35);scene.add(l);
 }
 const fill=new THREE.SpotLight('#ffd8a1',8,8,.92,.8,2);fill.position.set(-2.4,2.7,-2.1);fill.target.position.set(-2.1,.6,-2.8);scene.add(fill,fill.target);
 let ready=false;const errors=[],manager=new THREE.LoadingManager();manager.onError=url=>errors.push(url);manager.onLoad=async()=>{try{await model.ready;const query=new URLSearchParams(location.search);if(!(query.has('audit')&&query.has('unbatched')))model.optimize();ready=true;$('#loading').hidden=true;document.body.dataset.ready='true';renderer.shadowMap.needsUpdate=true;}catch(error){console.error(error);$('#loading').hidden=true;$('#fallback').hidden=false;}};
 const model=isHouse?buildHouse(scene,manager):buildRoom(scene,manager);
 const composer=new EffectComposer(renderer);
 // Canvas antialiasing does not apply to these offscreen buffers. Multisample
 // the actual scene pass and keep every pass on the same integer pixel grid.
 composer.setPixelRatio(1);for(const target of [composer.renderTarget1,composer.renderTarget2])target.samples=Math.min(4,renderer.capabilities.maxSamples);
 composer.addPass(new RenderPass(scene,camera));const ao=new GTAOPass(scene,camera,innerWidth,innerHeight);ao.blendIntensity=.45;ao.updateGtaoMaterial({radius:.32,thickness:.65,distanceExponent:1.2});composer.addPass(ao);composer.addPass(new OutputPass());let diagnosticMode='production';
 const controls=new OrbitControls(camera,renderer.domElement);controls.enabled=false;controls.enableDamping=true;controls.dampingFactor=.10;controls.enablePan=false;controls.minDistance=1.9;controls.maxDistance=5.8;controls.minAzimuthAngle=-.42;controls.maxAzimuthAngle=.30;controls.minPolarAngle=1.35;controls.maxPolarAngle=1.72;
 // Respond from either end on the first scroll; only a brief exhibit hold.
 const route=model.route||[{p:0,pos:[0,1.70,5.15],look:[0,1.78,-.3]},{p:.49,pos:[1.25,1.67,3.45],look:[1.96,1.85,-.20]},{p:.55,pos:[1.25,1.67,3.45],look:[1.96,1.85,-.20]},{p:1,pos:[-.50,1.90,2.20],look:[-.52,2.38,-.30]}];
 const endProgress=route.at(-1).p;
 let progress=0,target=0,last=performance.now(),navigating=null,inspecting=false,comparing=false,returnProgress=0,returnPose=null;
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null,lastHover=0;
 function pose(p){if(model.pose)return model.pose(p);let i=route.findIndex((r,j)=>j<route.length-1&&p>=r.p&&p<=route[j+1].p);if(i<0)i=route.length-2;const a=route[i],b=route[i+1],t=THREE.MathUtils.smoothstep((p-a.p)/(b.p-a.p),0,1);return {position:new THREE.Vector3(...a.pos).lerp(new THREE.Vector3(...b.pos),t),look:new THREE.Vector3(...a.look).lerp(new THREE.Vector3(...b.look),t)};}
 function resize(){const aspect=innerWidth/innerHeight;camera.aspect=aspect;camera.fov=aspect<.85?70:THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(baseFov/2))*Math.min(1,(1672/941)/aspect)));camera.updateProjectionMatrix();if(diagnosticMode==='production')renderer.setPixelRatio(preferredPixelRatio());renderer.setSize(innerWidth,innerHeight);const pixels=renderer.getDrawingBufferSize(new THREE.Vector2());composer.setSize(pixels.x,pixels.y);}
 function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-innerHeight);}
 addEventListener('resize',resize);resize();addEventListener('scroll',()=>{if(!comparing&&!inspecting)target=THREE.MathUtils.clamp(scrollY/maxScroll()*endProgress,0,endProgress);},{passive:true});
 addEventListener('wheel',()=>{navigating=null;},{passive:true});addEventListener('touchstart',()=>{navigating=null;},{passive:true});
 function setInspect(value){
  inspecting=value;controls.enabled=value;document.body.classList.toggle('inspecting',value);$('#inspect').setAttribute('aria-pressed',String(value));$('#inspect').textContent=value?'Return to tour':'Look around';$('#hint').textContent=value?'DRAG TO ORBIT · PINCH TO MOVE CLOSER':'SCROLL TO EXPLORE';
  if(value){
   const p=pose(progress);controls.target.copy(p.look);controls.minPolarAngle=1.35;controls.maxPolarAngle=1.72;
   if(isHouse){
    const landing=progress>=1.335&&progress<=1.40;
    if(landing){controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(new THREE.Vector3()),.08);controls.minPolarAngle=1.0;controls.maxPolarAngle=2.2;$('#hint').textContent='DRAG TO LOOK AT THE COLLECTIONS';}
    const angle=Math.atan2(camera.position.x-controls.target.x,camera.position.z-controls.target.z),distance=camera.position.distanceTo(controls.target),range=landing?1.25:(progress<.15?.20:.12);
    controls.minAzimuthAngle=angle-range;controls.maxAzimuthAngle=angle+range;controls.minDistance=landing?.08:distance*.95;controls.maxDistance=landing?.08:distance*1.05;
   }
  }else{returnPose={position:camera.position.clone(),rotation:camera.quaternion.clone(),start:performance.now()};}
 }
 function go(p,duration=900){if(comparing)toggleCompare();if(inspecting)setInspect(false);navigating={from:progress,to:p,start:performance.now(),duration};}
 document.querySelectorAll('button[data-stop]').forEach(button=>button.addEventListener('click',()=>go(stops[+button.dataset.stop].p)));$('#reset').addEventListener('click',()=>go(0));$('#inspect').addEventListener('click',()=>{if(comparing)toggleCompare();setInspect(!inspecting);});
 function toggleCompare(){comparing=!comparing;$('#compare').setAttribute('aria-pressed',String(comparing));$('#compare').textContent=comparing?'Back to 3D':'Compare artwork';document.body.classList.toggle('comparing',comparing);$('#reference').hidden=!comparing;if(comparing){returnProgress=progress;if(isHouse)$('#reference img').src=progress<.20?exteriorReferenceURL:progress<.41?welcomeReferenceURL:progress>2.48?hearthReferenceURL:progress>2.26?gamesReferenceURL:progress>2.07?fullStackReferenceURL:progress>1.90?backendReferenceURL:progress>1.08?mobileReferenceURL:referenceURL;navigating=null;if(inspecting)setInspect(false);target=progress=0;scrollTo({top:0,behavior:'instant'});}else{target=progress=returnProgress;scrollTo({top:progress/endProgress*maxScroll(),behavior:'instant'});}}
 $('#compare').addEventListener('click',toggleCompare);
 function hit(e){pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pointer,camera);return ray.intersectObjects(scene.children,true).find(h=>h.object.isMesh)?.object.userData.detail;}
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const id=hit(e);if(id)showDetails(id);}down=null;});renderer.domElement.addEventListener('pointermove',e=>{if(performance.now()-lastHover<100||down)return;lastHover=performance.now();renderer.domElement.style.cursor=hit(e)?'pointer':inspecting?'grab':'default';});
 function frame(now){requestAnimationFrame(frame);const elapsed=now-last,dt=Math.min(elapsed/1000,.05);last=now;if(!ready||document.hidden)return;const modal=$('#details').open;if(modal&&navigating)navigating.start+=elapsed;
  if(!modal&&!comparing){if(inspecting){controls.update();}else{
   if(navigating){const t=Math.min(1,(now-navigating.start)/navigating.duration);target=THREE.MathUtils.lerp(navigating.from,navigating.to,t*t*(3-2*t));scrollTo({top:target/endProgress*maxScroll(),behavior:'instant'});if(t===1)navigating=null;}
   progress=reduce.matches?target:THREE.MathUtils.damp(progress,target,14,dt);if(Math.abs(progress-target)<.00001)progress=target;const p=pose(progress);if(innerWidth<700){if(isHouse){if(progress<.28)p.position.z+=6*(1-THREE.MathUtils.smoothstep(progress,0,.28));else if(progress>.6&&progress<=1.30){const mobileBlend=THREE.MathUtils.smoothstep(progress,1.06,1.25);p.position.z+=.55*(1-mobileBlend)+THREE.MathUtils.smoothstep(progress,.72,.81)*(1-THREE.MathUtils.smoothstep(progress,.87,.99));p.position.x+=.55*mobileBlend;}else if(progress>1.30&&progress<1.37){p.position.x+=.55*(1-THREE.MathUtils.smoothstep(progress,1.30,1.37));}const fov=70+10*THREE.MathUtils.smoothstep(progress,1.45,1.52)*(1-THREE.MathUtils.smoothstep(progress,1.82,1.90))+40*THREE.MathUtils.smoothstep(progress,1.90,1.98)-10*THREE.MathUtils.smoothstep(progress,2.22,2.36);if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix();}}else{p.position.z+=.95;p.look.x+=progress<.25?.75:0;}}
   if(isHouse&&innerWidth>=700){const fov=51+9*THREE.MathUtils.smoothstep(progress,1.88,1.98)+10*THREE.MathUtils.smoothstep(progress,2.22,2.36);if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix();}}
   camera.position.copy(p.position);camera.lookAt(p.look);
   if(returnPose){const t=Math.min(1,(now-returnPose.start)/650),q=camera.quaternion.clone();camera.position.lerpVectors(returnPose.position,p.position,t);camera.quaternion.slerpQuaternions(returnPose.rotation,q,t);if(t===1)returnPose=null;}
  }}else if(comparing){const p=pose(0);camera.position.copy(p.position);camera.lookAt(p.look);}
  if(model.update?.(comparing?returnProgress:progress,reduce.matches?0:now*.001))renderer.shadowMap.needsUpdate=true;
  const index=isHouse?(progress<.20?0:progress<.45?1:progress<.75?2:progress<.91?3:progress<1.08?4:progress<1.90?5:progress<2.07?6:progress<2.26?7:progress<2.48?8:9):(progress<.30?0:progress<.77?1:2);
  if(index!==stopIndex){stopIndex=index;document.body.dataset.stop=String(index);const s=stops[index];$('#title').innerHTML=s.title;$('#kicker').textContent=s.kicker;$('#description').textContent=s.description;$('#details-open').innerHTML=s.action+' <span>↗</span>';document.querySelectorAll('button[data-stop]').forEach(b=>b.setAttribute('aria-current',+b.dataset.stop===index?'step':'false'));if(isHouse&&innerWidth<700){const active=document.querySelector(`button[data-stop="${index}"]`),nav=active.parentElement;nav.scrollLeft=active.offsetLeft-nav.offsetLeft-nav.clientWidth/2+active.offsetWidth/2;}}
  const travelling=isHouse?stops.every(s=>Math.abs(progress-s.p)>.035):((progress>.03&&progress<.46)||(progress>.58&&progress<.97));document.body.classList.toggle('travelling',!inspecting&&travelling);$('#progress').style.width=(progress/endProgress*100)+'%';document.body.dataset.progress=progress.toFixed(5);document.body.dataset.camera=camera.position.toArray().map(n=>n.toFixed(4)).join(',');
  if(innerWidth>=900&&diagnosticMode!=='native')composer.render();else renderer.render(scene,camera);
 }
 requestAnimationFrame(frame);target=THREE.MathUtils.clamp(scrollY/maxScroll()*endProgress,0,endProgress);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#fallback').hidden=false;});
 const api={scene,camera,pose,endProgress,objects:model.objects,components:model.components,materials:model.materials,errors,go,door:model.door,sideDoor:model.sideDoor,upperDoor:model.upperDoor,plan:model.plan,reset:()=>go(0)};
 if(new URLSearchParams(location.search).has('audit')){
  api.renderMode=(mode)=>{if(!['production','original','native','no-ao'].includes(mode))throw new Error('Unknown diagnostic render mode');diagnosticMode=mode;ao.enabled=!['native','no-ao'].includes(mode);for(const target of [composer.renderTarget1,composer.renderTarget2]){target.samples=mode==='production'?Math.min(4,renderer.capabilities.maxSamples):0;target.dispose();}renderer.setPixelRatio(mode==='production'?preferredPixelRatio():Math.min(devicePixelRatio,1.5));resize();};
  api.renderInfo=()=>({mode:diagnosticMode,pixelRatio:renderer.getPixelRatio(),canvas:[renderer.domElement.width,renderer.domElement.height],composer:[composer.readBuffer.width,composer.readBuffer.height],ao:[ao.width,ao.height],samples:composer.renderTarget1.samples,contextAntialias:renderer.getContext().getContextAttributes().antialias});
  api.setOcclusionEnabled=value=>{ao.enabled=Boolean(value);};
  globalThis.__roomStudy=api;
 }
 return api;
}
