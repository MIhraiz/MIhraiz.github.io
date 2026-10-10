import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {journeyPose} from '../cinematic/film.js';
await mkdir('test-results/cinematic',{recursive:true});
const browser=await chromium.launch({headless:true});
const origin=(process.env.PREVIEW_URL||'http://127.0.0.1:4175')+'/cinematic/arrival.html';
try{
 const page=await browser.newPage({viewport:{width:1440,height:960}});page.setDefaultTimeout(20000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(origin);await page.waitForSelector('body[data-ready=true]');
 for(const [p,name] of [[0,'arrival'],[.20,'approach'],[.34,'door-closed'],[.43,'door-opening'],[.54,'threshold'],[.65,'door-open'],[.84,'crossing'],[.91,'through-door'],[1,'interior']]){
  await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);
  await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0004,p);
  await page.waitForFunction(()=>document.body.dataset.transitioning==='false');
  await page.screenshot({path:`test-results/cinematic/${name}.png`});
  console.log(`Rendered ${name}`);
 }
 let previous=journeyPose(0,1.5);
 for(let i=1;i<=1000;i++){
  const pose=journeyPose(i/1000,1.5);
  assert.ok(pose.z<=previous.z+.000001,'Camera advances continuously');
  assert.ok(Math.abs(pose.z-previous.z)<.01,'No depth jump between former shots');
  assert.ok(pose.doorAngle>=previous.doorAngle,'Door opens progressively');
  previous=pose;
 }
 assert.equal(journeyPose(0,1.5).doorAngle,0);
 assert.ok(journeyPose(.65,1.5).doorAngle>1.4);
 assert.ok(journeyPose(1,1.5).z<0,'Camera actually crosses the facade plane');
 await page.locator('#story-action').click();assert.equal(await page.locator('dialog').evaluate(d=>d.open),true);assert.match(await page.locator('#detail-title').textContent(),/generalist/i);await page.keyboard.press('Escape');
 const location=await page.evaluate(()=>scrollY);await page.locator('#study-info').click();assert.match(await page.locator('#detail-content').textContent(),/three art-directed images/);await page.locator('#close').click();assert.equal(await page.evaluate(()=>scrollY),location);
 await page.locator('button[data-shot="0"]').click();await page.waitForFunction(()=>+document.body.dataset.progress<.001);
 assert.ok(Number(await page.locator('#film').getAttribute('data-door-angle'))<.001,'Returning outside closes the same door');
 await page.locator('#play').click();await page.waitForFunction(()=>+document.body.dataset.progress>.025);await page.locator('#play').click();const paused=await page.evaluate(()=>scrollY);await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>scrollY),paused);
 await page.locator('#motion').click();assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false');
 await page.setViewportSize({width:390,height:844});
 for(const [shot,name] of [[0,'arrival'],[1,'threshold'],[2,'interior']]){
  await page.locator(`button[data-shot="${shot}"]`).click();await page.waitForFunction(s=>+document.body.dataset.shot===s,shot);await page.waitForFunction(()=>document.body.dataset.transitioning==='false');await page.screenshot({path:`test-results/cinematic/mobile-${name}.png`});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 assert.deepEqual(errors,[]);await page.close();
 const reduced=await browser.newPage({reducedMotion:'reduce'});await reduced.goto(origin);await reduced.waitForSelector('body[data-ready=true]');assert.equal(await reduced.locator('#motion').getAttribute('aria-pressed'),'false');assert.equal(await reduced.locator('#play').isDisabled(),true);await reduced.close();
 const fallback=await browser.newPage();await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.startsWith('webgl')?null:get.call(this,type,...args);};});await fallback.goto(origin);await fallback.locator('#render-fallback').waitFor({state:'visible'});await fallback.locator('button[data-shot="2"]').click();await fallback.waitForFunction(()=>document.querySelector('#poster').dataset.shot==='2');await fallback.close();
 console.log('PASS: continuous camera, progressive hinged door, reverse closing, scrolling, playback/pause, dialogs, mobile layout, reduced motion and fallback. No main-page console errors.');
}finally{await browser.close();}
