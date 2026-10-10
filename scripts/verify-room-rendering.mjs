import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/edge-rendering';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const errors=[],downloads=[],binaryRequests=[],reports=[];
 for(const scale of [1,1.25]){
  const page=await browser.newPage({viewport:{width:1920,height:1000},deviceScaleFactor:scale,reducedMotion:'reduce',acceptDownloads:false});
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('download',d=>downloads.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))binaryRequests.push(r.url());});
  await page.goto('http://127.0.0.1:5175/room-study/?audit=1');await page.waitForSelector('body[data-ready=true]');await page.locator('button[data-stop="1"]').click();await page.waitForFunction(()=>Math.abs(+document.body.dataset.progress-.52)<.0001);
  const details=await page.evaluate(()=>{const world=__roomStudy;return {render:world.renderInfo(),plaques:world.components.filter(c=>c.userData.component==='nameplate').map(c=>{let meshes=0;c.traverse(m=>{if(m.isMesh)meshes++;});const body=c.getObjectByName('plaque-text');return {text:c.userData.plaque.text,meshes,frontMaterial:!!body.material[4].map};}),restoredShelfFinish:world.components.filter(c=>c.userData.component==='shelf-board').every(c=>c.getObjectByName('shelf-board').material===world.materials.rail)};});
  assert.ok(details.render.samples>=4);assert.deepEqual(details.render.canvas,details.render.composer);assert.deepEqual(details.render.canvas,details.render.ao);assert.ok(details.render.canvas.every(Number.isInteger));assert.ok(details.restoredShelfFinish);for(const p of details.plaques){assert.equal(p.meshes,1);assert.ok(p.frontMaterial);}
  await page.screenshot({path:`${dir}/fixed-room-dpr-${scale}.png`});
  const p=await page.evaluate(async()=>{const T=await import('/node_modules/three/build/three.module.js'),root=__roomStudy.components.find(c=>c.userData.plaque?.text==='Harri Live'),v=root.getWorldPosition(new T.Vector3()).project(__roomStudy.camera);return {x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2};});
  await page.screenshot({path:`${dir}/fixed-detail-dpr-${scale}.png`,clip:{x:Math.floor(p.x-160),y:Math.floor(p.y-60),width:450,height:110}});
  await page.locator('#inspect').click();await page.mouse.move(820,420);await page.mouse.down();await page.mouse.move(1060,450,{steps:16});await page.mouse.up();await page.waitForTimeout(500);await page.screenshot({path:`${dir}/fixed-orbit-dpr-${scale}.png`});await page.locator('#inspect').click();await page.waitForTimeout(800);
  if(scale===1){
   // A single slanted solid isolates raster edge coverage from textures or joins.
   await page.evaluate(async()=>{const T=await import('/node_modules/three/build/three.module.js'),world=__roomStudy;world.scene.children.forEach(c=>c.visible=false);world.scene.background=new T.Color(0);const solid=new T.Mesh(new T.BoxGeometry(1.8,.6,.08),new T.MeshBasicMaterial({color:0xffffff}));solid.position.set(1.8,1.85,0);solid.rotation.set(.02,-.18,.12);world.scene.add(solid);});
   await page.addStyleTag({content:'body > :not(#scene){visibility:hidden!important}'});
   for(const mode of ['original','production']){await page.evaluate(mode=>{__roomStudy.renderMode(mode);__roomStudy.setOcclusionEnabled(false);},mode);await page.waitForTimeout(250);await page.screenshot({path:`${dir}/coverage-${mode}.png`});}
  }
  reports.push({deviceScaleFactor:scale,...details});await page.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binaryRequests,[]);await writeFile(`${dir}/verification.json`,JSON.stringify({passed:true,reports,errors,downloads,binaryRequests},null,2));console.log('PASS: multisampled offscreen rendering, matching pixel grids at 100% and 125%, single-solid nameplates, restored wood finish, orbit and no downloads.');
}finally{await browser.close();}
