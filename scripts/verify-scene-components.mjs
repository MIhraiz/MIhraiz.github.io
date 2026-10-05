import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
const output='test-results/scene-components';await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1672,height:941},reducedMotion:'reduce',acceptDownloads:false});page.setDefaultTimeout(30000);
 const errors=[],downloads=[],binaryRequests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('download',d=>downloads.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/i.test(r.url()))binaryRequests.push(r.url());});
 await page.goto('http://127.0.0.1:5174/room-study/?audit=1');await page.waitForSelector('body[data-ready=true]');
 const visit=async(i,p)=>{await page.locator(`button[data-stop="${i}"]`).click();await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0001,p);await page.waitForTimeout(180);};
 async function plaqueReport(names){return page.evaluate(async names=>{
  const THREE=await import('/node_modules/three/build/three.module.js'),world=__roomStudy;
  world.scene.updateMatrixWorld(true);world.camera.updateMatrixWorld(true);
  return world.components.filter(c=>c.userData.component==='nameplate'&&names.includes(c.userData.plaque.text)).map(c=>{
   const face=c.getObjectByName('plaque-text'),meta=c.userData.plaque,center=face.getWorldPosition(new THREE.Vector3()),ndc=center.clone().project(world.camera),ray=new THREE.Raycaster();
   ray.setFromCamera(new THREE.Vector2(ndc.x,ndc.y),world.camera);
   const first=ray.intersectObjects(world.scene.children,true).find(h=>h.object.isMesh);
   const top=face.localToWorld(new THREE.Vector3(0,(meta.height-.009)/2,0)).project(world.camera),bottom=face.localToWorld(new THREE.Vector3(0,-(meta.height-.009)/2,0)).project(world.camera);
   return {text:meta.text,unobstructed:first?.object===face,pixelHeight:Math.abs(top.y-bottom.y)*innerHeight/2,x:(ndc.x+1)*innerWidth/2,y:(1-ndc.y)*innerHeight/2,gap:meta.faceZ-meta.surfaceZ};
  });
 },names);}
 const productNames=['Harri Live','TeamLive','TeamHub','FlashStore','M&B','Baraka PoS'],prototypeNames=['Omailo','Onfinity','E-Commerce'];
 const overview=await plaqueReport([...productNames,...prototypeNames]);assert.equal(overview.length,9);for(const label of overview){assert.equal(label.unobstructed,true,`${label.text}: visible surface`);assert.ok(label.pixelHeight>=12,`${label.text}: readable overview height`);assert.ok(label.gap>=.004&&label.gap<=.008,'Text clears its backing without floating away from the board');}
 await visit(1,.52);const focused=await plaqueReport(productNames);for(const label of focused){assert.equal(label.unobstructed,true);assert.ok(label.pixelHeight>=24,'Product labels are legible in their focus view');}
 // Static stability only: moving-camera z-fighting needs geometry and motion review.
 const sample=focused.find(l=>l.text==='TeamLive'),clip={x:Math.floor(sample.x-62),y:Math.floor(sample.y-22),width:124,height:44};
 const hashes=[];for(let i=0;i<3;i++){await page.waitForTimeout(160);const png=await page.screenshot({clip,path:`${output}/plaque-frame-${i}.png`});hashes.push(createHash('sha256').update(png).digest('hex'));}assert.equal(new Set(hashes).size,1,'Static label pixels do not flicker');
 for(const label of focused){await page.mouse.click(label.x,label.y);await page.locator('#details[open]').waitFor();assert.equal(await page.locator('#detail-title').textContent(),label.text==='FlashStore'?'FlashStore.ps':label.text);await page.keyboard.press('Escape');}
 await visit(2,1);const prototypes=await plaqueReport(prototypeNames);for(const label of prototypes){assert.equal(label.unobstructed,true);assert.ok(label.pixelHeight>=25);}
 await page.screenshot({path:`${output}/prototype-plaques.png`});
 await visit(0,0);await page.locator('#inspect').click();await page.mouse.move(820,450);await page.mouse.down();await page.mouse.move(630,455,{steps:10});await page.mouse.up();await page.waitForTimeout(700);const angled=await plaqueReport(productNames);for(const label of angled)assert.equal(label.unobstructed,true,`${label.text}: clear after orbit`);await page.screenshot({path:`${output}/chairs-and-angled-labels.png`});await page.locator('#inspect').click();await page.waitForTimeout(800);
 const reuse=await page.evaluate(async()=>{
  const THREE=await import('/node_modules/three/build/three.module.js'),{createSceneComponents}=await import('/scene-components/index.js');
  const original=__roomStudy.components.filter(c=>c.userData.component==='chair');
  const roomChairs=original.map(c=>{const bounds=new THREE.Box3().setFromObject(c),p=c.getWorldPosition(new THREE.Vector3());return {height:bounds.max.y-bounds.min.y,floorError:Math.abs(bounds.min.y-p.y),meshes:c.children.length};});
  const kit=createSceneComponents({materials:__roomStudy.materials}),holder=kit.geometry.group('different-room',[2,0,-1]);holder.rotation.y=.4;
  const shelf=kit.wallShelf({width:1.5,depth:.50,levels:[0,.4,.8],position:[0,1,0],parent:holder});
  const label=kit.nameplate({text:'Reusable in another room',width:.72,height:.11,parent:shelf.root,position:[0,shelf.shelves[1].centerY,shelf.shelves[1].frontZ]});
  const a=kit.chair({assetUrl:original[0].userData.assetUrl,height:.9,position:[-1,0,1],parent:holder});
  const b=kit.chair({assetUrl:original[0].userData.assetUrl,height:1.3,position:[1,0,1],yaw:Math.PI/2,parent:holder});
  const wall=kit.wall({width:3,height:3,depth:.2,openings:[{x:0,y:1.5,width:1,height:1}],position:[0,0,-2],rotationY:.2,parent:holder});
  wall.scale.set(1.2,1,.8);kit.root.updateMatrixWorld(true);
  const wallRay=(x,y)=>{const origin=wall.localToWorld(new THREE.Vector3(x,y,1)),direction=wall.getWorldDirection(new THREE.Vector3()).negate();return new THREE.Raycaster(origin,direction).intersectObject(wall,true).length;};
  const apertureClear=wallRay(0,1.5)===0,wallSolid=wallRay(1,1.5)>0;
  let invalidOpeningRejected=false;try{kit.wall({width:2,height:2,openings:[{x:0,y:1,width:3,height:1}]});}catch{invalidOpeningRejected=true;}
  await kit.ready;kit.optimize();kit.root.updateMatrixWorld(true);
  const measure=o=>new THREE.Box3().setFromObject(o),height=o=>measure(o).getSize(new THREE.Vector3()).y;
  const sizes=[height(a),height(b)],before=measure(label).getCenter(new THREE.Vector3());holder.position.x+=3;kit.root.updateMatrixWorld(true);const after=measure(label).getCenter(new THREE.Vector3());
  const bBefore=measure(b).getCenter(new THREE.Vector3());a.position.x+=.5;kit.root.updateMatrixWorld(true);const bAfter=measure(b).getCenter(new THREE.Vector3());
  let paletteDisposed=false,textDisposed=false;const listener=()=>paletteDisposed=true;__roomStudy.materials.oak.addEventListener('dispose',listener);const plaqueMaterial=label.getObjectByName('plaque-text').material;plaqueMaterial[4].addEventListener('dispose',()=>textDisposed=true);kit.dispose();__roomStudy.materials.oak.removeEventListener('dispose',listener);
  return {roomChairs,sizes,parentMovement:after.x-before.x,independent:bBefore.distanceTo(bAfter)<.00001,paletteDisposed,textDisposed,labelsDetached:label.parent===null,apertureClear,wallSolid,invalidOpeningRejected};
 });
 assert.equal(reuse.roomChairs.length,3);for(const chair of reuse.roomChairs){assert.ok(chair.height>=1&&chair.height<1.2);assert.ok(chair.floorError<.001);assert.ok(chair.meshes>0);}
 assert.ok(Math.abs(reuse.sizes[0]-.9)<.0001&&Math.abs(reuse.sizes[1]-1.3)<.0001);assert.ok(Math.abs(reuse.parentMovement-3)<.0001);assert.ok(reuse.independent&&reuse.textDisposed&&reuse.labelsDetached&&!reuse.paletteDisposed);
 assert.ok(reuse.apertureClear&&reuse.wallSolid&&reuse.invalidOpeningRejected,'Transformed walls have real, bounded openings');
 assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binaryRequests,[]);
 await writeFile(`${output}/verification.json`,JSON.stringify({passed:true,overview,focused,prototypes,stableFrames:hashes,reuse,errors,downloads,binaryRequests},null,2));console.log('PASS: nine clear plaques, stable pixels, clickable product labels, orbit, grounded chairs, independent variants, transformed-parent reuse, cleanup and no binary downloads.');
}finally{await browser.close();}
