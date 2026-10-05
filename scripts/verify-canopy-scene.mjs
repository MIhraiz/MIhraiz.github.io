import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/canopy';await mkdir(dir,{recursive:true});const b=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:false}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('download',d=>errors.push('Download: '+d.suggestedFilename()));page.on('request',r=>{if(/^https?:/.test(r.url())&&/\.bin(?:\?|$)/i.test(r.url()))errors.push('Binary: '+r.url());});
 await page.goto((process.env.PREVIEW_URL||'http://127.0.0.1:5174')+'/house-study/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 const structure=await page.evaluate(()=>{const w=__roomStudy;return {upper:!!w.scene.getObjectByName('canopy-upper-floor'),stairs:!!w.scene.getObjectByName('curved-exterior-staircase'),gaming:!!w.scene.getObjectByName('gaming-room'),hearth:!!w.scene.getObjectByName('hearth-room'),basement:!!w.scene.getObjectByName('shared-basement-workshop'),end:w.endProgress,errors:w.errors};});
 assert.ok(structure.upper&&structure.stairs&&structure.gaming&&structure.hearth,'New upstairs rooms and exterior staircase exist in the live scene');assert.ok(!structure.basement);assert.equal(structure.end,2.6);
 const visit=async p=>{await page.evaluate(p=>scrollTo(0,p/__roomStudy.endProgress*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0003,p);};
 for(const [p,name] of [[0,'exterior'],[1.30,'mobile'],[1.40,'gallery'],[1.48,'stair-start'],[1.57,'stair-low'],[1.68,'stair-middle'],[1.78,'stair-high'],[1.86,'upper-door'],[1.98,'systems'],[2.14,'full-stack'],[2.25,'gaming-door'],[2.36,'gaming'],[2.455,'hearth-door'],[2.60,'hearth']]){await visit(p);await page.screenshot({path:`${dir}/${name}.png`});}
 for(const [index,p,title] of [[6,1.98,'Services'],[7,2.14,'Whole Product'],[8,2.36,'Still a gamer'],[9,2.6,"Let’s build"]]){await page.locator(`button[data-stop="${index}"]`).click();await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.0003,p);await page.locator('#details-open').click();assert.ok((await page.locator('#detail-title').textContent()).length>5);if(index===9){assert.equal(await page.locator('#detail-content a[href^="mailto:"]').count(),1);assert.ok((await page.locator('#detail-content a').allTextContents()).includes('Full CV (PDF)'));}await page.keyboard.press('Escape');}
 for(const p of [2.455,2.25,1.90,1.82,1.68,1.48,1.30,.28,0])await visit(p);
 await page.setViewportSize({width:390,height:844});for(const [p,name] of [[1.48,'stair'],[1.98,'systems'],[2.14,'full-stack'],[2.36,'gaming'],[2.60,'hearth']]){await visit(p);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:`${dir}/${name}-narrow.png`});}
 assert.deepEqual(errors,[]);assert.deepEqual(structure.errors,[]);await writeFile(`${dir}/report.json`,JSON.stringify({passed:true,structure,errors},null,2));console.log('PASS: complete v2 tour, all new dialogs, contact actions, reverse travel and narrow views');
}finally{await b.close();}
