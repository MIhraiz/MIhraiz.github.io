import humanFigureURL from '../assets/figures/kenney-human-embedded.gltf?url';
import orcFigureURL from '../assets/figures/kenney-orc-embedded.gltf?url';
import * as THREE from 'three';
import {createSceneComponents} from '../../scene-components/index.js';
import {products} from '../content/products.js';
import {plan} from './layout.js';
import exteriorArt from '../assets/art/hearth-landscape.webp';
import {posters} from './poster-artwork.js';
import {architectureBoardContent,projectFolioPages} from './workshop-content.js';
export function buildRearrangedRooms(scene,manager,materials){
 const root=new THREE.Group();root.name='ground-and-basement-rooms';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:9218}),m=materials,{group,box,rod,tube,cylinder}=kit.geometry,U={...plan.upper,floorY:plan.floorY,ceilingY:3.8555},F=U.floorY,H=U.ceilingY-F;
 const workshop=group('ground-workshop'),gaming=group('gaming-room'),hearth=group('hearth-room'),objects=new Map();
 const tag=(o,id)=>{o.traverse(n=>{if(n.isMesh)n.userData.detail=id;});objects.set(id,o);return o;};
 // Ground workshop shell; upper collection floor forms its ceiling.
 const shell=(name,floor,ceiling,{windows=false}={})=>{
  const g=group(name),h=ceiling-floor;
  box([windows?7.755:7.82,.18,windows?6.88:6.99],m.darkWood,[windows?.3275:.295,floor-.112,windows?2.67:2.615],g,0);
  if(windows)box([6.85,.135,6.99],m.darkWood,[.775,ceiling+.0675,2.615],g,0);else box([7.82,.18,6.99],m.darkWood,[.295,ceiling+.09,2.615],g,0);
  for(let i=0;i<23;i++)box([windows?7.58:7.45,.018,6.77/23-.004],m.oak,[windows?.24:.295,floor-.009,-.77+(i+.5)*6.77/23],g,.002);
  if(!windows)box([.22,h+.18,7.21],m.stone,[-3.55,floor+h/2,2.615],g,0);
  box([.22,h+.18,7.21],windows?m.plaster:m.stone,[4.14,floor+h/2,2.615],g,0);
  if(!windows)box([7.70,h+.18,.22],m.stone,[.295,floor+h/2,6.10],g,0);
  if(windows){
   kit.portalWall({position:[1.455,floor,-.77],width:5.37,height:h,depth:.22,openingX:-.805,openingWidth:1.32,springHeight:2.04,material:m.plaster,parent:g});
   kit.doorwayTrim({position:[.65,floor,-.77],width:1.32,springHeight:2.04,depth:.36,parent:g});
  }else{kit.portalWall({position:[.295,floor,-.77],width:7.70,height:h,depth:.22,openingX:.355,openingWidth:1.32,springHeight:1.82,material:m.stone,parent:g});kit.doorwayTrim({position:[.65,floor,-.77],width:1.32,springHeight:1.82,depth:.36,parent:g});}
  for(const z of [.4,3.1,5.8])box([windows?6.7:7.45,.16,.18],m.beam,[windows?.85:.295,ceiling-.10,z],g,.009);
  return g;
 };
 shell('ground-workshop-envelope',F,3.8555,{windows:true});
 shell('basement-lounge-envelope',plan.basement.floorY,plan.basement.ceilingY);
 const basementOffset=plan.basement.floorY-F;
 gaming.position.y=hearth.position.y=basementOffset;
 // The generic principles frame has a physical freestanding divider behind it.

 // Hardware backing gives mounted objects real support in the open lounge.

 function heading(text,pos,yaw,width,parent){const g=group('exhibit-heading',pos,parent);g.rotation.y=yaw;kit.nameplate({text,width,height:.16,parent:g});}
 const backend=kit.workbench({position:[3.62,F,4.08],rotationY:-Math.PI/2,width:3.10,depth:.80,height:.94,parent:workshop});backend.root.name='backend-systems-bench';const T=backend.surface.topY;
 const units=[kit.phone({position:[-1.28,0,0],width:.22,height:.46,display:{title:'API',background:'#1b292c'},parent:backend.root}),kit.serviceUnit({position:[-.64,0,0],locked:true,parent:backend.root}),kit.serviceUnit({position:[0,0,0],parent:backend.root}),kit.queueRack({position:[.64,0,0],levels:3,parent:backend.root}),kit.databaseStack({position:[1.28,0,0],radius:.14,parent:backend.root})];
 units.forEach(o=>kit.placeOnSurface(o,{surfaceY:T}));for(const [i,text] of ['Client','Identity','Shop','Events','Data'].entries())kit.nameplate({text,width:.51,height:.085,position:[(i-2)*.64,backend.surface.centerY,backend.surface.frontZ],parent:backend.root,detailId:'backend'});
 for(let i=0;i<4;i++)tube([[-1.28+i*.64+.2,T+.10,.1],[-1.28+i*.64+.34,T+.025,.18],[-1.28+(i+1)*.64-.20,T+.10,.1]],.008,m.brass,backend.root);tag(backend.root,'backend');
 heading('Services that hold up',[4.015,F+1.78,4.08],-Math.PI/2,1.55,workshop);
 const full=kit.workbench({position:[3.62,F,.75],rotationY:-Math.PI/2,width:2.65,depth:.84,height:.94,parent:workshop});full.root.name='full-stack-bench';
 for(const [x,id,label] of [[-.84,'flashstore','FlashStore'],[.82,'mandb','M&B']]){const laptop=kit.laptop({product:products.find(p=>p.id===id),position:[x,0,0],parent:full.root});kit.placeOnSurface(laptop,{surfaceY:full.surface.topY});kit.nameplate({text:label,width:.64,height:.095,position:[x,full.surface.centerY,full.surface.frontZ],detailId:'freelance',parent:full.root});}
 const folio=kit.projectFolio({position:[0,0,.045],pages:projectFolioPages,parent:full.root});kit.placeOnSurface(folio,{surfaceY:full.surface.topY});tag(full.root,'freelance');folio.traverse(o=>{if(o.isMesh)o.userData.detail='architecture';});kit.nameplate({text:'Design notes',width:.62,height:.095,position:[0,full.surface.centerY,full.surface.frontZ],parent:full.root,detailId:'architecture'});
 heading('Whole Product, Built Solo',[4.015,F+1.98,.75],-Math.PI/2,1.80,workshop);
 const board=kit.documentBoard({position:[4.015,F+2.66,.75],rotationY:-Math.PI/2,width:.82,height:.98,canvasWidth:850,content:architectureBoardContent,detailId:'architecture',parent:workshop});objects.set('architecture',board);
 const library=kit.wallShelf({position:[3.88,F+2.35,4.08],width:3.05,depth:.23,levels:[0],thickness:.085,parent:workshop});library.root.rotation.y=-Math.PI/2;
 for(let i=0;i<7;i++){const b=kit.book({position:[-.90+i*.19,0,0],size:[.10,.22+(i%2)*.045,.16],color:i%2?'#6a713e':'#755138',parent:library.root});kit.placeOnSurface(b,{surfaceY:library.shelves[0].topY});}kit.jug({position:[1.1,library.shelves[0].topY,0],scale:.50,parent:library.root});
 // A timber pilaster separates the two benches into distinct exhibits.
 box([.14,H-.02,.20],m.beam,[3.955,F+H/2,2.31],workshop,.008).name='workshop-bay-pilaster';for(const y of [.10,H-.14])box([.18,.18,.26],m.darkWood,[3.945,F+y,2.31],workshop,.008);
 kit.lantern({position:[3.87,F+2.65,2.31],scale:.62,parent:workshop}).rotation.y=-Math.PI/2;box([2.75,.02,4.8],m.rug,[.50,F+.012,2.6],workshop,.003);
 const storage=kit.cupboard({position:[-4.46,F,4.15],rotationY:Math.PI/2,width:1.20,height:1.03,depth:.43,parent:workshop});storage.root.name='west-bay-storage';kit.placeOnSurface(kit.jug({position:[-.28,0,0],scale:.34,parent:storage.root}),{surfaceY:storage.surface.topY});kit.plant({position:[.30,storage.surface.topY,0],scale:.32,parent:storage.root});
 // Desk, sign, print, rug and camera share one axis, midway between doorway trim and east wall.
 const gameX=plan.gamingAxisX,desk=kit.workstation({position:[gameX,F,-.27],parent:gaming});tag(desk,'games');kit.gamingChair({position:[gameX-.70,F,.94],rotationY:2.61,parent:gaming});
 kit.lamp({position:[gameX+.96,F+.84,-.05],scale:.52,parent:gaming});kit.plant({position:[gameX-.96,F+.84,-.05],scale:.47,parent:gaming});
 box([2.5,.024,1.5],m.rug,[gameX,F+.026,1.06],gaming,.003);heading('Still a gamer at heart',[gameX,F+2.57,-.64],0,1.20,gaming);
 kit.artPrint({...posters.duke,position:[gameX,F+2.06,-.6192],width:.40,height:.40*600/369,detailId:'games',parent:gaming});
 const hardware=kit.wallShelf({position:[3.91,F+1.05,1.45],rotationY:0,width:.80,depth:.25,levels:[0,.72],thickness:.08,parent:gaming});hardware.root.rotation.y=-Math.PI/2;
 for(const [x,color] of [[-.26,'#667a61'],[0,'#b57743'],[.26,'#778f9b']]){const h=kit.headset({position:[x,0,0],color,scale:.7,parent:hardware.root});kit.placeOnSurface(h,{surfaceY:hardware.shelves[0].topY});const mouse=kit.computerMouse({position:[x,0,0],color,scale:1.0,displayAngle:.95,parent:hardware.root});kit.placeOnSurface(mouse,{surfaceY:hardware.shelves[1].topY});}
 const retroShelf=kit.wallShelf({position:[3.85,F+2.24,1.45],width:.80,depth:.36,levels:[0],thickness:.08,parent:gaming});retroShelf.root.rotation.y=-Math.PI/2;const retro=kit.desktopMini({scale:.80,parent:retroShelf.root});kit.placeOnSurface(retro,{surfaceY:retroShelf.shelves[0].topY});
 kit.artPrint({...posters.witcher,position:[3.9892,F+2.06,2.40],rotationY:-Math.PI/2,width:.56,height:.84,detailId:'games',parent:gaming});
 const artTexture=new THREE.TextureLoader(manager).load(exteriorArt);artTexture.colorSpace=THREE.SRGBColorSpace;const artMaterial=new THREE.MeshBasicMaterial({map:artTexture,toneMapped:false});box([1.08,.72,.045],m.darkWood,[-1.70,F+2.14,-.665],hearth,.008);const picture=kit.geometry.mesh(new THREE.PlaneGeometry(.96,.61),artMaterial,[-1.70,F+2.14,-.64],hearth);picture.castShadow=false;
 const fire=kit.fireplace({position:[-1.7,F,-.41],parent:hearth});tag(fire.root,'contact');
 const asset=new URL('../models/armchair/model.gltf',document.baseURI).href;
 kit.chair({assetUrl:asset,height:1.04,position:[-2.76,F,1.35],yaw:2.60,parent:hearth,name:'hearth-left-chair'});kit.chair({assetUrl:asset,height:1.04,position:[-.64,F,1.35],yaw:-2.60,parent:hearth,name:'hearth-right-chair'});
 const coffee=kit.roundTable({position:[-1.70,F,1.60],radius:.46,height:.52,parent:hearth});coffee.root.name='hearth-coffee-table';kit.placeOnSurface(kit.jug({position:[-.14,0,.06],scale:.30,parent:coffee.root}),{surfaceY:coffee.surface.topY});kit.placeOnSurface(kit.book({position:[.14,0,-.06],lying:true,size:[.035,.25,.17],parent:coffee.root}),{surfaceY:coffee.surface.topY});
 const wood=kit.basket({position:[-2.98,F,-.13],radius:.23,height:.32,parent:hearth});for(let i=0;i<4;i++)rod([-.13,.14+i*.055,-.08],[.13,.16+i*.055,.08],.04,m.darkWood,wood);kit.hearthTools({position:[-.50,F,-.18],parent:hearth});
 const contact=kit.documentBoard({position:[-1.70,0,-.20],width:.80,height:.24,content:{titleLines:["Let's build something."],sections:[],footer:'EMAIL · LINKEDIN · GITHUB · CV'},detailId:'contact',parent:hearth});kit.placeOnSurface(contact,{surfaceY:F+1.46});objects.set('contact',contact);
 const writing=kit.cupboard({position:[-3.06,F,3.75],rotationY:Math.PI/2,width:1.35,height:.80,depth:.43,parent:hearth});kit.lamp({position:[-.35,writing.surface.topY,0],scale:.48,parent:writing.root});kit.placeOnSurface(kit.book({position:[.30,0,0],lying:true,size:[.04,.30,.2],parent:writing.root}),{surfaceY:writing.surface.topY});
 box([2.85,.02,2.35],m.rug,[-1.72,F+.025,1.68],hearth,.003);kit.jug({position:[-1.20,F+1.46,-.40],scale:.30,parent:hearth});
 for(const [x,z,y] of [[1,4,F], [2.2,.6,plan.basement.floorY],[-1.7,1,plan.basement.floorY],[.5,4,plan.basement.floorY]]){const light=new THREE.PointLight('#ffe7bc',8,7,2);light.position.set(x,y+2.5,z);root.add(light);}
 root.userData.rooms={workshop:{floorY:F},gaming:{floorY:plan.basement.floorY},hearth:{floorY:plan.basement.floorY}};
 // Matched cabinets make one coherent collection wall, rather than scattered floating shelves.
 const B=plan.basement.floorY,collections=group('basement-collections'),cars=kit.cupboard({position:[1.80,B,5.72],rotationY:Math.PI,width:2.75,height:.96,depth:.46,parent:collections}),skins=kit.cupboard({position:[-1.42,B,5.72],rotationY:Math.PI,width:2.75,height:.96,depth:.46,parent:collections});
 for(const [i,color] of ['#bb3024','#e88024','#a8b5b3'].entries()){const car=kit.raceCar({position:[(i-1)*.86,0,0],color,scale:.76,parent:cars.root});kit.placeOnSurface(car,{surfaceY:cars.surface.topY});}kit.nameplate({text:'Formula 1',width:1.1,height:.10,position:[0,.90,.276],parent:cars.root,detailId:'f1'});objects.set('f1',cars.root);
 kit.artPrint({...posters.f1,position:[1.80,B+1.96,5.9492],rotationY:Math.PI,width:.60,height:.90,detailId:'f1',parent:collections});
 const skin=group('basement-skin-collection',[-1.42,B+1.96,5.94],collections);skin.rotation.y=Math.PI;box([2.2,1.18,.07],m.darkWood,[0,0,0],skin,.008);
 kit.displayRifle({position:[0,.23,.08],scale:1.20,parent:skin});kit.displayRifle({position:[0,-.24,.08],kind:'sniper',scale:1.20,bodyColor:'#e4e2d7',accentColor:'#ea792c',parent:skin});kit.nameplate({text:'AK-47 Redline / AWP Asiimov',width:1.85,height:.08,position:[0,-.48,.039],detailId:'gaming',parent:skin});objects.set('gaming',skin);
 for(const [x,kind] of [[-.6,'butterfly'],[.6,'karambit']]){const knife=kit.knifeDisplay({position:[x,0,.02],kind,scale:.85,parent:skins.root});kit.placeOnSurface(knife,{surfaceY:skins.surface.topY});}
 const curios=kit.cupboard({position:[3.75,B,3.75],rotationY:-Math.PI/2,width:1.60,height:.88,depth:.43,parent:collections});
 for(const o of [kit.androidFigure({position:[-.50,0,0],scale:.52,parent:curios.root}),kit.gamepad({position:[0,0,0],scale:.8,parent:curios.root}),kit.terminalFigure({position:[.50,0,0],scale:.76,parent:curios.root})])kit.placeOnSurface(o,{surfaceY:curios.surface.topY});
 const figurines=kit.wallShelf({position:[3.85,B+1.66,3.75],width:1.60,depth:.40,levels:[0],thickness:.08,parent:collections});figurines.root.rotation.y=-Math.PI/2;
 for(const [x,file,name] of [[-.38,humanFigureURL,'Human adventurer'],[.38,orcFigureURL,'Orc adventurer']])kit.modelAsset({url:file,height:.36,position:[x,figurines.shelves[0].topY,0],name,parent:figurines.root});
 kit.nameplate({text:'Characters & curiosities',width:1.50,height:.105,position:[0,figurines.shelves[0].centerY,figurines.shelves[0].frontZ],detailId:'gaming',parent:figurines.root});
 return {root,objects,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),update:t=>fire.update(t),dispose:()=>{kit.dispose();artTexture.dispose();artMaterial.dispose();}};
}
