import * as THREE from 'three';

/** Physical paper displays. All project text and colour samples belong to callers. */
export function createEditorialDisplays(context){
 const {group,box}=context.geometry,m=context.materials;
 function paper(content,aspect){
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=Math.round(1200/aspect);
  const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height,pad=85;
  c.fillStyle='#eee5d3';c.fillRect(0,0,W,H);c.fillStyle='#786347';c.font='600 27px Arial';c.fillText(content.eyebrow||'',pad,100);
  const fit=(text,size,max=W-2*pad)=>{c.font=`600 ${size}px Arial`;while(c.measureText(text).width>max&&size>14)c.font=`600 ${--size}px Arial`;};
  let y=190;for(const line of content.titleLines||[]){c.fillStyle='#29392e';fit(line,74);c.fillText(line,pad,y);y+=86;}
  c.strokeStyle='#a69576';c.lineWidth=2;c.beginPath();c.moveTo(pad,y-35);c.lineTo(W-pad,y-35);c.stroke();y+=24;
  const sections=content.sections||[],reserved=content.swatches?.length?260:120,step=Math.min(260,(H-y-reserved)/Math.max(1,sections.length));
  if(content.illustration){c.save();content.illustration(c,{x:pad,y,width:W-pad*2,height:H-y-140});c.restore();}
  for(const section of sections){c.fillStyle='#726044';fit(section.heading,29);c.fillText(section.heading,pad,y);let lineY=y+58;c.fillStyle='#29392e';for(const line of section.lines){fit(line,40);c.fillText(line,pad,lineY);lineY+=57;}y+=step;}
  if(content.swatches?.length){const items=content.swatches,sw=(W-pad*2-26*(items.length-1))/items.length,sy=H-215;for(const [i,item] of items.entries()){const x=pad+i*(sw+26);c.fillStyle=item.value;c.fillRect(x,sy,sw,67);c.strokeStyle='#9d927e';c.lineWidth=1;c.strokeRect(x,sy,sw,67);c.fillStyle='#574b38';fit(item.value.toUpperCase(),25,sw);c.fillText(item.value.toUpperCase(),x,sy+102);}}
  c.fillStyle='#786347';fit(content.footer||'',25);c.fillText(content.footer||'',pad,H-50);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);
  const material=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});context.ownedMaterials.add(material);return material;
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
 function documentBoard({position=[0,0,0],rotationY=0,width=.90,height=1.18,content,detailId='',parent=context.root}){
  const g=group('document-board',position,parent);g.rotation.y=rotationY;
  const print=paper(content,width/height),face=box([width,height,.030],m.paper,[0,0,0],g,.002);face.name='document-board-print';face.material=[m.paper,m.paper,m.paper,m.paper,print,m.paper];face.castShadow=false;face.receiveShadow=false;
  for(const x of [-width/2-.025,width/2+.025])box([.05,height+.10,.07],m.darkWood,[x,0,.01],g,.006);
  for(const y of [-height/2-.025,height/2+.025])box([width,.05,.07],m.darkWood,[0,y,.01],g,.006);
  detail(g,detailId);g.userData.document={title:content.titleLines.join(' '),width,height};return context.register(g,'document-board');
 }
 function projectFolio({position=[0,0,0],width=.62,depth=.40,pages,detailId='',parent=context.root}){
  const g=group('open-project-folio',position,parent),pageWidth=(width-.018)/2;
  box([width+.025,.024,depth+.025],m.darkWood,[0,.012,0],g,.004);
  for(let i=0;i<2;i++){const material=paper(pages[i],pageWidth/depth),leaf=box([pageWidth,.014,depth],m.paper,[(i?1:-1)*(pageWidth+.018)/2,.031,0],g,.002);leaf.material=[m.paper,m.paper,material,m.paper,m.paper,m.paper];leaf.receiveShadow=false;}
  detail(g,detailId);return context.register(g,'project-folio');
 }
 return {documentBoard,projectFolio,artPrint};
}
