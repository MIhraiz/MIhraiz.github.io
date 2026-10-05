import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/cinematic-v2';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message);});page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('CONSOLE',m.text().slice(0,180));}});
 await page.goto('http://127.0.0.1:4173/cinematic-v2/?audit=1');await page.waitForSelector('#viewport[data-ready=true]',{timeout:90000});
 for(const [p,name] of [[0,'outside'],[.13,'welcome'],[.23,'products'],[.36,'mobile'],[.49,'fullstack'],[.615,'stairs'],[.74,'backend'],[.87,'games'],[1,'hearth']]){
  await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.querySelector('#viewport').dataset.progress-p)<.0002,p);await page.waitForTimeout(200);await page.screenshot({path:`${dir}/${name}.png`});console.log(name);
 }
 const audit=await page.evaluate(()=>__v2.audit());await writeFile(`${dir}/audit.json`,JSON.stringify({audit,errors},null,2));console.log(JSON.stringify({collisions:audit.collisions.slice(0,15),failures:audit.failures,triangles:audit.triangles,calls:audit.meshes,errors}));
}finally{await browser.close();}
