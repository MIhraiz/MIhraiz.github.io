import * as THREE from 'three';
const urls=import.meta.glob('./assets/materials/*.jpg',{eager:true,query:'?url',import:'default'});
export function createMaterials(manager){
 const loader=new THREE.TextureLoader(manager),sets={},cache=new Map();
 for(const kind of ['oak','plaster','bark','ground']){
  sets[kind]={};for(const channel of ['color','normal','roughness']){
   const t=loader.load(urls[`./assets/materials/${kind}-${channel}.jpg`]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;
   if(channel==='color')t.colorSpace=THREE.SRGBColorSpace;sets[kind][channel]=t;
  }
 }
 const plaster=new Set(['#c1aa7d','#bda278','#b59d76','#ac956e','#b3a079','#b59d73','#b19d75','#bfa780']);
 function material(color,extra={}){
  const key=color+JSON.stringify(extra);if(cache.has(key))return cache.get(key);
  const c=new THREE.Color(color),hsl={};c.getHSL(hsl);
  const stone=['#777467','#a09a80','#908a77','#827e6b','#a09b78','#969078','#9b997c','#aaa58a','#969b81','#b0a68a'].includes(color);
  let kind=plaster.has(color)||stone?'plaster':['#7b704c','#7c7155','#7c6d48'].includes(color)?'bark':color==='#425237'?'ground':null;
  if(!kind&&hsl.h>.045&&hsl.h<.135&&hsl.s>.15&&hsl.l<.72)kind='oak';
  const brass=['#aa8c52','#b59756','#bca071','#c4ad75','#dbb773','#bb9860','#c7b27e'].includes(color);if(brass)kind=null;
  if(extra.emissive||extra.wireframe||extra.transparent)kind=null;
  const params={color,roughness:.74,...extra};
  if(brass){params.metalness=.72;params.roughness=.30;}
  if(kind){const maps=sets[kind];Object.assign(params,{map:maps.color,normalMap:maps.normal,roughnessMap:maps.roughness,normalScale:new THREE.Vector2(kind==='plaster'?.3:.65,kind==='plaster'?.3:.65),color:kind==='plaster'?'#decaa5':kind==='ground'?'#999d7c':'#d4c2a6',roughness:1});}
  if(stone){params.color=color;params.normalScale.set(.9,.9);}
  if(!kind&&hsl.s<.2&&hsl.l<.34){params.metalness=.3;params.roughness=.45;}
  const m=new THREE.MeshStandardMaterial(params);m.userData.surface=kind||'solid';cache.set(key,m);return m;
 }
 return {material,sets};
}

// UVs are measured in model units before batching: surfaces keep their scale
// across large walls, floor planks and small furniture parts.
export function metricUV(geometry,size=[1,1,1],surface='oak'){
 const g=geometry.clone(),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
 if(!uv||!n)return g;
 const factor=surface==='ground'?.3:surface==='plaster'?.6:.7;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)*size[0],y=p.getY(i)*size[1],z=p.getZ(i)*size[2];
  const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));
  if(ny>nx&&ny>nz)uv.setXY(i,x*factor,z*factor);
  else if(nx>nz)uv.setXY(i,z*factor,y*factor);
  else uv.setXY(i,x*factor,y*factor);
 }
 return g;
}
