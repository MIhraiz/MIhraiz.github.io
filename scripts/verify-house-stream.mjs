import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/house-stream';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},acceptDownloads:false,reducedMotion:'reduce'}),errors=[],downloads=[],binary=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('download',d=>downloads.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/i.test(r.url()))binary.push(r.url());});
 await page.goto('http://127.0.0.1:5173/house-study/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 const visit=async p=>{await page.evaluate(p=>scrollTo(0,p/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0002,p);};
 const geometry=await page.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),{streamLayout,streamCenter}=await import('/house-study/stream-layout.js'),w=__roomStudy,terrain=w.scene.getObjectByName('carved-stream-terrain'),stream=w.components.find(c=>c.userData.component==='stream'),channel=stream.userData.channel,water=stream.getObjectByName('reflective-running-water');w.scene.updateMatrixWorld(true);
  const depths=[];for(let z=-36;z<=42;z+=2){const x=streamCenter(z),hit=new T.Raycaster(new T.Vector3(x,8,z),new T.Vector3(0,-1,0),0,20).intersectObject(terrain)[0];depths.push({z,depth:hit?channel.waterY-hit.point.y:null});}
  const exposedEnds=[],camera=w.camera.clone(),points=[];for(const z of [channel.zStart,channel.zEnd])for(const dx of [-.65,0,.65])points.push(new T.Vector3(streamCenter(z)+dx,channel.waterY,z));
  for(let i=0;i<=60;i++){const p=i/60*.28,pose=w.pose(p);camera.position.copy(pose.position);camera.lookAt(pose.look);camera.updateMatrixWorld(true);for(const point of points){const ndc=point.clone().project(camera);if(Math.abs(ndc.x)>1||Math.abs(ndc.y)>1||ndc.z< -1||ndc.z>1)continue;const distance=camera.position.distanceTo(point),direction=point.clone().sub(camera.position).normalize();const hit=new T.Raycaster(camera.position,direction,0,distance-.15).intersectObjects(w.scene.children,true).find(h=>h.object.isMesh&&h.object!==water);if(!hit)exposedEnds.push({p,point:point.toArray()});}}
  return {channel,depths,exposedEnds,bridgeCenterUnchanged:Math.abs(streamCenter(15)-(-6.05+Math.sin(15*.29)*.80))<1e-9};
 });
 assert.ok(geometry.channel.zStart<=-38&&geometry.channel.zEnd>=44);assert.ok(geometry.bridgeCenterUnchanged);for(const d of geometry.depths)assert.ok(d.depth>.20,`Stream bed submerged at Z ${d.z}: ${d.depth}`);assert.deepEqual(geometry.exposedEnds,[],'Stream ends are outside the opening route view or naturally occluded');
 for(const [p,name] of [[0,'opening'],[.06,'curve'],[.12,'approach'],[.20,'near-door'],[1.30,'mobile-window']]){await visit(p);await page.screenshot({path:`${dir}/${name}.png`});}
 for(const p of [.20,.12,.06,0])await visit(p);
 await page.setViewportSize({width:390,height:844});for(const p of [0,.12]){await visit(p);await page.screenshot({path:`${dir}/narrow-${p}.png`});}
 assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binary,[]);await writeFile(`${dir}/report.json`,JSON.stringify({passed:true,geometry,errors,downloads,binary},null,2));console.log(JSON.stringify({passed:true,range:[geometry.channel.zStart,geometry.channel.zEnd],minimumDepth:Math.min(...geometry.depths.map(d=>d.depth)),exposedEnds:geometry.exposedEnds,errors,downloads,binary}));
}finally{await browser.close();}
