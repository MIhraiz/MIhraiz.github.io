import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const origin=process.env.PREVIEW_URL||'http://127.0.0.1:4174';
const ids=['exterior','welcome','products','mobile','freelance','stairs','backend','games','hearth'];
const folder='test-results/room-tour';
await mkdir(folder,{recursive:true});
const browser=await chromium.launch({headless:true});
const errors=[];
try {
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 page.setDefaultTimeout(20000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(origin+'/cinematic/');
 await page.waitForSelector('body[data-ready=true]');
 const visit=async id=>{
  await page.locator(`#room-nav button[data-room="${id}"]`).click();
  await page.waitForFunction(id=>document.body.dataset.room===id&&document.body.dataset.transitioning==='false',id);
  await page.waitForTimeout(350);
 };
 for(const id of ids){
  await visit(id);
  assert.equal(await page.locator('body').getAttribute('data-image-width'),'3840');
  await page.screenshot({path:`${folder}/desktop-${id}.png`});
  if(!['exterior','stairs'].includes(id)){
   await page.locator('#room-action').click();
   assert.equal(await page.locator('#details').evaluate(d=>d.open),true,`${id} details`);
   assert.ok((await page.locator('#detail-title').textContent()).length>0);
   await page.screenshot({path:`${folder}/detail-${id}.png`});
   await page.keyboard.press('Escape');
  }
  console.log('Checked '+id);
 }
 await visit('products');
 // Point at the actual moving display, then check the hover settles the scene.
 const first=await page.getByRole('button',{name:'Read about Harri Live',exact:true}).boundingBox();
 await page.mouse.move(first.x+first.width/2,first.y+first.height/2);
 for(const name of ['Harri Live','TeamLive','TeamHub','FlashStore.ps','Baraka PoS']){
  await page.getByRole('button',{name:`Read about ${name}`,exact:true}).click();
  assert.equal(await page.locator('#detail-title').textContent(),name);
  await page.keyboard.press('Escape');
 }
 await page.locator('#art-info').click();
 assert.match(await page.locator('#detail-content').textContent(),/upscaled 4K/);
 const art=await page.locator('#detail-content a').first().getAttribute('href');
 assert.equal((await page.request.get(new URL(art,page.url()).href)).status(),200);
 await page.keyboard.press('Escape');
 await page.locator('#index-open').click();assert.equal(await page.locator('.room-card').count(),9);
 await page.locator('.room-card').nth(6).click();
 await page.waitForFunction(()=>document.body.dataset.room==='backend'&&document.body.dataset.transitioning==='false');
 // Sample real rendered layer coverage during forward, reverse and rapid jumps.
 await page.evaluate(()=>{
  window.coverage=[];window.sampleTour=true;
  function sample(){
   const layers=[...document.querySelectorAll('.shot-frame')];
   let transparent=1;
   for(const el of layers){const image=el.querySelector('.room-image');if(image.complete&&image.naturalWidth)transparent*=1-Number(getComputedStyle(el).opacity);}
   window.coverage.push(1-transparent);
   if(window.sampleTour)requestAnimationFrame(sample);
  }sample();
 });
 await visit('welcome');
 await page.locator('#room-nav button[data-room="products"]').click();
 await page.waitForFunction(()=>document.body.dataset.transitioning==='true');
 await page.waitForTimeout(220);await page.screenshot({path:`${folder}/transition-midpoint.png`});
 await page.waitForFunction(()=>document.body.dataset.room==='products'&&document.body.dataset.transitioning==='false');
 await page.evaluate(()=>{for(const id of ['hearth','mobile','games','exterior'])document.querySelector(`#room-nav button[data-room="${id}"]`).click();});
 await page.waitForFunction(()=>document.body.dataset.room==='exterior'&&document.body.dataset.transitioning==='false');
 const coverage=await page.evaluate(()=>{window.sampleTour=false;return Math.min(...window.coverage);});
 assert.ok(coverage>.999,'Decoded artwork covers the stage throughout transitions');
 assert.equal(await page.locator('.shot-frame').count(),1);
 await page.locator('#play').click();await page.waitForFunction(()=>+document.body.dataset.progress>.015);
 await page.locator('#play').click();const paused=await page.evaluate(()=>scrollY);await page.waitForTimeout(200);assert.equal(await page.evaluate(()=>scrollY),paused);
 await page.mouse.wheel(0,900);await page.waitForFunction(()=>+document.body.dataset.progress>.08);
 await page.mouse.wheel(0,-1500);await page.waitForFunction(()=>+document.body.dataset.progress<.005);
 await page.waitForFunction(()=>document.body.dataset.room==='exterior'&&document.body.dataset.transitioning==='false');
 await page.locator('#motion').click();
 assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false');
 await page.setViewportSize({width:390,height:844});
 await page.reload();await page.waitForSelector('body[data-ready=true]');
 await page.locator('#motion').click();
 for(const id of ids){
  await visit(id);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await page.locator('body').getAttribute('data-image-width'),'1920');
  await page.screenshot({path:`${folder}/mobile-${id}.png`});
 }
 for(const viewport of [{width:320,height:568},{width:844,height:390}]){
  await page.setViewportSize(viewport);await visit('welcome');
  const copy=await page.locator('#room-copy').boundingBox();const controls=await page.locator('.tour-controls').boundingBox();
  const action=await page.locator('#room-action').boundingBox();
  assert.ok(copy.y>65,'Room title clears the header');
  assert.ok(action.y+action.height<=controls.y+2||action.x+action.width+12<=controls.x,'Room action clears navigation controls');
  await page.screenshot({path:`${folder}/layout-${viewport.width}x${viewport.height}.png`});
 }
 await page.close();
 const reduced=await browser.newPage({reducedMotion:'reduce'});
 await reduced.goto(origin+'/cinematic/');await reduced.waitForSelector('body[data-ready=true]');
 assert.equal(await reduced.locator('#play').isDisabled(),true);
 await reduced.locator('#room-nav button[data-room="mobile"]').click();
 await reduced.waitForFunction(()=>document.body.dataset.room==='mobile');
 await reduced.close();
 assert.deepEqual(errors,[]);
 await writeFile(`${folder}/results.json`,JSON.stringify({passed:true,rooms:ids,desktop:'1600×1000 / 4K',mobile:['390×844 / 1080p','320×568','844×390'],minimumTransitionImageCoverage:coverage,checks:['room details','product hotspots','room index','4K asset requests','rapid navigation','forward and reverse scroll','playback and pause','reduced motion'],consoleErrors:errors},null,2));
 console.log('PASS: nine rooms, details, product hotspots, 4K files, rapid navigation, scroll, playback, transition coverage, mobile/landscape, reduced motion; no browser errors.');
}finally{await browser.close();}
