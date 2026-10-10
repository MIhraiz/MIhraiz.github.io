import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const folder='test-results/coplanar';await mkdir(folder,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
let triangles;const errors=[],downloads=[],binaryRequests=[];
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},acceptDownloads:false,reducedMotion:'reduce'});
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 page.on('download',download=>downloads.push(download.suggestedFilename()));page.on('request',request=>{if(/^https?:/.test(request.url())&&/\.bin(?:\?|$)/i.test(request.url()))binaryRequests.push(request.url());});
 await page.goto('http://127.0.0.1:5175/room-study/?audit=1&unbatched=1');await page.waitForSelector('body[data-ready=true]');
 triangles=await page.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),records=[],world=__roomStudy;world.scene.updateMatrixWorld(true);
  world.scene.traverse(mesh=>{
   if(!mesh.isMesh||!mesh.visible||mesh.isInstancedMesh)return;
   const materials=Array.isArray(mesh.material)?mesh.material:[mesh.material];if(materials.every(m=>m.transparent))return;
   // Scanned furniture is unchanged. Focus on the assembled room and components.
   for(let p=mesh;p;p=p.parent)if(['chair','model-asset'].includes(p.userData.component))return;
   const geo=mesh.geometry,pos=geo.attributes.position,normals=geo.attributes.normal,index=geo.index;
   if(!normals)return;const normalMatrix=new T.Matrix3().getNormalMatrix(mesh.matrixWorld);
   const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3(),n0=new T.Vector3(),n1=new T.Vector3(),n2=new T.Vector3();
   const label=[mesh.parent?.parent?.name,mesh.parent?.name,mesh.name||geo.type].filter(Boolean).join('/');
   for(let i=0;i<(index?.count||pos.count);i+=3){
    const ids=[0,1,2].map(j=>index?index.getX(i+j):i+j);n0.fromBufferAttribute(normals,ids[0]).applyMatrix3(normalMatrix).normalize();n1.fromBufferAttribute(normals,ids[1]).applyMatrix3(normalMatrix).normalize();n2.fromBufferAttribute(normals,ids[2]).applyMatrix3(normalMatrix).normalize();
    if(n0.dot(n1)<.999999||n0.dot(n2)<.999999)continue;
    a.fromBufferAttribute(pos,ids[0]).applyMatrix4(mesh.matrixWorld);b.fromBufferAttribute(pos,ids[1]).applyMatrix4(mesh.matrixWorld);c.fromBufferAttribute(pos,ids[2]).applyMatrix4(mesh.matrixWorld);
    normal.crossVectors(b.clone().sub(a),c.clone().sub(a));const area=normal.length()/2;if(area<1e-8)continue;normal.normalize();
    const d=normal.dot(a),axis=Math.abs(normal.x)>Math.abs(normal.y)?(Math.abs(normal.x)>Math.abs(normal.z)?0:2):(Math.abs(normal.y)>Math.abs(normal.z)?1:2);
    records.push({mesh:mesh.id,label,localPosition:mesh.position.toArray(),n:normal.toArray(),d,axis,vertices:[a.toArray(),b.toArray(),c.toArray()]});
   }
  });return records;
 });
}finally{await browser.close();}

