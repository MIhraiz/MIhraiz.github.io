import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
await mkdir('test-results/canopy-baseline',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{const reports=[];for(const port of [5173,5175]){const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce',acceptDownloads:false});await page.goto(`http://127.0.0.1:${port}/house-study/?audit=1`);await page.waitForSelector('body[data-ready=true]',{timeout:90000});const info=await page.evaluate(()=>({camera:__roomStudy.camera.position.toArray(),end:__roomStudy.endProgress,errors:__roomStudy.errors,components:__roomStudy.components.length}));await page.screenshot({path:`test-results/canopy-baseline/${port}.png`});reports.push(info);await page.close();}assert.deepEqual(reports[0],reports[1]);await writeFile('test-results/canopy-baseline/report.json',JSON.stringify(reports,null,2));console.log('PASS: original and isolated copy start with identical scene metadata and no load errors');}finally{await browser.close();}
