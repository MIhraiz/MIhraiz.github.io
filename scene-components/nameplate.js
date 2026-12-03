import * as THREE from 'three';
import {canvasSize,whenFontsReady} from './canvas-text.js';

/** A supported engraved plaque, facing local +Z. position.z is the mounting surface. */
export function createNameplate(context,{
 text,width=.46,height=.105,parent=context.root,position=[0,0,0],rotation=[0,0,0],
 detailId=null,clearance=.00075,depth=.004,background='#b08d4a',foreground='#231a0d',font='Fraunces, Georgia, serif',
 backingMaterial=context.materials.brass,
}){
 if(!text||width<=0||height<=0||clearance<0||depth<=0)throw new Error('Nameplates require text and positive dimensions.');
 const {group,box}=context.geometry,root=group(`nameplate:${text}`,position,parent);root.rotation.set(...rotation);root.userData.component='nameplate';context.keepHierarchy.add(root);
 // The canvas keeps the plaque's own proportions, so letters are never stretched.
 const canvas=document.createElement('canvas');[canvas.width,canvas.height]=canvasSize(width,height);
 const W=canvas.width,H=canvas.height,ctx=canvas.getContext('2d');
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;context.ownedTextures.add(texture);
 // Lit by the room; a little self-light keeps the words legible in dim corners.
 const material=new THREE.MeshStandardMaterial({map:texture,roughness:.5,metalness:.25,emissive:'#ffffff',emissiveMap:texture,emissiveIntensity:.17});context.ownedMaterials.add(material);
 // Text belongs to the front face of one solid plaque. No second rectangle or
 // floating text plane, and no outline drawn inside a separate metal outline.
 const body=box([width,height,depth],backingMaterial,[0,0,clearance+depth/2],root,.004);body.name='plaque-text';body.material=[backingMaterial,backingMaterial,backingMaterial,backingMaterial,material,backingMaterial];body.castShadow=false;body.receiveShadow=true;
 root.userData.plaque={text,width,height,surfaceZ:position[2],faceZ:position[2]+clearance+depth,clearance,depth,canvasWidth:W,canvasHeight:H};
 whenFontsReady(context,()=>{
  ctx.fillStyle=background;ctx.fillRect(0,0,W,H);
  // Brushed grain, seeded by the text so it never changes between visits.
  let seed=[...text].reduce((n,c)=>(n*31+c.charCodeAt(0))%2147483647,7)||7;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  for(let i=0;i<H*2;i++){ctx.fillStyle=i%2?'rgba(255,240,200,.07)':'rgba(70,45,10,.06)';ctx.fillRect(random()*W,random()*H,W*(.05+random()*.3),1);}
  let fontSize=H*.60;const set=()=>{ctx.font=`400 ${fontSize}px ${font}`;};set();
  while(ctx.measureText(text).width>W-H*.6&&fontSize>12){fontSize--;set();}
  ctx.textAlign='center';ctx.textBaseline='middle';
  // Highlight below the cut edge, then the dark engraving itself.
  ctx.fillStyle='rgba(255,243,206,.65)';ctx.fillText(text,W/2,H*.535+Math.max(1,H*.012));
  ctx.fillStyle=foreground;ctx.strokeStyle=foreground;ctx.lineWidth=fontSize*.022;ctx.fillText(text,W/2,H*.535);ctx.strokeText(text,W/2,H*.535);
  root.userData.plaque.fontFraction=fontSize/H;texture.needsUpdate=true;
 });
 if(detailId)root.traverse(o=>{if(o.isMesh)o.userData.detail=detailId;});
 context.components.push(root);return root;
}