const area=poly=>poly.reduce((s,p,i)=>{const q=poly[(i+1)%poly.length];return s+p[0]*q[1]-q[0]*p[1];},0)/2;
function intersect(subject,clip){
 let poly=subject;const sign=Math.sign(area(clip));
 for(let i=0;i<clip.length&&poly.length;i++){
  const a=clip[i],b=clip[(i+1)%clip.length],side=p=>sign*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]));
  const input=poly;poly=[];for(let j=0;j<input.length;j++){const p=input[j],q=input[(j+1)%input.length],dp=side(p),dq=side(q),pin=dp>=-1e-10,qin=dq>=-1e-10;if(pin)poly.push(p);if(pin!==qin){const t=dp/(dp-dq);poly.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}}
 }return poly.length>=3?Math.abs(area(poly)):0;
}
const planes=new Map();
for(const triangle of triangles){const key=triangle.n.map(n=>Math.round(n*10000)).join(',')+'/'+Math.round(triangle.d*20000);const coords=[0,1,2].filter(n=>n!==triangle.axis),poly=triangle.vertices.map(p=>coords.map(i=>p[i]));triangle.poly=poly;triangle.bounds=[Math.min(...poly.map(p=>p[0])),Math.min(...poly.map(p=>p[1])),Math.max(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[1]))];if(!planes.has(key))planes.set(key,[]);planes.get(key).push(triangle);}
const pairs=new Map();
for(const list of planes.values())for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
 const a=list[i],b=list[j],aa=a.bounds,bb=b.bounds;
 if(Math.min(aa[2],bb[2])-Math.max(aa[0],bb[0])<.00005||Math.min(aa[3],bb[3])-Math.max(aa[1],bb[1])<.00005)continue;
 if(Math.abs(a.d-b.d)>.000015||a.n.reduce((s,n,k)=>s+n*b.n[k],0)<.99999999)continue;
 const overlap=intersect(a.poly,b.poly);if(overlap<1e-7)continue;
 const key=[a.mesh,b.mesh].sort((x,y)=>x-y).join('/')+'/'+a.n.map(n=>n.toFixed(4)).join(',')+'/'+a.d.toFixed(4);
 if(!pairs.has(key))pairs.set(key,{a:a.label,b:b.label,positions:[a.localPosition,b.localPosition],normal:a.n,plane:a.d,overlapArea:0,trianglePairs:0});const record=pairs.get(key);record.overlapArea+=overlap;record.trianglePairs++;
}
// These exemptions describe this room's inaccessible construction caps only.
// They must be reviewed again if the floor, ceiling or orbit bounds change.
const near=(a,b)=>Math.abs(a-b)<.00002;
function hiddenReason(pair){
 const {a,b,normal:n,plane:d,positions:p}=pair;
 const architecture=label=>['collection-room/RoundedBoxGeometry','collection-room/ExtrudeGeometry','collection-room/wall-with-openings/continuous-wall','collection-room/timber-arch/RoundedBoxGeometry'].includes(label);
 if(architecture(a)&&architecture(b)&&near(Math.abs(n[1]),1)){
  if(near(n[1],-1)&&near(d,0))return 'Downward construction caps below the floor';
  if(near(n[1],1)&&near(d,3.85))return 'Wall top caps enclosed by the ceiling';
 }
 if(a==='CylinderGeometry'&&b==='RoundedBoxGeometry'&&near(n[1],-1)&&near(d,.15)&&p[1].every((v,i)=>near(v,[-3,-.1,-1][i])))return 'Tree root caps at the buried ground underside';
 if(a==='collection-room/wall-with-openings/continuous-wall'&&b==='collection-room/RoundedBoxGeometry'&&p[1].every((v,i)=>near(v,[-2.19,3.25,-3.5][i]))&&near(Math.abs(n[0]),1)&&(near(d,-1.06)||near(d,3.32)))return 'Rear beam and wall ends enclosed by the nook side walls';
 if(a==='collection-room/RoundedBoxGeometry'&&b===a&&p[0].every((v,i)=>near(v,[.3,3.76,-.39][i]))&&p[1].every((v,i)=>near(v,[.3,3.86,2.55][i]))&&near(Math.abs(n[0]),1)&&(near(d,4.15)||near(d,3.55)))return 'Ceiling and header ends enclosed by the side walls';
 return null;
}
const overlaps=[...pairs.values()].sort((a,b)=>b.overlapArea-a.overlapArea).map(pair=>({...pair,reviewedHiddenReason:hiddenReason(pair)}));
const unexpected=overlaps.filter(pair=>!pair.reviewedHiddenReason);
const report={checkedAt:new Date().toISOString(),flatTriangles:triangles.length,planeGroups:planes.size,overlaps,unexpected,errors,downloads,binaryRequests};
const filename=process.env.COPLANAR_REPORT||'audit.json';await writeFile(`${folder}/${filename}`,JSON.stringify(report,null,2));console.log(JSON.stringify({flatTriangles:report.flatTriangles,overlaps:overlaps.length,reviewedHidden:overlaps.length-unexpected.length,unexpected:unexpected.slice(0,12),errors,downloads,binaryRequests},null,2));
if(process.argv.includes('--check')){assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binaryRequests,[]);assert.equal(unexpected.length,0,'Unreviewed coplanar surfaces overlap; inspect the geometry report');}
