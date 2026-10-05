import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
await mkdir('test-results/tour',{recursive:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/3d/?audit=1');await page.waitForSelector('#viewport[data-assets-ready=true]');
 const report=await page.evaluate(()=>globalThis.__portfolioSpatialAudit);console.log(JSON.stringify(report));
 const stops=[0,.07,.095,.13,.175,.23,.275,.30,.33,.36,.40,.435,.49,.53,.55,.575,.595,.615,.635,.66,.686,.71,.74,.78,.81,.84,.87,.91,.945,.98,1];
 for(let i=0;i<stops.length;i++){
  const p=stops[i];await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);
  await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#viewport').dataset.progress)-p)<.0002,p);
  await page.screenshot({path:`test-results/tour/${String(i).padStart(2,'0')}-${p.toFixed(3)}.png`});
 }
 await writeFile('test-results/tour/report.json',JSON.stringify({report,errors,stops},null,2));
 console.log('TOUR COMPLETE',JSON.stringify({frames:stops.length,errors}));
}finally{await browser.close();}
