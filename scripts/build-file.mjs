// Builds an offline copy in dist-file/ that opens directly from disk (file://), no server.
// Browsers block module scripts and model/texture requests on file://, so each page is
// built separately with every script, stylesheet, texture and model inlined into its HTML.
import {build} from 'vite';
import {readFileSync} from 'node:fs';
import {resolve,dirname,extname} from 'node:path';

const outDir='dist-file';
const entries={home:'index.html',classic:'2d/index.html',house:'3d/index.html'};
const mime={'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp'};

// Turns a public glTF with external textures into one self-contained data URL.
function embeddedGltf(file){
 const gltf=JSON.parse(readFileSync(file,'utf8'));
 for(const image of gltf.images||[])if(image.uri&&!image.uri.startsWith('data:'))
  image.uri=`data:${mime[extname(image.uri).toLowerCase()]};base64,${readFileSync(resolve(dirname(file),image.uri)).toString('base64')}`;
 return 'data:model/gltf+json;base64,'+Buffer.from(JSON.stringify(gltf)).toString('base64');
}

// Directory links (./3d/, ../2d/, ../) do not open index.html on file://.
const fileLinks=html=>html.replace(/href="((?:\.\.?\/)(?:2d\/|3d\/)?)"/g,(_,path)=>`href="${path}index.html"`);

const inlinePage={
 name:'offline-inline-page',enforce:'post',
 transform(code,id){
  if(!/\.(m?js)$/.test(id)||id.includes('node_modules'))return;
  const next=code.replace(/new URL\((['"])\.\.\/models\/([^'"]+)\1,\s*document\.baseURI\)/g,
   (_,q,path)=>`new URL(${JSON.stringify(embeddedGltf(resolve('public/models',path)))})`);
  return next===code?undefined:{code:next,map:null};
 },
 // The house is imported dynamically (phones skip it). Once inlined there is nothing to
 // preload, but Vite leaves its preload placeholder behind; give it no dependencies.
 renderChunk(code){return code.includes('__VITE_PRELOAD__')?{code:code.replaceAll('__VITE_PRELOAD__','void 0'),map:null}:null;},
 generateBundle(_,bundle){
  for(const page of Object.values(bundle).filter(item=>item.fileName.endsWith('.html'))){
   let html=page.source;
   html=html.replace(/<link rel="modulepreload"[^>]*>/g,'');
   html=html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,(_,src)=>{
    const chunk=bundle[src.replace(/^(\.\.\/|\.\/)+/,'')];delete bundle[chunk.fileName];
    return `<script type="module">${chunk.code.replace(/<\/script/gi,'<\\/script')}</script>`;
   });
   html=html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,(tag,href)=>{
    const asset=bundle[href.replace(/^(\.\.\/|\.\/)+/,'')];if(!asset)return tag;delete bundle[asset.fileName];
    return `<style>${asset.source}</style>`;
   });
   page.source=fileLinks(html);
  }
 },
};

let first=true;
for(const [name,input] of Object.entries(entries)){
 await build({
  configFile:false,base:'./',logLevel:'warn',plugins:[inlinePage],
  build:{outDir,emptyOutDir:first,copyPublicDir:first,assetsInlineLimit:Number.MAX_SAFE_INTEGER,cssCodeSplit:false,chunkSizeWarningLimit:1e9,
   rollupOptions:{input:{[name]:resolve(input)},output:{inlineDynamicImports:true}}},
 });
 first=false;console.log(`built ${input}`);
}
console.log(`Open ${resolve(outDir,'index.html')}`);
