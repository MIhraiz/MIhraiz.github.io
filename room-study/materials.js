import * as THREE from 'three';
import referenceURL from '../cinematic/assets/production/products-4k.webp';
import woodURL from '../cinematic-v2/assets/materials/oak-color.jpg';
import woodNormalURL from '../cinematic-v2/assets/materials/oak-normal.jpg';
import plasterURL from '../cinematic-v2/assets/materials/plaster-color.jpg';
import plasterNormalURL from '../cinematic-v2/assets/materials/plaster-normal.jpg';
export {referenceURL};
export function makeMaterials(manager){
 const loader=new THREE.TextureLoader(manager),maps={};
 const load=(url,color=true)=>{const t=loader.load(url);t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=16;return t;};
 const ref=load(referenceURL),wood=load(woodURL),normal=load(woodNormalURL,false),plaster=load(plasterURL),pn=load(plasterNormalURL,false);
 for(const t of [wood,normal,plaster,pn]){t.wrapS=t.wrapT=THREE.RepeatWrapping;}
 function patch(x,y,w,h){const t=ref.clone();t.offset.set(x/1672,1-(y+h)/941);t.repeat.set(w/1672,h/941);t.needsUpdate=true;return t;}
 const material=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.72,...extra});
 maps.oak=material('#dfc49a',{map:wood,normalMap:normal,normalScale:new THREE.Vector2(.24,.24)});
 // Local surface details from the approved image are UV mapped onto actual
 // modeled cabinet pieces. No scene image is used as a rendered backdrop.
 maps.crown=material('#f6e5cb',{map:patch(981,137,385,31),roughness:.8});
 maps.rail=material('#f9e6c4',{map:patch(991,546,390,20)});
 maps.panel=material('#e7d7b5',{map:patch(989,616,162,112),roughness:.82});
 maps.back=material('#eed8b6',{map:patch(1090,184,62,147),roughness:.9,normalMap:normal,normalScale:new THREE.Vector2(.18,.18)});
 maps.beam=material('#dac49c',{map:patch(640,295,35,224),roughness:.88});
 for(const key of ['crown','rail','panel','beam','back']){maps[key].userData.referencePatch=true;maps[key].color.set('#ffffff');maps[key].emissiveMap=maps[key].map;maps[key].emissive.set('#ffffff');maps[key].emissiveIntensity=.24;}
 maps.plaster=material('#c5ad83',{map:plaster,normalMap:pn,normalScale:new THREE.Vector2(.20,.20),roughness:1});
 maps.darkWood=material('#745234',{map:wood,normalMap:normal,normalScale:new THREE.Vector2(.2,.2)});
 maps.brass=material('#a68142',{metalness:.72,roughness:.45});
 maps.iron=material('#26251d',{metalness:.62,roughness:.47});
 maps.ceramic=material('#897553',{roughness:.36});
 maps.paper=material('#d1b986',{roughness:1});
 maps.black=new THREE.MeshPhysicalMaterial({color:'#192025',metalness:.35,roughness:.23,clearcoat:.6,clearcoatRoughness:.16});
 maps.screen=new THREE.MeshPhysicalMaterial({color:'#060b0f',roughness:.20,metalness:.15,clearcoat:1,clearcoatRoughness:.1});
 maps.leaf=material('#647137',{roughness:.8,side:THREE.DoubleSide});
 maps.linen=material('#676944',{map:clothTexture(),roughness:1});
 maps.shade=material('#e9c88a',{map:clothTexture(),roughness:1,side:THREE.DoubleSide,emissive:'#d9a655',emissiveIntensity:.22});
 maps.rug=material('#d7c6a6',{map:rugTexture(),roughness:1});
 // Invisible room fill lights must not read as glowing objects in the forest.
 maps.glass=new THREE.MeshPhysicalMaterial({color:'#b8cebf',metalness:0,roughness:.20,specularIntensity:0,envMapIntensity:0,transparent:true,opacity:.15,depthWrite:false,side:THREE.DoubleSide});
 function clothTexture(){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#b9b2a0';ctx.fillRect(0,0,256,256);for(let i=0;i<256;i++){ctx.strokeStyle=i%3?'#958b7338':'#ece3cf66';ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,5);return t;}
 function rugTexture(){
  const c=document.createElement('canvas');c.width=1536;c.height=1024;const ctx=c.getContext('2d');ctx.fillStyle='#55543a';ctx.fillRect(0,0,1536,1024);
  for(const [inset,width,color] of [[12,8,'#b4a072'],[36,14,'#82754e'],[61,5,'#d0b782'],[77,32,'#81704a'],[105,5,'#bfaa79'],[128,8,'#847652']]){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(inset,inset,1536-inset*2,1024-inset*2);}
  function motif(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#a79160';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-40);ctx.lineTo(31,-10);ctx.lineTo(20,3);ctx.lineTo(35,17);ctx.lineTo(0,43);ctx.lineTo(-35,17);ctx.lineTo(-20,3);ctx.lineTo(-31,-10);ctx.closePath();ctx.stroke();ctx.fillStyle='#9d8655';ctx.fillRect(-6,-7,12,12);ctx.restore();}
  for(let y=194;y<900;y+=102)for(let x=198;x<1400;x+=108)motif(x+(y%204?25:0),y,.65);
  for(let x=95;x<1450;x+=61){motif(x,79,.35);motif(x,945,.35);}for(let y=130;y<900;y+=61){motif(79,y,.35);motif(1457,y,.35);}
  let seed=73;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};for(let y=0;y<1024;y+=2){ctx.strokeStyle=y%4?'#eee4c519':'#171b151c';ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1536,y);ctx.stroke();}for(let i=0;i<75000;i++){ctx.fillStyle=random()>.5?'#f7e5bc18':'#15191019';ctx.fillRect(random()*1536,random()*1024,1,2);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return t;
 }
 return maps;
}
