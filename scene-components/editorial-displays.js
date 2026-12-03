import * as THREE from 'three';
import {whenFontsReady} from './canvas-text.js';

/** Physical paper displays. All project text and colour samples belong to callers. */
export function createEditorialDisplays(context){
 const {group,box}=context.geometry,m=context.materials;
 // Lit boards: slate with cream/brass lettering for wall boards, warm parchment for desk pages.
 // Sizes scale with the canvas so short text stays legible from the route.
 const themes={slate:{ground:'#28332b',edge:'#3a463c',title:'#f1e4c8',body:'#e3d8bf',accent:'#d6b46f',rule:'#8d7a52'},parchment:{ground:'#d9c7a1',edge:'#c7b086',title:'#2f3a2f',body:'#3c4436',accent:'#7a5d32',rule:'#9c8458'}};
 function paper(content,aspect,canvasWidth=1200,theme='slate'){
  const canvas=document.createElement('canvas');canvas.width=canvasWidth;canvas.height=Math.round(canvasWidth/aspect);
  const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height,u=Math.min(W,H*1.3)/1000,pad=Math.round(70*u),t=themes[theme];
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);
  whenFontsReady(context,()=>{
  c.fillStyle=t.ground;c.fillRect(0,0,W,H);c.strokeStyle=t.edge;c.lineWidth=Math.max(4,10*u);c.strokeRect(c.lineWidth/2,c.lineWidth/2,W-c.lineWidth,H-c.lineWidth);
  const font=(size,family,weight=500,style='')=>`${style} ${weight} ${Math.round(size)}px ${family}`;
  const fit=(text,size,family,weight,style,max=W-2*pad)=>{c.font=font(size,family,weight,style);while(c.measureText(text).width>max&&size>12)c.font=font(--size,family,weight,style);return size;};
  const serif='"Fraunces", Georgia, serif',sans='"DM Sans", sans-serif',sections=content.sections||[];
  if(!sections.length&&!content.swatches?.length&&!content.illustration){
   // Single statement: centred title, small brass footer.
   c.textAlign='center';c.fillStyle=t.title;const size=fit((content.titleLines||[]).join(' '),H*.42,serif,400,'italic');c.fillText((content.titleLines||[]).join(' '),W/2,H*.52);
   if(content.footer){c.fillStyle=t.accent;fit(content.footer,H*.15,sans,600);c.fillText(content.footer,W/2,H*.84);}
   c.textAlign='left';texture.needsUpdate=true;return;
  }
  let y=pad;if(content.eyebrow){c.fillStyle=t.accent;fit(content.eyebrow,40*u,sans,600);y+=34*u;c.fillText(content.eyebrow,pad,y);y+=24*u;}
  for(const line of content.titleLines||[]){const size=fit(line,108*u,serif,400);y+=size;c.fillStyle=t.title;c.fillText(line,pad,y);y+=size*.18;}
  y+=26*u;c.strokeStyle=t.rule;c.lineWidth=Math.max(2,3*u);c.beginPath();c.moveTo(pad,y);c.lineTo(W-pad,y);c.stroke();y+=30*u;
  const footerSpace=content.footer?90*u:pad,reserved=content.swatches?.length?250*u:0,step=(H-y-footerSpace-reserved)/Math.max(1,sections.length);
  if(content.illustration){c.save();content.illustration(c,{x:pad,y,width:W-pad*2,height:H-y-140});c.restore();}
  for(const section of sections){let lineY=y;const h=fit(section.heading,44*u,sans,700);lineY+=h;c.fillStyle=t.accent;c.fillText(section.heading,pad,lineY);lineY+=h*.55;for(const line of section.lines){const s=fit(line,74*u,sans,500);lineY+=s*1.15;c.fillStyle=t.body;c.fillText(line,pad,lineY);}y+=step;}
  if(content.swatches?.length){const items=content.swatches,sw=(W-pad*2-26*(items.length-1))/items.length,sy=H-footerSpace-reserved+20*u;for(const [i,item] of items.entries()){const x=pad+i*(sw+26);c.fillStyle=item.value;c.fillRect(x,sy,sw,67*u);c.strokeStyle=t.rule;c.lineWidth=1;c.strokeRect(x,sy,sw,67*u);c.fillStyle=t.body;fit(item.value.toUpperCase(),25*u,sans,500,'',sw);c.fillText(item.value.toUpperCase(),x,sy+102*u);}}
  if(content.footer){c.fillStyle=t.accent;fit(content.footer,30*u,sans,600);c.fillText(content.footer,pad,H-pad*.8);}
  texture.needsUpdate=true;});
  // Lit by the room, with a faint self-glow so lettering stays readable in dim corners.
  const material=new THREE.MeshStandardMaterial({map:texture,emissive:'#ffffff',emissiveMap:texture,emissiveIntensity:theme==='slate'?.30:.18,roughness:.92,metalness:0});context.ownedMaterials.add(material);return material;
 }
 const detail=(object,id)=>object.traverse(o=>{if(o.isMesh)o.userData.detail=id;});
 function artPrint({position=[0,0,0],rotationY=0,width=.60,height=.90,imageUrl,title='',background='#eee5d3',detailId='',parent=context.root}){
  if(!imageUrl||width<=0||height<=0)throw new Error('Art prints require an image and positive dimensions');
  const g=group('framed-art-print',position,parent);g.rotation.y=rotationY;
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=Math.round(1200*height/width);const c=canvas.getContext('2d');
  c.fillStyle=background;c.fillRect(0,0,canvas.width,canvas.height);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);
  const print=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});context.ownedMaterials.add(print);
  const face=box([width,height,.030],m.paper,[0,0,0],g,.002);face.name='art-print-sheet';face.material=[m.paper,m.paper,m.paper,m.paper,print,m.paper];face.castShadow=false;face.receiveShadow=false;
  for(const x of [-width/2-.025,width/2+.025])box([.05,height+.10,.07],m.darkWood,[x,0,.01],g,.006);
  for(const y of [-height/2-.025,height/2+.025])box([width,.05,.07],m.darkWood,[0,y,.01],g,.006);
  g.userData.artwork={title,imageUrl,width,height,loaded:false};
  context.pending.push(new Promise((resolve,reject)=>new THREE.ImageLoader(context.manager).load(imageUrl,image=>{
   const scale=Math.max(canvas.width/image.width,canvas.height/image.height),dw=image.width*scale,dh=image.height*scale;
   c.drawImage(image,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);
   Object.assign(g.userData.artwork,{loaded:true,sourceWidth:image.width,sourceHeight:image.height,drawWidth:dw,drawHeight:dh,canvasWidth:canvas.width,canvasHeight:canvas.height});texture.needsUpdate=true;resolve(g);
  },undefined,reject)));
  detail(g,detailId);return context.register(g,'art-print');
 }
 function documentBoard({position=[0,0,0],rotationY=0,width=.90,height=1.18,canvasWidth=1200,theme='slate',content,detailId='',parent=context.root}){
  const g=group('document-board',position,parent);g.rotation.y=rotationY;
  const print=paper(content,width/height,canvasWidth,theme),face=box([width,height,.030],m.paper,[0,0,0],g,.002);face.name='document-board-print';face.material=[m.paper,m.paper,m.paper,m.paper,print,m.paper];face.castShadow=false;face.receiveShadow=false;
  for(const x of [-width/2-.025,width/2+.025])box([.05,height+.10,.07],m.darkWood,[x,0,.01],g,.006);
  for(const y of [-height/2-.025,height/2+.025])box([width,.05,.07],m.darkWood,[0,y,.01],g,.006);
  detail(g,detailId);g.userData.document={title:content.titleLines.join(' '),width,height};return context.register(g,'document-board');
 }
 function projectFolio({position=[0,0,0],width=.62,depth=.40,pages,detailId='',parent=context.root}){
  const g=group('open-project-folio',position,parent),pageWidth=(width-.018)/2;
  box([width+.025,.024,depth+.025],m.darkWood,[0,.012,0],g,.004);
  for(let i=0;i<2;i++){const material=paper(pages[i],pageWidth/depth,900,'parchment'),leaf=box([pageWidth,.014,depth],m.paper,[(i?1:-1)*(pageWidth+.018)/2,.031,0],g,.002);leaf.material=[m.paper,m.paper,material,m.paper,m.paper,m.paper];leaf.receiveShadow=false;}
  detail(g,detailId);return context.register(g,'project-folio');
 }
 // Upright fan of paint-chip slats on a brass pivot; colours come from the caller.
 function swatchFan({position=[0,0,0],rotationY=0,colors,spread=1.1,length=.26,width=.055,detailId='',parent=context.root}){
  if(!colors?.length)throw new Error('Swatch fans require at least one colour');
  const g=group('swatch-fan',position,parent);g.rotation.y=rotationY;
  colors.forEach((color,i)=>{const mat=new THREE.MeshStandardMaterial({color,roughness:.6});context.ownedMaterials.add(mat);const arm=group('swatch-slat',[0,.03,i*.004],g);arm.rotation.z=colors.length>1?spread/2-i*spread/(colors.length-1):0;box([width,length,.004],mat,[0,length/2,0],arm,.002);box([width,.035,.0045],m.paper,[0,.03,0],arm,.001);});
  const pin=context.geometry.cylinder(.012,.012,.012+colors.length*.004,m.brass,[0,.03,colors.length*.002],g);pin.rotation.x=Math.PI/2;
  if(detailId)g.traverse(o=>{if(o.isMesh)o.userData.detail=detailId;});return context.register(g,'swatch-fan');
 }
 return {documentBoard,projectFolio,artPrint,swatchFan};
}
