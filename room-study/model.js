import * as THREE from 'three';
import {makeMaterials} from './materials.js';
import {products} from '../3d/products.js';
import {createSceneComponents} from '../scene-components/index.js';
import {FLOOR_Y,seating,windowSideTable} from './layout.js';

export function buildRoom(scene,manager,{includeForest=true,enclosed=false,includeNook=true,rightDoor=null,homeLayout=false,ceilingBounds=null}={}){
 const m=makeMaterials(manager),objects=new Map();
 const kit=createSceneComponents({root:scene,materials:m,manager,seed:422});
 const {group,mesh,box,cylinder,rod,tube}=kit.geometry,random=kit.random;
 const chairAsset=new URL('../cinematic-v2/models/ArmChair_01/model-embedded.gltf',document.baseURI).href;
 const phone=(product,position,width,height,parent,draft=false)=>kit.phone({product,position,width,height,parent,draft});
 const laptop=(product,position,parent,draft=false)=>kit.laptop({product,position,parent,draft});
 const book=(position,size,color,parent=scene,lying=false)=>kit.book({position,size,color,parent,lying});
 const jug=(position,scale=1,parent=scene)=>kit.jug({position,scale,parent});
 const ivy=(position,length,parent=scene)=>kit.ivy({position,length,parent});
 const plant=(position,scale=1,parent=scene)=>kit.plant({position,scale,parent});
 const stool=(position,scale=1,parent=scene)=>kit.stool({position,scale,parent});
 const lamp=(position,parent=scene,scale=1)=>kit.lamp({position,parent,scale});
 const arch=(x,z,radius,springHeight,parent)=>kit.arch({position:[x,0,z],radius,springHeight,parent});
 const windowFrame=(position,width,height,parent,rotationY=0)=>kit.window({position,width,height,parent,rotationY});
 function clickable(object,id){object.traverse(o=>{if(o.isMesh)o.userData.detail=id;});objects.set(id,object);return object;}

 const room=group('collection-room');
 // Back wall with an actual arched doorway and a connected, modeled nook.
 const wallShape=new THREE.Shape();wallShape.moveTo(-3.45,0);wallShape.lineTo(-2.98,0);wallShape.lineTo(-2.98,2.74);wallShape.absarc(-2.10,2.74,.88,Math.PI,0,true);wallShape.lineTo(-1.22,0);wallShape.lineTo(4.1,0);wallShape.lineTo(4.1,3.85);wallShape.lineTo(-3.45,3.85);wallShape.closePath();if(homeLayout)box([5.32,3.85,.22],m.plaster,[1.44,1.925,-.66],room,0);else mesh(new THREE.ExtrudeGeometry(wallShape,{depth:.22,bevelEnabled:false}),m.plaster,[0,0,-.77],room);
 if(!homeLayout)arch(-2.1,-.46,.93,2.74,room);
 for(const x of (homeLayout?[-1.02,4.03]:[-3.45,-1.02,4.03]))box([.17,3.85,.23],m.beam,[x,1.925,-.47],room,.015);
 box([ceilingBounds?ceilingBounds.right-ceilingBounds.left-.22:7.7,.19,.27],m.beam,[ceilingBounds?(ceilingBounds.left+ceilingBounds.right)/2:.30,3.76,-.39],room,.02);
 // Left wall's real window opening.
 if(!homeLayout)kit.wall({width:6.7,height:3.85,depth:.20,position:[-3.55,0,2.55],rotationY:Math.PI/2,openings:[{x:1.01,y:2.1,width:1.48,height:2.04}],parent:room});
 if(!homeLayout)windowFrame([-3.43,2.1,1.54],1.48,2.04,room,Math.PI/2);
 if(rightDoor){const wall=kit.portalWall({position:[4.14,0,2.55],width:6.8,height:3.85,depth:.2,openingX:2.55-rightDoor.z,openingWidth:rightDoor.width,springHeight:rightDoor.springHeight,parent:room});wall.rotation.y=Math.PI/2;}else box([.2,3.85,6.8],m.plaster,[4.14,1.925,2.55],room);
 const cap=ceilingBounds||{left:-3.55,right:4.15,back:-.9,front:6};
 box([cap.right-cap.left,.14,cap.front-cap.back],m.darkWood,[(cap.left+cap.right)/2,3.86,(cap.back+cap.front)/2],room,ceilingBounds?0:.008).name='continuous-collection-ceiling';
 for(const z of [.9,3.0,5.25])box([ceilingBounds?cap.right-cap.left-.22:7.6,.18,.19],m.beam,[ceilingBounds?(cap.left+cap.right)/2:.3,3.74,z],room,.014);
 for(let i=0;i<24;i++){const z=-3.8+i*.419;for(let j=0;j<5;j++){const x=-3.35+j*1.62+(i%2)*.12;let width=1.614,depth=.415,px=x,pz=z;if(enclosed){const back=z+depth/2<-.55,left=Math.max(x-width/2,homeLayout?-2.65:(back?-3.32:-3.45)),right=Math.min(x+width/2,back?-1.06:4.04),near=Math.max(z-depth/2,includeNook?-3.495:-.55),far=Math.min(z+depth/2,5.90);width=right-left;depth=far-near;if(width<=.006||depth<=.006)continue;px=(left+right)/2;pz=(near+far)/2;}const plank=box([width,.065,depth],m.oak,[px,.003,pz],room,.003);if(!enclosed)plank.rotation.y=(random()-.5)*.001;}}
 // Adjoining space is geometry, visible through the arch as the camera moves.
 if(includeNook){
 box([.16,3.85,3.2],m.plaster,[-3.4,1.925,-2.1],room);box([.16,3.85,3.2],m.plaster,[-.98,1.925,-2.1],room);
 kit.wall({width:2.26,height:3.85,depth:.17,position:[-2.19,0,-3.58],openings:[{x:-.21,y:1.87,width:1.07,height:1.85}],parent:room});windowFrame([-2.4,1.87,-3.46],1.07,1.85,room);
 for(const z of [-1.4,-2.6,-3.5])box([2.26,.14,.20],m.beam,[-2.19,3.25,z],room);
 box([2.55,.13,3.22],m.oak,[-2.15,3.83,-2.19],room);
 const nook=group('nook-desk',[-2.15,0,-2.82],room);box([1.75,.10,.63],m.crown,[0,.86,0],nook);for(const x of [-.73,.73])for(const z of [-.22,.22])rod([x,.03,z],[x,.81,z],.034,m.oak,nook);
 lamp([-.60,.92,0],nook,.65);jug([.26,.92,0],.52,nook);
 }
 const door=group('open-inner-door',[-2.97,.04,-.40],room);if(!homeLayout){door.rotation.y=-1.03;box([.7525,2.40,.095],m.oak,[.39125,1.20,0],door,.016);for(const yy of [.35,1.1,1.85])box([.72,.08,.12],m.crown,[.42,yy,.01],door);box([.065,2.4,.12],m.beam,[.80,1.2,0],door);}

 const display=kit.cabinet({position:[1.96,FLOOR_Y,-.15],parent:room}),cabinet=display.root;
 products.slice(0,3).forEach((p,i)=>{const x=[-1.02,-.37,.38][i],height=[.38,.43,.56][i],width=[.20,.23,.38][i],mount=display.shelves.upper,device=phone(p,[x,0,-.06],width,height,cabinet);kit.placeOnSurface(device,{surfaceY:mount.topY});clickable(device,'product:'+p.id);kit.nameplate({text:p.name,width:.46,height:.105,position:[x,mount.centerY,mount.frontZ],parent:cabinet,detailId:'product:'+p.id});});
 ['flashstore','mandb','baraka'].map(id=>products.find(p=>p.id===id)).forEach((p,i)=>{const x=[-1.03,0,1.03][i],mount=display.shelves.lower,device=laptop(p,[x,0,-.014],cabinet);kit.placeOnSurface(device,{surfaceY:mount.topY});clickable(device,'product:'+p.id);kit.nameplate({text:p.id==='flashstore'?'FlashStore':p.name,width:.62,height:.105,position:[x,mount.centerY,mount.frontZ],parent:cabinet,detailId:'product:'+p.id});});
 kit.placeOnSurface(lamp([1.27,0,-.07],cabinet,.75),{surfaceY:display.shelves.upper.topY});
 kit.placeOnSurface(plant([1.19,0,-.16],homeLayout?.20:.54,cabinet),{surfaceY:display.crown.topY});const hangingIvy=ivy([1.67,homeLayout?3.45:3.90,.03],homeLayout?1.15:2.24,cabinet);hangingIvy.scale.x=.74;kit.placeOnSurface(jug([.55,0,-.17],homeLayout?.28:.84,cabinet),{surfaceY:display.crown.topY});
 let bookTop=display.crown.topY;for(let j=0;j<3;j++){const item=book([.02,0,-.16],[.055,.44,.24],['#5a3b25','#695134','#4b3528'][j],cabinet,true);bookTop=kit.placeOnSurface(item,{surfaceY:bookTop}).max.y;}

 const rack=kit.wallShelf({position:[-.52,1.73,-.34],parent:room}),prototypes=rack.root;
 for(let i=0;i<2;i++){const x=i?.22:-.19,mount=rack.shelves[1],device=phone(null,[x,0,.025],.17,.32,prototypes,true);kit.placeOnSurface(device,{surfaceY:mount.topY});kit.nameplate({text:i?'Onfinity':'Omailo',width:.31,height:.085,position:[x,mount.centerY,mount.frontZ],parent:prototypes,detailId:'prototypes'});}
 const prototypeLaptop=laptop(null,[0,0,.01],prototypes,true);prototypeLaptop.scale.setScalar(.79);kit.placeOnSurface(prototypeLaptop,{surfaceY:rack.shelves[0].topY});kit.nameplate({text:'E-Commerce',width:.62,height:.085,position:[0,rack.shelves[0].centerY,rack.shelves[0].frontZ],parent:prototypes,detailId:'prototypes'});clickable(prototypes,'prototypes');
 plant([-.16,rack.shelves[2].topY+.002,0],.55,prototypes);const protoIvy=ivy([-.48,1.57,.09],.66,prototypes);protoIvy.scale.x=.65;book([.25,rack.shelves[2].topY+.035,-.03],[.055,.31,.18],'#56422b',prototypes,true);
 if(homeLayout){
  kit.nameplate({text:'Out in the world',width:1.95,height:.16,position:[0,3.07,-.331],parent:cabinet,detailId:'yard'});
  kit.nameplate({text:'Taking shape',width:1.03,height:.12,position:[-.52,3.52,-.324],parent:room,detailId:'prototypes'});
  kit.cupboard({position:[-.52,FLOOR_Y,.01],width:.95,height:1.12,depth:.38,parent:room});
  for(const [name,x,yaw] of [['window-reading-chair',-1.45,-.40],['right-reading-chair',1.03,.40]])kit.chair({assetUrl:chairAsset,height:1.12,position:[x,FLOOR_Y,5.12],yaw:Math.PI+yaw,name,parent:room});
  const table=kit.roundTable({position:[-.20,FLOOR_Y,4.87],radius:.46,height:.58,parent:room});const bowl=kit.fruitBowl({position:[0,0,0],scale:.9,parent:table.root});kit.placeOnSurface(bowl,{surfaceY:table.surface.topY});
  const basket=kit.basket({position:[1.72,FLOOR_Y,5.14],parent:room});const blanket=box([.29,.18,.28],m.linen,[0,.22,0],basket,.035);
  const side=kit.cupboard({position:[2.72,FLOOR_Y,5.64],rotationY:Math.PI,width:1.15,height:.91,depth:.45,parent:room});kit.placeOnSurface(kit.lamp({position:[-.25,0,0],scale:.57,parent:side.root}),{surfaceY:side.surface.topY});kit.placeOnSurface(kit.book({position:[.23,0,0],lying:true,size:[.05,.28,.18],parent:side.root}),{surfaceY:side.surface.topY});
  box([3.65,.025,1.72],m.rug,[-.20,FLOOR_Y+.0125,4.9],room,.004);
 }else{
  const smallStool=stool([-.54,.03,.10],1,room);plant([-.20,.64,0],.60,smallStool);let stoolBookTop=.63;for(let i=0;i<2;i++){const item=book([.16,0,.02],[.055,.33,.19],i?'#735030':'#553724',smallStool,true);stoolBookTop=kit.placeOnSurface(item,{surfaceY:stoolBookTop}).max.y;}
  seating.filter(options=>includeNook||options.name!=='nook-desk-chair').forEach(options=>kit.chair({...options,assetUrl:chairAsset,parent:room}));plant([-2.95,.04,.54],1.02,room);plant([-3.24,1.072,1.58],.72,room);
  const sideTable=kit.stool({...windowSideTable,parent:room});sideTable.name='window-side-table';kit.placeOnSurface(sideTable,{surfaceY:FLOOR_Y});
  const rug=box([4.95,.032,3.20],m.rug,[.1,.055,1.85],room,.018);rug.rotation.y=-.035;
  for(const z of [.19,3.51])for(let i=0;i<93;i++)rod([-2.33+i*.053,.048,z],[-2.33+i*.053+(random()-.5)*.025,.044,z+(z<2?-.07:.07)],.004,m.paper,room);
 }

 // A small forest beyond the real window openings supplies depth and shadows.
 if(includeForest){
 const foliageMat=new THREE.MeshStandardMaterial({color:'#6c7442',roughness:1});
 for(let i=0;i<14;i++){const x=-5-random()*4,z=-5+random()*12;const trunk=cylinder(.10,.20,5.5,m.darkWood,[x,2.6,z]);for(let j=0;j<8;j++){const l=mesh(new THREE.IcosahedronGeometry(.58+random()*.65,2),foliageMat,[x+(random()-.5)*2.0,2.8+random()*2.8,z+(random()-.5)*2]);l.scale.set(1,.55,1);l.castShadow=false;}}
 for(let i=0;i<5;i++){const x=-3.5+random()*3,z=-5-random()*3;cylinder(.10,.22,6,m.darkWood,[x,2.9,z]);plant([x,1,z],1.6);}
 box([18,.1,18],new THREE.MeshStandardMaterial({color:'#727251',roughness:1}),[-3,-.1,-1]);
 }
 return {room,objects,materials:m,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose(),door};
}
