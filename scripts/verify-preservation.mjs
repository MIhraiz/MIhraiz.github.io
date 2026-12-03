import {readFile,readdir} from 'node:fs/promises';import {createHash} from 'node:crypto';import path from 'node:path';import assert from 'node:assert/strict';
const digest=value=>createHash('sha256').update(value).digest('hex');
const record=JSON.parse(await readFile('docs/preservation.json','utf8'));
let classic=await readFile('2d/index.html','utf8');
assert.ok(classic.includes('https://mihraiz.github.io/profile/banner.png'),'2D social metadata must use the retained banner');
classic=classic.replaceAll('https://mihraiz.github.io/profile/banner.png','https://mihraiz.github.io/banner.png').replace('property="og:url" content="https://mihraiz.github.io/2d/"','property="og:url" content="https://mihraiz.github.io/"').replace('src="../profile/photo.jpg"','src="photo.jpg"').replace('href="../profile/Mohammad%20Ihraiz%20CV.pdf"','href="Mohammad%20Ihraiz%20CV.pdf"').replace('<body data-experience="2d">','<body>').replace('<a class="name" href="../" data-experience-switch aria-label="Choose portfolio experience">Mohammad Ihraiz <span aria-hidden="true">&#8599;</span></a>','<span class="name">Mohammad Ihraiz</span>');
assert.equal(digest(classic.replaceAll('\r\n','\n')),record.original2DTextSha256,'2D content and behavior must remain unchanged except relocated asset URLs, the chooser link and changes listed in docs/preservation.json');
if(process.argv.includes('--check-original')){
 const original=JSON.parse(await readFile('docs/original-manifest.json','utf8')),originalRoot=process.env.ORIGINAL_PORTFOLIO||original.original;
 for(const [name,hash] of Object.entries(original.files))assert.equal(digest(await readFile(path.join(originalRoot,name))),hash,'Preserved original changed: '+name);
 console.log(`PASS: ${Object.keys(original.files).length} original backup hashes unchanged`);
}
const retired=['cinematic','cinematic-v2','house-study','room-study'];const root=await readdir('.');for(const name of retired)assert.ok(!root.includes(name),'Remove retired source '+name);
async function files(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);out.push(...(e.isDirectory()?await files(p):[p]));}return out;}
for(const p of await files('public/models')){assert.ok(!p.endsWith('.bin'),'No standalone model buffers');if(p.endsWith('.gltf')){const model=JSON.parse(await readFile(p,'utf8'));assert.ok(model.buffers.every(b=>b.uri.startsWith('data:')));for(const image of model.images||[])if(image.uri&&!image.uri.startsWith('data:'))await readFile(path.join(path.dirname(p),image.uri));}}
console.log('PASS: complete 2D markup preserved, retired source removed, embedded models intact');
