// Guards the 2026-11-24 review fixes: plaque proportions, numbering, stair gaze, draw budget, cellar finish.
import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {plan,journey} from '../3d/house/layout.js';
import {createArrivalPose} from '../3d/house/camera-path.js';
const pose=createArrivalPose(journey),pitch=p=>{const {position,look}=pose(p),d=look.clone().sub(position);return -Math.atan2(d.y,Math.hypot(d.x,d.z))*180/Math.PI;};
let steepest=0;for(const {from,to} of [plan.upperDescent,plan.cellarDescent])for(let p=from;p<=to;p+=.005)steepest=Math.max(steepest,pitch(p));
assert.ok(steepest<33,`Stair gaze must not tip over the rail: ${steepest.toFixed(1)} degrees`);
const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const page=await b.newPage({viewport,reducedMotion:'reduce',acceptDownloads:false}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('download',d=>errors.push(d.suggestedFilename()));page.on('request',r=>{if(/^http/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
  await page.goto('http://127.0.0.1:5175/3d/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
  const scene=await page.evaluate(()=>{const plaques=[],stone=[];__portfolio3d.scene.traverse(o=>{if(o.userData.plaque)plaques.push(o.userData.plaque);if(o.userData.covering?.pattern==='stone')stone.push(1);});return {plaques,stone:stone.length};});
  assert.ok(scene.plaques.length>20);for(const p of scene.plaques){assert.ok(Math.abs(p.canvasWidth/p.canvasHeight/(p.width/p.height)-1)<.02,`Stretched plaque: ${p.text}`);assert.ok(p.fontFraction>.15,`Unwritten plaque: ${p.text}`);}
  assert.ok(scene.stone>=7,'Cellar walls are stone');
  const axis=await page.evaluate(()=>{const P=__portfolio3d,at=o=>{o.updateWorldMatrix(true,false);return o.matrixWorld.elements[12];},sign=[];P.scene.traverse(o=>{if(o.userData.plaque?.text==='Still a gamer at heart'){sign.push(at(o));}});return [at(P.components.find(o=>o.userData.component==='workstation')),at(P.components.find(o=>o.userData.artwork?.title==='Java Duke and Star7')),P.pose(P.plan.stops.gaming).position.x,...sign];});
  assert.ok(axis.length>=4);for(const x of axis)assert.ok(Math.abs(x-plan.gamingAxisX)<.005,`Gaming wall off axis: ${axis}`);
  const stops=[0,...Object.values(plan.stops)];
  for(const [i,p] of stops.entries()){
   await page.evaluate(p=>scrollTo(0,p/__portfolio3d.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0003,p);await page.waitForTimeout(700);
   const r=await page.evaluate(async()=>{const P=WebGL2RenderingContext.prototype,undo=[];let t=0,n=0;for(const [k,c,m] of [['drawElements',1],['drawArrays',2],['drawElementsInstanced',1,4],['drawArraysInstanced',2,3]]){const f=P[k];P[k]=function(...a){t+=a[c]/3*(m?a[m]:1);return f.apply(this,a);};undo.push(()=>P[k]=f);}await new Promise(d=>{const f=()=>++n<11?requestAnimationFrame(f):d();requestAnimationFrame(f);});undo.forEach(u=>u());return {millions:t/10/1e6,kicker:document.querySelector('#kicker').textContent,nav:document.querySelector('nav [aria-current=step] span').textContent};});
   if(i)assert.ok(r.kicker.startsWith(r.nav+' / '),`${r.kicker} must match navigation ${r.nav}`);
   const budget=viewport.width>900?4.2:2.6;assert.ok(r.millions<budget,`Stop ${p} draws ${r.millions.toFixed(2)}M triangles at ${viewport.width}px; budget ${budget}M`);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 // Normal motion: revealing a floor must not stall the descent.
 const page=await b.newPage({viewport:{width:1440,height:900},acceptDownloads:false});await page.goto('http://127.0.0.1:5175/3d/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 const worst=await page.evaluate(async()=>{const max=document.documentElement.scrollHeight-innerHeight,end=__portfolio3d.endProgress;scrollTo(0,2.1/end*max);await new Promise(r=>setTimeout(r,2500));let last=performance.now(),worst=0;const start=last;await new Promise(done=>{const f=()=>{const now=performance.now();worst=Math.max(worst,now-last);last=now;const t=Math.min(1,(now-start)/6000);scrollTo(0,(2.1+(end-2.1)*t)/end*max);t<1?requestAnimationFrame(f):done();};requestAnimationFrame(f);});return worst;});
 assert.ok(worst<400,`Cellar descent stalled for ${worst.toFixed(0)} ms`);
 console.log(`PASS: plaque proportions, matching numbers, stone cellar, gaze within ${steepest.toFixed(1)} degrees and draw budgets`);
}finally{await b.close();}
