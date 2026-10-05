import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='test-results/room-study';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-gpu']});
try{const page=await browser.newPage({viewport:{width:1672,height:941},reducedMotion:'reduce',acceptDownloads:false});const errors=[],downloads=[];page.on('pageerror',e=>{errors.push(e.message);console.log(e.message);});page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,220));}});page.on('download',d=>downloads.push(d.suggestedFilename()));
 await page.goto('http://127.0.0.1:4173/room-study/?audit=1');await page.waitForSelector('body[data-ready=true]',{timeout:90000});
 for(const [p,name] of [[0,'room'],[.52,'products'],[1,'prototypes']]){await page.evaluate(p=>scrollTo(0,p*(document.documentElement.scrollHeight-innerHeight)),p);await page.waitForFunction(p=>Math.abs(+document.body.dataset.progress-p)<.001,p);await page.screenshot({path:`${dir}/${name}.png`});console.log(name);}
 const geometry=await page.evaluate(()=>{let meshes=0,triangles=0;__roomStudy.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;}});return {meshes,triangles,errors:__roomStudy.errors};});await writeFile(`${dir}/inspection.json`,JSON.stringify({errors,downloads,geometry},null,2));console.log(JSON.stringify({errors,downloads,geometry}));
}finally{await browser.close();}
