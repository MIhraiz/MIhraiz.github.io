import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/house-study';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1672,height:941},reducedMotion:'reduce',acceptDownloads:false});const errors=[],downloads=[],binaryRequests=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message);});page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text());}});page.on('download',d=>downloads.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/i.test(r.url()))binaryRequests.push(r.url());});
 await page.goto('http://127.0.0.1:4173/house-study/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 const poses=[];
 for(const [p,name] of [[0,'exterior'],[.06,'arrival-wide'],[.10,'arrival-curve'],[.16,'approach'],[.28,'welcome-door'],[.33,'door-opening'],[.40,'threshold'],[.43,'inside-threshold'],[.51,'inner-arch'],[.65,'collection'],[.832,'products'],[1,'prototypes'],[1.10,'mobile-approach'],[1.16,'mobile-threshold'],[1.30,'mobile-workshop'],[1.38,'cellar-entry'],[1.46,'first-flight'],[1.49,'turn-landing'],[1.58,'second-flight'],[1.67,'cellar-arrival'],[1.74,'backend'],[1.90,'full-stack']]){
  await page.evaluate(p=>scrollTo(0,p/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0002,p);await page.screenshot({path:`${dir}/${name}.png`});poses.push(await page.evaluate(()=>({p:+document.body.dataset.progress,camera:__roomStudy.camera.position.toArray(),door:__roomStudy.door.userData.openFraction})));console.log(name);
 }
 await page.setViewportSize({width:390,height:844});for(const [p,name] of [[0,'mobile-exterior'],[.28,'mobile-welcome'],[.65,'mobile-collection'],[1.30,'mobile-workshop-narrow'],[1.74,'backend-narrow'],[1.90,'full-stack-narrow']]){await page.evaluate(p=>scrollTo(0,p/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0003,p);await page.screenshot({path:`${dir}/${name}.png`});}
 const model=await page.evaluate(()=>{let triangles=0,meshes=0;__roomStudy.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);}});return {triangles,meshes};});
 await writeFile(`${dir}/inspection.json`,JSON.stringify({errors,downloads,binaryRequests,poses,model},null,2));console.log(JSON.stringify({errors,downloads,binaryRequests,model}));
}finally{await browser.close();}
