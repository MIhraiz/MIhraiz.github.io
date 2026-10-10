import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chapters,route} from '../3d/journey.js';
await mkdir('test-results',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
const origin=process.env.PREVIEW_URL||'http://127.0.0.1:5175';
try{
 const page=await browser.newPage({viewport:{width:1440,height:960},acceptDownloads:false});page.setDefaultTimeout(20000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`${origin}/3d/`,{waitUntil:'domcontentloaded'});await page.waitForSelector('#viewport[data-ready=true]');await page.waitForSelector('#viewport[data-assets-ready=true]');
 for(const chapter of chapters){
  const p=chapter.progress;
  await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);
  await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#viewport').dataset.progress)-p)<.0002,p);
  assert.equal(await page.locator('body').getAttribute('data-chapter'),chapter.id);
  assert.equal(await page.locator('dialog').evaluate(d=>d.open),false,'Walking does not open modals');
  const camera=(await page.locator('#viewport').getAttribute('data-camera')).split(',').map(Number);
  if(['backend','contact'].includes(chapter.id))assert.ok(Math.abs(camera[1]-5.1)<.01);
  if(chapter.id==='games')assert.ok(Math.abs(camera[1]-5.15)<.01);
  if(['welcome','entry','mobile','freelance'].includes(chapter.id))assert.ok(Math.abs(camera[1]-1.6)<.01);
  if(chapter.id==='stairs')assert.ok(camera[1]>2.5&&camera[1]<4.5);
  if(p>.1)assert.ok(Number(await page.locator('#viewport').getAttribute('data-door'))< -1.5);
  if(['outside','welcome','entry','backend','stairs'].includes(chapter.id))await page.screenshot({path:`test-results/cabin-${chapter.id}.png`});
  if(chapter.id==='welcome'){await page.mouse.click(820,430);assert.match(await page.locator('#detail-title').textContent(),/generalist/i);await page.keyboard.press('Escape');}
  if(chapter.id==='entry'){
   for(const [x,y,name] of [[275,375,'Harri Live'],[750,650,'Baraka PoS']]){await page.mouse.click(x,y);await page.waitForFunction(()=>document.querySelector('#details').open);assert.equal(await page.locator('#detail-title').textContent(),name);await page.keyboard.press('Escape');}
  }
  if(chapter.detail){await page.locator('#chapter-action').click();assert.equal(await page.locator('dialog').evaluate(d=>d.open),true);if(chapter.id==='welcome')assert.match(await page.locator('#detail-title').textContent(),/generalist/i);
   await page.keyboard.press('Escape');assert.ok(Math.abs(Number(await page.locator('#viewport').getAttribute('data-progress'))-p)<.0002);
  }
  console.log(`PASS ${chapter.id}: room, height, navigation and details`);
 }
 // Native scrolling and the stable viewing interval remain usable.
 await page.locator('#journey-nav [data-go=mobile]').click();await page.waitForFunction(()=>Math.abs(Number(document.querySelector('#viewport').dataset.progress)-.36)<.0002);
 await page.mouse.move(1100,420);await page.mouse.wheel(0,400);await page.waitForFunction(()=>Number(document.querySelector('#viewport').dataset.progress)>.40);
 await page.mouse.wheel(0,-400);await page.waitForFunction(()=>Number(document.querySelector('#viewport').dataset.progress)<.38);
 const positions=[];for(const p of [.351,.365]){await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#viewport').dataset.progress)-p)<.0002,p);positions.push(await page.locator('#viewport').getAttribute('data-camera'));}assert.equal(positions[0],positions[1]);
 await page.setViewportSize({width:390,height:844});await page.locator('#journey-nav [data-go=entry]').click();await page.waitForFunction(()=>Math.abs(Number(document.querySelector('#viewport').dataset.progress)-.23)<.0002);await page.screenshot({path:'test-results/cabin-mobile.png'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);await page.close();
 const reduced=await browser.newPage({reducedMotion:'reduce'});await reduced.goto(`${origin}/3d/`,{waitUntil:'domcontentloaded'});await reduced.waitForSelector('#viewport[data-ready=true]');assert.equal(await reduced.locator('#motion').getAttribute('aria-pressed'),'true');await reduced.locator('#journey-nav [data-go=games]').click();await reduced.waitForFunction(()=>document.body.dataset.chapter==='games');await reduced.close();
 const fallback=await browser.newPage();await fallback.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.startsWith('webgl')?null:orig.call(this,type,...args);};});await fallback.goto(`${origin}/3d/`);await fallback.locator('#fallback').waitFor({state:'visible'});await fallback.close();
 console.log('PASS: square-grid tour, welcome-first flow, local product assets, details, reverse scrolling, viewing pauses, mobile, reduced motion and WebGL fallback.');
}finally{await browser.close();}
