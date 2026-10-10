import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const p=await b.newPage({viewport:{width:1100,height:720},reducedMotion:'reduce',acceptDownloads:false}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('download',d=>errors.push(d.suggestedFilename()));p.on('request',r=>{if(/^http/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))errors.push(r.url());});
 await p.goto('http://127.0.0.1:5175/house-study/?audit=1&unbatched=1');await p.waitForSelector('body[data-ready=true]',{timeout:90000});
 const report=await p.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),w=__roomStudy,meshes=[];w.scene.updateMatrixWorld(true);w.scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)meshes.push(o);});
  const ray=(pos,dir,far=2)=>new T.Raycaster(new T.Vector3(...pos),new T.Vector3(...dir),0,far).intersectObjects(meshes,false);
  const part=o=>{const a=[];for(;o;o=o.parent)a.push(o.name||o.type);return a.join('/');};
  const ceiling=[];for(const x of [-4.6,-3.7,-3.5,-2.7,-1.3])for(const z of [-1.4,0,2,4.8]){const h=ray([x,7.55,z],[0,1,0],.5)[0];if(!h||Math.abs(h.point.y-7.79)>.002)ceiling.push({x,z,top:h?.point.y,part:h&&part(h.object)});}
  const coverings=[];for(const [name,origin,dir] of [['published-side',[3.8,6,1],[1,0,0]],['workshop-left',[2.5,1.8,-.4],[0,0,-1]],['cellar-under-flight',[2,-1.7,-1.1],[0,0,1]],['cellar-west',[.3,-1.7,-2.8],[-1,0,0]]]){const h=ray(origin,dir,.5)[0];let o=h?.object;while(o&&!o.userData.covering)o=o.parent;if(!o?.userData.covering.pattern)coverings.push({name,part:h&&part(h.object)});}
  const doorway=[];for(const [floor,spring] of [[w.plan.floorY,2.04],[w.plan.basement.floorY,1.82]])for(const zdir of [-1,1])for(let angle=0;angle<=Math.PI;angle+=Math.PI/32){const x=.65+.625*Math.cos(angle),y=floor+spring+.625*Math.sin(angle),h=ray([x,y,-.77-zdir*.35],[0,0,zdir],.7)[0];if(h)doorway.push({floor,x,y,part:part(h.object)});}
  const floorDuplicates=[];for(const level of [w.plan.floorY,w.plan.basement.floorY])for(let x=-1.25;x<4.5;x+=.115)for(let z=-4.65;z<-.55;z+=.137){const hits=ray([x,level+.01,z],[0,-1,0],.04).filter(h=>Math.abs(h.point.y-level)<.0002);if(new Set(hits.map(h=>h.object.id)).size>1)floorDuplicates.push({x,z,level,parts:hits.map(h=>part(h.object))});}
  return {ceiling,coverings,doorway,floorDuplicates};
 });await mkdir('test-results/finish-defects',{recursive:true});await writeFile('test-results/finish-defects/continuity.json',JSON.stringify(report,null,2));console.log(Object.fromEntries(Object.entries(report).map(([k,v])=>[k,v.length])));assert.deepEqual(errors,[]);for(const [name,failures] of Object.entries(report))assert.deepEqual(failures,[],name);
}finally{await b.close();}
