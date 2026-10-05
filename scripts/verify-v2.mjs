import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/cinematic-v2';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
const origin=process.env.PREVIEW_URL||'http://127.0.0.1:4174';
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce',acceptDownloads:false});page.setDefaultTimeout(60000);
 const downloads=[],binaryRequests=[];page.on('download',d=>downloads.push(d.suggestedFilename()));
 page.on('request',request=>{if(/^https?:/i.test(request.url())&&/\.bin(?:\?|$)/i.test(request.url()))binaryRequests.push(request.url());});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(origin+'/cinematic-v2/?audit=1');console.log('V2 document loaded');await page.waitForSelector('#viewport[data-ready=true]',{timeout:120000});console.log('V2 renderer ready');
 await page.locator('#quality').click();
 const visit=async(p,name)=>{await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.querySelector('#viewport').dataset.progress-p)<.0002,p);await page.waitForTimeout(150);if(name)await page.screenshot({path:`${dir}/verified-${name}.png`});};
 let angles=[];
 for(const p of [.045,.06,.077,.095]){await visit(p);await page.waitForTimeout(450);angles.push(Math.abs(+(await page.locator('#viewport').getAttribute('data-door'))));console.log('Door step',p);}
 assert.ok(angles[0]<angles[1]&&angles[1]<angles[2]&&angles[2]<angles[3],'One hinged mesh opens progressively');
 await page.screenshot({path:`${dir}/door-open.png`});
 for(const [p,name] of [[0,'outside'],[.13,'welcome'],[.23,'products'],[.36,'mobile'],[.49,'fullstack'],[.615,'stairs'],[.74,'backend'],[.87,'games'],[1,'hearth']]){
  await visit(p,name);
  if(!['outside','stairs'].includes(name)){const camera=await page.locator('#viewport').getAttribute('data-camera');await page.locator('#chapter-action').click();assert.ok(await page.locator('#detail-title').textContent());await page.keyboard.press('Escape');assert.equal(await page.locator('#viewport').getAttribute('data-camera'),camera);}
  console.log('V2 checked '+name);
 }
 const audit=await page.evaluate(()=>__v2.audit());assert.deepEqual(audit.collisions,[]);assert.deepEqual(audit.failures,[]);assert.ok(audit.meshes>50&&audit.triangles>100000);
 await visit(.23);
 const point=await page.evaluate(()=>{let object;__v2.scene.traverse(m=>{if(!object&&m.isMesh&&m.userData.detail==='product:teamlive')object=m;});const p=object.getWorldPosition(__v2.camera.position.clone()).project(__v2.camera);return {x:(p.x+1)/2*innerWidth,y:(1-p.y)/2*innerHeight};});
 await page.mouse.click(point.x,point.y);await page.locator('#details[open]').waitFor();assert.match(await page.locator('#detail-title').textContent(),/TeamLive/);await page.keyboard.press('Escape');
 // Exploration moves the same camera. Drag changes its rotation, not an image crop.
 await page.locator('#explore').click();await page.waitForTimeout(1500);
 const before=await page.evaluate(()=>__v2.camera.position.toArray());
 await page.keyboard.down('KeyD');await page.waitForTimeout(2200);await page.keyboard.up('KeyD');
 const after=await page.evaluate(()=>__v2.camera.position.toArray());assert.ok(Math.hypot(after[0]-before[0],after[2]-before[2])>.07,'WASD translates camera');
 const rotation=await page.evaluate(()=>__v2.camera.quaternion.toArray());await page.mouse.move(600,360);await page.mouse.down();await page.mouse.move(770,375,{steps:8});await page.mouse.up();await page.waitForTimeout(200);assert.notDeepEqual(await page.evaluate(()=>__v2.camera.quaternion.toArray()),rotation);
 await page.screenshot({path:`${dir}/exploration.png`});
 await page.locator('#explore').click();await page.waitForFunction(()=>document.querySelector('#explore').getAttribute('aria-pressed')==='false');await page.waitForTimeout(2000);
 assert.equal(await page.locator('#export-model').count(),0,'The viewing page has no model-download action');
 await page.setViewportSize({width:390,height:844});await visit(.36,'phone-mobile');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('#chapter-action').click();await page.screenshot({path:`${dir}/phone-details.png`});await page.keyboard.press('Escape');
 await page.setViewportSize({width:844,height:390});await visit(.13,'landscape-welcome');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binaryRequests,[]);await writeFile(`${dir}/verification.json`,JSON.stringify({passed:true,audit,angles,downloads,binaryRequests,errors},null,2));console.log('PASS: real geometry, continuous route, door, nine rooms, modals, picking, exploration, mobile and landscape; no downloads or .bin requests.');
}finally{await browser.close();}
