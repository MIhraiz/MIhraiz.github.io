import * as THREE from 'three';
export function createSystems(context){
 const {group,mesh,box,cylinder,rod}=context.geometry,m=context.materials;
 const own=p=>{const mat=new THREE.MeshStandardMaterial(p);context.ownedMaterials.add(mat);return mat;};
 const status=own({color:'#f7c75f',emissive:'#ffb546',emissiveIntensity:.6,roughness:.38});
 function serviceUnit({position=[0,0,0],width=.43,height=.48,locked=false,parent=context.root}){
  const g=group(locked?'authentication-service':'service-unit',position,parent);
  box([width+.07,.075,.34],m.oak,[0,.0375,0],g,.010);box([width,height,.29],m.brass,[0,.075+height/2,-.005],g,.018);
  for(const x of [-width/2+.035,width/2-.035])for(const y of [.12,.075+height-.04])mesh(new THREE.SphereGeometry(.011,10,8),m.iron,[x,y,.144],g);
  for(const side of [-1,1]){const port=cylinder(.027,.027,.04,m.brass,[side*(width/2+.02),.23,0],g);port.rotation.z=Math.PI/2;}
  if(locked){box([.13,.12,.055],m.iron,[0,.27,.17],g,.008);const shackle=mesh(new THREE.TorusGeometry(.047,.009,8,24,Math.PI),m.iron,[0,.345,.17],g);box([.012,.034,.005],m.brass,[0,.27,.201],g,.002);}
  else mesh(new THREE.SphereGeometry(.030,20,12),status,[0,.075+height*.55,.15],g);
  return context.register(g,'service-unit');
 }
 function queueRack({position=[0,0,0],levels=4,parent=context.root}){
  const g=group('event-queue-rack',position,parent),h=.13*levels+.08;
  box([.51,.075,.36],m.oak,[0,.0375,0],g,.010);
  for(const x of [-.215,.215])for(const z of [-.12,.12])rod([x,.075,z],[x,h,z],.014,m.brass,g);
  for(let i=0;i<levels;i++){const y=.13+i*.13;box([.42,.070,.25],m.darkWood,[0,y,0],g,.014);box([.32,.024,.014],m.paper,[-.025,y,.133],g,.003);mesh(new THREE.SphereGeometry(.016,12,8),status,[.174,y,.143],g);}
  return context.register(g,'queue-rack');
 }
 function databaseStack({position=[0,0,0],levels=3,radius=.16,parent=context.root}){
  const g=group('database-stack',position,parent),steel=own({color:'#52656a',metalness:.65,roughness:.35});
  box([radius*2+.12,.075,radius*2+.10],m.oak,[0,.0375,0],g,.01);
  for(let i=0;i<levels;i++){const y=.15+i*.135;cylinder(radius,radius,.115,steel,[0,y,0],g);for(const yy of [y-.0575,y+.0575]){const ring=mesh(new THREE.TorusGeometry(radius,.007,8,32),m.brass,[0,yy,0],g);ring.rotation.x=Math.PI/2;}mesh(new THREE.SphereGeometry(.011,12,8),status,[0,y,radius+.004],g);}
  return context.register(g,'database-stack');
 }
 function monitor({position=[0,0,0],width=.75,height=.46,product=null,parent=context.root}){
  const g=group('desktop-monitor',position,parent);
  box([width*.45,.024,.22],m.black,[0,.012,0],g,.008);rod([0,.024,-.035],[0,.20,-.035],.020,m.iron,g);
  box([width,height,.04],m.black,[0,.16+height/2,0],g,.007);box([width-.035,height-.04,.006],m.screen,[0,.16+height/2,.024],g,.001);
  if(product){const tex=context.loadTexture(product.icon),mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false});context.ownedMaterials.add(mat);mesh(new THREE.PlaneGeometry(.15,.15),mat,[0,.16+height/2,.029],g).castShadow=false;}
  return context.register(g,'monitor');
 }
 function draftBoard({position=[0,0,0],rotationY=0,title='',statusText='',lines=[],detailId='',width=.78,height=.72,parent=context.root}){
  const g=group('framed-project-plan',position,parent);g.rotation.y=rotationY;
  const c=document.createElement('canvas');c.width=1200;c.height=1100;const ctx=c.getContext('2d');ctx.fillStyle='#d9c79d';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#80674540';ctx.lineWidth=1;for(let x=40;x<1200;x+=50){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,1100);ctx.stroke();}for(let y=40;y<1100;y+=50){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1200,y);ctx.stroke();}
  ctx.textAlign='center';ctx.fillStyle='#3d3b2e';ctx.font='100px Georgia';ctx.fillText(title,600,215);ctx.font='29px sans-serif';ctx.fillText(statusText,600,290);ctx.strokeStyle='#695840';ctx.lineWidth=5;
  for(const x of [130,465,800])ctx.strokeRect(x,395,260,175);for(const x of [390,725]){ctx.beginPath();ctx.moveTo(x,482);ctx.lineTo(x+75,482);ctx.stroke();}
  ctx.font='35px Georgia';for(const [i,label] of ['Client','Services','Data'].entries())ctx.fillText(label,260+i*335,495);
  ctx.font='35px Georgia';lines.forEach((line,i)=>ctx.fillText(line,600,710+i*72));
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);const paper=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});context.ownedMaterials.add(paper);
  box([width,height,.030],paper,[0,0,0],g,.002);for(const x of [-width/2-.025,width/2+.025])box([.05,height+.10,.07],m.darkWood,[x,0,.01],g,.008);for(const y of [-height/2-.025,height/2+.025])box([width,.05,.07],m.darkWood,[0,y,.01],g,.008);
  g.traverse(o=>{if(o.isMesh)o.userData.detail=detailId;});return context.register(g,'draft-board');
 }
 return {serviceUnit,queueRack,databaseStack,monitor,draftBoard};
}
