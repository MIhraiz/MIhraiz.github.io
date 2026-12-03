import * as THREE from 'three';
import {whenFontsReady} from './canvas-text.js';

const archShape=(width,spring)=>{const r=width/2,s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,spring);s.absarc(0,spring,r,0,Math.PI,false);s.lineTo(-r,0);return s;};

export function createEntrance(context){
 const {group,box,mesh,cylinder,rod}=context.geometry,m=context.materials;
 function portalWall({position=[0,0,0],width=4,height=3.2,depth=.2,openingWidth=1.6,springHeight=1.85,openingX=0,windows=[],material=m.plaster,parent=context.root}){
  const r=openingWidth/2;if(r<=0||height<=springHeight+r||Math.abs(openingX)+r>=width/2)throw new Error('Portal must fit the wall.');
  const s=new THREE.Shape();s.moveTo(-width/2,0);s.lineTo(openingX-r,0);s.lineTo(openingX-r,springHeight);s.absarc(openingX,springHeight,r,Math.PI,0,true);s.lineTo(openingX+r,0);s.lineTo(width/2,0);s.lineTo(width/2,height);s.lineTo(-width/2,height);s.closePath();
  for(const {x,y,width:w,height:h} of windows){if(x-w/2<=-width/2||x+w/2>=width/2||y-h/2<=0||y+h/2>=height||(x+w/2>openingX-r&&x-w/2<openingX+r))throw new Error('Portal windows must clear the door and wall edges.');const hole=new THREE.Path();hole.moveTo(x-w/2,y-h/2);hole.lineTo(x-w/2,y+h/2);hole.lineTo(x+w/2,y+h/2);hole.lineTo(x+w/2,y-h/2);hole.closePath();s.holes.push(hole);}
  const g=group('portal-wall',position,parent);mesh(new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false}),material,[0,0,-depth/2],g);return context.register(g,'portal-wall');
 }
 function hingedDoor({position=[0,0,0],width=1.58,springHeight=1.85,parent=context.root,material=m.darkWood,openAngle=Math.PI*.53}){
  const root=group('hinged-entrance-door',position,parent),pivot=group('door-leaf',[-width/2,0,0],root);
  context.register(pivot,'door-leaf');
  const leaf=mesh(new THREE.ExtrudeGeometry(archShape(width,springHeight),{depth:.085,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),material,[width/2,0,-.0425],pivot);leaf.name='solid-arched-door';
  // Narrow recessed grooves rather than overlapping duplicate wood faces.
  for(let i=1;i<8;i++){const x=i*width/8,y=springHeight+Math.sqrt(Math.max(0,(width/2)**2-(x-width/2)**2));box([.005,y-.07,.004],m.iron,[x,(y+.015)/2,.049],pivot,.001);}
  for(const y of [.38,1.38]){box([width*.81,.075,.027],m.iron,[width*.47,y,.066],pivot,.01);for(const x of [.13,width*.75])mesh(new THREE.SphereGeometry(.019,10,6),m.brass,[x,y,.089],pivot);}
  box([.06,.23,.023],m.iron,[width-.20,1.05,.068],pivot,.012);
  mesh(new THREE.TorusGeometry(.052,.010,10,28),m.iron,[width-.20,1.04,.10],pivot);
  for(const y of [.37,1.39])cylinder(.025,.025,.17,m.iron,[.018,y,0],pivot);
  root.userData.openFraction=0;context.register(root,'hinged-door');
  return {root,pivot,setOpen(value){const t=THREE.MathUtils.clamp(value,0,1);root.userData.openFraction=t;pivot.rotation.y=openAngle*t;}};
 }
 function lantern({position=[0,0,0],scale=1,parent=context.root}){
  const g=group('brass-lantern',position,parent);g.scale.setScalar(scale);
  box([.12,.40,.065],m.iron,[0,.04,-.18],g);rod([0,.18,-.14],[0,.31,.02],.021,m.iron,g);
  for(const y of [-.27,.19])box([.25,.045,.22],m.iron,[0,y,0],g,.012);
  for(const x of [-.105,.105])for(const z of [-.09,.09])rod([x,-.25,z],[x*.8,.17,z*.8],.012,m.brass,g);
  const glow=new THREE.MeshStandardMaterial({color:'#ffda89',emissive:'#ffa935',emissiveIntensity:2.2,roughness:.8});context.ownedMaterials.add(glow);
  mesh(new THREE.CylinderGeometry(.044,.055,.30,16),glow,[0,-.04,0],g);
  mesh(new THREE.ConeGeometry(.185,.14,4),m.iron,[0,.265,0],g).rotation.y=Math.PI/4;
  const light=new THREE.PointLight('#ffce83',6,4,2);light.position.set(0,0,.15);g.add(light);return context.register(g,'lantern');
 }
 function certificate({position=[0,0,0],rotationY=0,parent=context.root,title=['A personal','statement.'],eyebrow='A PERSONAL STATEMENT',lines=[],name='',subtitle='',seal='•',sealImage='',detailId=''}){
  const g=group('welcome-certificate',position,parent);g.rotation.y=rotationY;
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1600;const c=canvas.getContext('2d');
  const gradient=c.createRadialGradient(540,650,70,600,800,1000);gradient.addColorStop(0,'#f1dfb5');gradient.addColorStop(1,'#b99b65');c.fillStyle=gradient;c.fillRect(0,0,1200,1600);
  for(let i=0;i<11000;i++){c.fillStyle=i%2?'#633b2010':'#fff3cd26';c.fillRect(context.random()*1200,context.random()*1600,1+context.random()*2,1+context.random()*2);}
  c.strokeStyle='#79572f';c.lineWidth=3;c.strokeRect(73,78,1054,1444);c.lineWidth=1;c.strokeRect(91,96,1018,1408);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);
  // Engraved botanical branches flank the signature.
  for(const side of [-1,1]){c.save();c.translate(600,1150);c.scale(side,1);c.strokeStyle='#746341';c.fillStyle='#746341';c.lineWidth=3;c.beginPath();c.moveTo(60,0);c.bezierCurveTo(190,-12,400,-30,420,-120);c.stroke();for(let i=0;i<8;i++){const t=i/8,x=90+310*t,y=-4-62*t*t;c.save();c.translate(x,y);c.rotate(-t*.5);c.beginPath();c.ellipse(-4,-20,8,25,.5,0,Math.PI*2);c.fill();c.restore();}c.restore();}
  const sealY=1398,sealRadius=78,portrait=sealImage?new Promise((resolve,reject)=>new THREE.ImageLoader(context.manager).load(sealImage,resolve,undefined,reject)):null;
  // Large type: the sign is small on the door and read from two metres away.
  whenFontsReady(context,async()=>{const image=await portrait;
   c.textAlign='center';c.fillStyle='#594428';c.font='500 36px "DM Sans", sans-serif';c.fillText(eyebrow,600,236);c.fillRect(420,286,360,3);
   c.fillStyle='#3a3527';c.font='italic 140px Fraunces, Georgia, serif';title.forEach((line,i)=>c.fillText(line,600,500+i*160));
   c.font='58px Fraunces, Georgia, serif';c.fillStyle='#4f3d27';lines.forEach((line,i)=>c.fillText(line,600,850+i*84,980));
   c.font='italic 72px Fraunces, Georgia, serif';c.fillText(name,600,1238);c.font='500 32px "DM Sans", sans-serif';c.fillText(subtitle,600,1292,960);
   c.fillStyle='#742e20';c.beginPath();c.arc(600,sealY,sealRadius,0,Math.PI*2);c.fill();c.strokeStyle='#bb8351';c.lineWidth=4;c.beginPath();c.arc(600,sealY,sealRadius-10,0,Math.PI*2);c.stroke();
   if(image){const r=sealRadius-13,side=Math.min(image.width,image.height);c.save();c.beginPath();c.arc(600,sealY,r,0,Math.PI*2);c.clip();c.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,600-r,sealY-r,r*2,r*2);c.restore();}
   else{c.fillStyle='#d0a86d';c.font='italic 50px Fraunces, Georgia, serif';c.fillText(seal,600,sealY+17);}
   texture.needsUpdate=true;
  });
  const face=new THREE.MeshStandardMaterial({map:texture,roughness:.9,emissive:'#ffffff',emissiveMap:texture,emissiveIntensity:.34});context.ownedMaterials.add(face);
  box([1.10,1.48,.038],face,[0,0,0],g,.002).userData.detail=detailId;
  const outer=new THREE.Shape();outer.moveTo(-.62,-.81);outer.lineTo(.62,-.81);outer.lineTo(.62,.81);outer.lineTo(-.62,.81);outer.closePath();const inner=new THREE.Path();inner.moveTo(-.554,-.744);inner.lineTo(-.554,.744);inner.lineTo(.554,.744);inner.lineTo(.554,-.744);inner.closePath();outer.holes.push(inner);
  const frame=mesh(new THREE.ExtrudeGeometry(outer,{depth:.065,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:3}),m.brass,[0,0,-.035],g);frame.userData.detail=detailId;
  for(const x of [-.587,.587])for(const y of [-.775,.775]){const rosette=mesh(new THREE.TorusGeometry(.022,.006,8,18),m.brass,[x,y,.050],g);rosette.userData.detail=detailId;}
  return context.register(g,'certificate');
 }
 return {portalWall,hingedDoor,lantern,certificate};
}
