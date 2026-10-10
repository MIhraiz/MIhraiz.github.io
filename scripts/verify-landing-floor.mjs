import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const check=process.argv.includes('--check'),dir='test-results/landing-floor';await mkdir(dir,{recursive:true});
const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const p=await b.newPage({viewport:{width:1280,height:800},acceptDownloads:false,reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('download',d=>errors.push(d.suggestedFilename()));p.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
 await p.goto('http://127.0.0.1:5175/house-study/?audit=1');await p.waitForSelector('body[data-ready=true]');
 const report=await p.evaluate(async()=>{const T=await import('/node_modules/three/build/three.module.js'),w=__roomStudy,F=w.plan.floorY,meshes=[];for(const name of ['mobile-workshop','shared-basement-workshop'])w.scene.getObjectByName(name).traverse(o=>{if(o.isMesh)meshes.push(o);});w.scene.updateMatrixWorld(true);const samples=[];
  for(const x of [1.145,1.164,1.166,1.19,1.25,1.32,1.349,1.351,1.45])for(const z of [-2.12,-2.02,-1.80,-1.45,-1.10,-.95]){const hit=new T.Raycaster(new T.Vector3(x,F+.10,z),new T.Vector3(0,-1,0),0,4).intersectObjects(meshes,false)[0];samples.push({x,z,height:hit?.point.y??null,covered:!!hit&&Math.abs(hit.point.y-F)<.004});}
  const openings=[1.60,2.20,2.90].map(x=>{const h=new T.Raycaster(new T.Vector3(x,F+.10,w.plan.basement.stair.firstZ),new T.Vector3(0,-1,0),0,4).intersectObjects(meshes,false)[0];return {x,open:!!h&&h.point.y<F-.12};});
  const collisions=[];for(let i=0;i<=60;i++){const n=1.33+i*.005,origin=w.pose(n).position;for(const d of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const h=new T.Raycaster(origin,new T.Vector3(...d),0,.12).intersectObjects(meshes,false)[0];if(h)collisions.push({p:n,name:h.object.name,distance:h.distance});}}
  return {samples,missing:samples.filter(s=>!s.covered),openings,collisions};});
 await writeFile(`${dir}/${check?'after':'before'}.json`,JSON.stringify(report,null,2));
 await p.evaluate(()=>scrollTo(0,1.365/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)));await p.waitForFunction(()=>Math.abs(+document.body.dataset.progress-1.365)<.0002);await p.locator('#inspect').click();await p.mouse.move(640,400);await p.mouse.down();await p.mouse.move(745,455,{steps:18});await p.mouse.up();await p.waitForTimeout(750);await p.screenshot({path:`${dir}/${check?'after':'before'}-desktop.png`});
 await p.locator('#inspect').click();await p.waitForTimeout(750);await p.setViewportSize({width:390,height:844});await p.screenshot({path:`${dir}/${check?'after':'before'}-narrow.png`});
 console.log({samples:report.samples.length,missing:report.missing.length,openings:report.openings,collisions:report.collisions,errors});if(check){assert.deepEqual(report.missing,[],'The gaming landing joins the mobile floor at the same height');assert.ok(report.openings.every(s=>s.open),'The descending flight stays open');assert.deepEqual(report.collisions,[],'Camera clears the revised landing through the stair route');}assert.deepEqual(errors,[]);
}finally{await b.close();}
