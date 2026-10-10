import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const output='test-results/chair-placement';await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1672,height:941},reducedMotion:'reduce',acceptDownloads:false});page.setDefaultTimeout(30000);
 const errors=[],downloads=[],binaryRequests=[];page.on('pageerror',e=>errors.push(e.message));page.on('download',d=>downloads.push(d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/.test(r.url()))binaryRequests.push(r.url());});
 await page.goto('http://127.0.0.1:5175/room-study/?audit=1');await page.waitForSelector('body[data-ready=true]');
 const report=await page.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js'),world=__roomStudy;world.scene.updateMatrixWorld(true);
  const box=o=>new T.Box3().setFromObject(o),get=name=>world.components.find(c=>c.name===name),chairList=world.components.filter(c=>c.userData.component==='chair');
  const nook=get('nook-desk-chair'),left=get('window-reading-chair'),right=get('right-reading-chair'),sideTable=get('window-side-table'),cabinet=world.components.find(c=>c.userData.component==='display-cabinet');
  const windowFrame=world.components.find(c=>c.userData.component==='window'&&c.getWorldPosition(new T.Vector3()).x< -3);
  const doorwayLane=new T.Box3(new T.Vector3(-2.28,0,-1.0),new T.Vector3(-1.38,1.6,1.5));
  const chairs=chairList.map(c=>{const b=box(c),forward=c.getWorldDirection(new T.Vector3());return {name:c.name,min:b.min.toArray(),max:b.max.toArray(),forward:forward.toArray(),doorwayClear:!b.intersectsBox(doorwayLane)};});
  const seatChecks={windowFrameGap:box(left).min.x-box(windowFrame).max.x,cabinetClearance:box(right).min.z-box(cabinet).max.z,sideTableGap:box(sideTable).min.z-box(left).max.z,deskGap:box(nook).min.z-(-2.82+.315),deskFacing:nook.getWorldDirection(new T.Vector3()).z,windowFacing:left.getWorldDirection(new T.Vector3()).x,rightFacing:right.getWorldDirection(new T.Vector3()).x};
  const contacts=world.components.filter(c=>['phone','laptop'].includes(c.userData.component)).map(c=>{const support=c.userData.support,expected=new T.Vector3(0,support.surfaceY,0).applyMatrix4(c.parent.matrixWorld).y;return {name:c.name,gap:box(c).min.y-expected};});
  const plaques=world.components.filter(c=>c.userData.component==='nameplate').map(c=>{
   const face=c.getObjectByName('plaque-text'),origin=face.localToWorld(new T.Vector3(0,0,c.userData.plaque.depth/2)),normal=c.getWorldDirection(new T.Vector3());origin.addScaledVector(normal,.001);
   const ray=new T.Raycaster(origin,normal.clone().negate()),hit=ray.intersectObjects(world.scene.children,true).find(h=>{for(let p=h.object;p;p=p.parent)if(p===c)return false;return h.object.isMesh;});
   let board=hit?.object;while(board&&board.userData.component!=='shelf-board')board=board.parent;
   return {text:c.userData.plaque.text,backedByShelf:!!board,distance:hit?.distance};
  });
  const cameraCollisions=[];for(let i=0;i<=200;i++){const p=i/200,pose=world.pose(p);for(const c of chairList)if(box(c).expandByScalar(.08).containsPoint(pose.position))cameraCollisions.push({p,name:c.name});}
  return {chairs,seatChecks,contacts,plaques,cameraCollisions};
 });
 assert.equal(report.chairs.length,3);for(const c of report.chairs){assert.equal(c.doorwayClear,true,c.name+' clears the doorway');assert.ok(c.min[0]>-3.45&&c.max[0]<4.04,c.name+' is inside the room');}
 assert.ok(report.seatChecks.windowFrameGap>.10,'Reading chair clears the full window frame and sill');assert.ok(report.seatChecks.cabinetClearance>.9,'At least 90 cm clear in front of cabinet');assert.ok(report.seatChecks.sideTableGap>.20,'Side table no longer overlaps the chair');assert.ok(report.seatChecks.deskGap>.12&&report.seatChecks.deskGap<.4,'Desk chair is within comfortable reach of its desk');
 assert.ok(report.seatChecks.deskFacing<-.95&&report.seatChecks.windowFacing>.85&&report.seatChecks.rightFacing<-.85,'Chairs face their intended uses');
 for(const c of report.contacts)assert.ok(Math.abs(c.gap)<.0002,c.name+' sits directly on its shelf');
 for(const p of report.plaques){assert.ok(p.backedByShelf,p.text+' has actual wood immediately behind it');assert.ok(p.distance>.005&&p.distance<.008,p.text+' has a small consistent mounting gap');}
 assert.deepEqual(report.cameraCollisions,[]);
 const visit=async(i,p)=>{await page.locator(`button[data-stop="${i}"]`).click();await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0001,p);};
 for(const [i,p,name] of [[0,0,'wide'],[1,.52,'products'],[2,1,'prototypes']]){await visit(i,p);await page.screenshot({path:`${output}/after-${name}.png`});}
 await visit(0,0);await page.locator('#inspect').click();
 for(const [x,name] of [[1120,'left-side'],[550,'right-side']]){await page.mouse.move(830,420);await page.mouse.down();await page.mouse.move(x,430,{steps:12});await page.mouse.up();await page.waitForTimeout(650);await page.screenshot({path:`${output}/after-${name}.png`});}
 await page.locator('#inspect').click();await page.waitForTimeout(800);await page.setViewportSize({width:390,height:844});await visit(1,.52);await page.screenshot({path:`${output}/after-mobile.png`});
 assert.deepEqual(errors,[]);assert.deepEqual(downloads,[]);assert.deepEqual(binaryRequests,[]);await writeFile(`${output}/verification.json`,JSON.stringify({passed:true,...report,errors,downloads,binaryRequests},null,2));console.log(JSON.stringify({passed:true,...report.seatChecks,contacts:report.contacts.length,plaques:report.plaques.length,errors,downloads,binaryRequests}));
}finally{await browser.close();}
