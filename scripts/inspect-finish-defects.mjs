import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('test-results/finish-defects',{recursive:true});
const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const p=await b.newPage({viewport:{width:1100,height:720},reducedMotion:'reduce',acceptDownloads:false});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('download',d=>errors.push(d.suggestedFilename()));p.on('request',r=>{if(/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
 await p.goto('http://127.0.0.1:5175/house-study/?audit=1'+(process.env.UNBATCHED==='1'?'&unbatched=1':''));await p.waitForSelector('body[data-ready=true]',{timeout:90000});
 const report=await p.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),w=__roomStudy,meshes=[];w.scene.updateMatrixWorld(true);w.scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)meshes.push(o);});
  function cast(pos,dir,far=3){return new T.Raycaster(new T.Vector3(...pos),new T.Vector3(...dir),0,far).intersectObjects(meshes,false).slice(0,4).map(h=>{const a=[];for(let o=h.object;o;o=o.parent)a.push(o.name||o.userData.component||o.type);return {at:h.point.toArray(),part:a,material:h.object.material.name};});}
  const east=[];for(const z of [-.3,.2,1,2,3,4.7,5.6])east.push({z,hits:cast([3.8,6,z],[1,0,0],1)});
  const north=[];for(const x of [-1.4,-.8,0,.3,.65,1,1.3,1.6,2.5,3.8])north.push({x,hits:cast([x,1.8,-.4],[0,0,-1],1)});
  const ceiling=[];for(const x of [-4.6,-3.7,-3.5,-2.7,-1.3,0,2,4])for(const z of [-1.5,-.85,-.7,0,3,5.6,5.95])ceiling.push({x,z,hits:cast([x,7.5,z],[0,1,0],1)});
  return {east,north,ceiling};
 });await writeFile('test-results/finish-defects/probes.json',JSON.stringify(report,null,2));
 for(const [progress,name,pos,look] of [[.832,'upper-ceiling-direct',[-1,5.7,1.8],[-3,7.7,.8]],[2.14,'corner-direct',[1.8,1.7,1.5],[-1.3,1,-2.4]],[2.60,'cellar-portal-direct',[.8,-1.5,-2.3],[.65,-1.6,-.77]],[2.85,'cellar-reverse-direct',[.5,-1.5,.7],[.65,-1.5,-.77]],[2.60,'under-stair-direct',[2.1,-1.6,-2.1],[2.1,-1.6,-.77]]]){
  await p.evaluate(v=>scrollTo(0,v/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),progress);await p.waitForFunction(v=>Math.abs(+document.body.dataset.progress-v)<.0004,progress);
  await p.locator('#details-open').click();await p.evaluate(({pos,look})=>{document.querySelector('#details').style.visibility='hidden';__roomStudy.camera.position.set(...pos);__roomStudy.camera.lookAt(...look);__roomStudy.camera.updateMatrixWorld(true);},{pos,look});await p.waitForTimeout(400);await p.screenshot({path:`test-results/finish-defects/${name}.png`,timeout:60000});await p.evaluate(()=>{const d=document.querySelector('#details');d.close();d.style.visibility='';});
 }
 console.log(JSON.stringify({errors,east:report.east.map(o=>({z:o.z,first:o.hits[0]})),ceilingGaps:report.ceiling.filter(o=>!o.hits.length)},null,2));
}finally{await b.close();}
