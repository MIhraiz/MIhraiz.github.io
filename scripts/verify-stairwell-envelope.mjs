import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const check=process.argv.includes('--check'),dir='test-results/stairwell-envelope';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:false,reducedMotion:'reduce'}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('download',d=>errors.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
 await page.goto('http://127.0.0.1:5175/house-study/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 const report=await page.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),w=__roomStudy,S=w.plan.basement.stair,B=w.plan.basement.floorY,F=w.plan.floorY,meshes=[];w.scene.updateMatrixWorld(true);for(const name of ['shared-basement-workshop','mobile-workshop'])w.scene.getObjectByName(name).traverse(o=>{if(o.isMesh)meshes.push(o);});
  const leaks=[];let probes=0;
  const probe=(origin,target,kind)=>{probes++;const o=new T.Vector3(...origin),d=new T.Vector3(...target).sub(o).normalize(),hit=new T.Raycaster(o,d,0,20).intersectObjects(meshes,false)[0];if(!hit)leaks.push({origin,target,kind});};
  for(const p of [1.40,1.46,1.49,1.525,1.58,1.62]){
   const origin=w.pose(p).position.toArray();
   for(const y of [B+.0005,B+.0015,B+.006,F-.006])for(let i=0;i<=100;i++){
    const x=S.left+.09+i*(S.right-S.left-.18)/100,z=S.back+.09+i*(S.front-S.back-.18)/100;
    for(const target of [[x,y,S.back+.09],[x,y,S.front-.09],[S.left+.09,y,z],[S.right-.09,y,z]])probe(origin,target,'perimeter');
   }
   for(const [flightX,z,sign,startY] of [[S.startX,S.firstZ,1,F],[S.endX,S.secondZ,-1,F-S.flightDrop]])for(let i=0;i<S.steps;i++)for(const side of [-1,1])for(const dz of [-.005,0,.005]){
    const x=flightX+sign*(i+.5)*2.30/S.steps,y=startY-(i+1)*S.flightDrop/S.steps;
    probe(origin,[x,y+.0005,z+side*(S.width/2+dz)],'tread-edge');
   }
  }
  return {probes,leaks};
 });
 await writeFile(`${dir}/${check?'after':'before'}.json`,JSON.stringify(report,null,2));
 const visit=async p=>{await page.evaluate(p=>scrollTo(0,p/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0002,p);};
 for(const n of [1.40,1.46,1.49,1.525,1.58,1.62]){await visit(n);await page.screenshot({path:`${dir}/${check?'after':'before'}-${n}.png`});}
 for(const n of [1.58,1.525,1.49,1.46,1.40])await visit(n);
 await page.setViewportSize({width:390,height:844});for(const n of [1.46,1.49,1.58]){await visit(n);await page.screenshot({path:`${dir}/${check?'after':'before'}-narrow-${n}.png`});}
 console.log({probes:report.probes,leaks:report.leaks.length,examples:report.leaks.slice(0,4),errors});assert.deepEqual(errors,[]);if(check)assert.deepEqual(report.leaks,[],'Stairwell perimeter and tread-edge rays must meet solid geometry');
}finally{await browser.close();}
