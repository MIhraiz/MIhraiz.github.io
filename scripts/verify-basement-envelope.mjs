import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const check=process.argv.includes('--check'),dir='test-results/basement-envelope';await mkdir(dir,{recursive:true});
const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const p=await b.newPage({viewport:{width:1280,height:800},acceptDownloads:false,reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('download',d=>errors.push(d.suggestedFilename()));p.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
 await p.goto('http://127.0.0.1:5174/house-study/?audit=1');await p.waitForSelector('body[data-ready=true]');
 const result=await p.evaluate(async()=>{const T=await import('/node_modules/three/build/three.module.js'),w=__roomStudy,root=w.scene.getObjectByName('shared-basement-workshop'),B=w.plan.basement.floorY,C=w.plan.basement.ceilingY,meshes=[];root.updateWorldMatrix(true,true);root.traverse(o=>{if(o.isMesh)meshes.push(o);});const leaks=[];let probes=0;
  for(const origin of [[0,-1.65,2],[2.6,-1.5,3.5],[-2.7,-1.5,1]])for(const y of [B+.001,B+.005,B+.012,C-.001,C-.005])for(let i=0;i<=80;i++){const x=-3.29+i*7.18/80,z=-.65+i*5.29/80;for(const target of [[x,y,4.64],[x,y,-.65],[-3.29,y,z],[3.89,y,z]]){const a=new T.Vector3(...origin),direction=new T.Vector3(...target).sub(a).normalize();probes++;const hit=new T.Raycaster(a,direction,0,20).intersectObjects(meshes,false)[0];if(!hit)leaks.push({origin,target});}}
  return {probes,leaks};});
 await writeFile(`${dir}/${check?'after':'before'}.json`,JSON.stringify(result,null,2));
 for(const [n,name] of [[1.58,'landing'],[1.74,'systems'],[1.90,'products']]){await p.evaluate(n=>scrollTo(0,n/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),n);await p.waitForFunction(n=>Math.abs(+document.body.dataset.progress-n)<.0002,n);await p.screenshot({path:`${dir}/${check?'after':'before'}-${name}.png`});}
 console.log({probes:result.probes,leaks:result.leaks.length,examples:result.leaks.slice(0,5),errors});if(check)assert.deepEqual(result.leaks,[],'Opaque structure must back the room perimeter');assert.deepEqual(errors,[]);
}finally{await b.close();}
