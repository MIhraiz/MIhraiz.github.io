import * as THREE from 'three';

/** A supported plaque, facing local +Z. position.z is the mounting surface. */
export function createNameplate(context,{
 text,width=.46,height=.105,parent=context.root,position=[0,0,0],rotation=[0,0,0],
 detailId=null,clearance=.00075,depth=.004,background='#e5d3aa',foreground='#25271e',font='Arial',
 backingMaterial=context.materials.brass,
}){
 if(!text||width<=0||height<=0||clearance<0||depth<=0)throw new Error('Nameplates require text and positive dimensions.');
 const {group,box}=context.geometry,root=group(`nameplate:${text}`,position,parent);root.rotation.set(...rotation);root.userData.component='nameplate';context.keepHierarchy.add(root);
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.max(192,Math.round(1024*height/width));
 const ctx=canvas.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);
 let fontSize=canvas.height*.57;ctx.font=`600 ${fontSize}px ${font}`;
 while(ctx.measureText(text).width>canvas.width*.86&&fontSize>12){fontSize--;ctx.font=`600 ${fontSize}px ${font}`;}
 ctx.fillStyle=foreground;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,canvas.width/2,canvas.height*.515);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;context.ownedTextures.add(texture);
 const material=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});context.ownedMaterials.add(material);
 // Text belongs to the front face of one solid plaque. No second rectangle or
 // floating text plane, and no outline drawn inside a separate metal outline.
 const body=box([width,height,depth],backingMaterial,[0,0,clearance+depth/2],root,.004);body.name='plaque-text';body.material=[backingMaterial,backingMaterial,backingMaterial,backingMaterial,material,backingMaterial];body.castShadow=false;body.receiveShadow=false;
 root.userData.plaque={text,width,height,surfaceZ:position[2],faceZ:position[2]+clearance+depth,clearance,depth,fontFraction:fontSize/canvas.height};
 if(detailId)root.traverse(o=>{if(o.isMesh)o.userData.detail=detailId;});
 context.components.push(root);return root;
}
