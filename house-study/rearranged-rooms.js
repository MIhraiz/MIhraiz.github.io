import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {products} from '../3d/products.js';
import {plan} from './layout.js';
import exteriorArt from '../cinematic/assets/production/exterior-4k.webp';
import {landingPosters} from './landing-artwork.js';
import {architectureBoardContent,projectFolioPages} from './workshop-content.js';
export function buildRearrangedRooms(scene,manager,materials){
 const root=new THREE.Group();root.name='ground-and-basement-rooms';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:9218}),m=materials,{group,box,rod,tube,cylinder}=kit.geometry,U={...plan.upper,floorY:plan.floorY,ceilingY:3.8555},F=U.floorY,H=U.ceilingY-F;
 const workshop=group('ground-workshop'),gaming=group('gaming-room'),hearth=group('hearth-room'),objects=new Map();
 const tag=(o,id)=>{o.traverse(n=>{if(n.isMesh)n.userData.detail=id;});objects.set(id,o);return o;};
 // Ground workshop shell; upper collection floor forms its ceiling.
 const shell=(name,floor,ceiling,{windows=false}={})=>{
  const g=group(name),h=ceiling-floor;
  box([7.82,.18,6.99],m.darkWood,[.295,floor-.09,2.615],g,0);
  box([7.82,.18,6.99],m.darkWood,[.295,ceiling+.09,2.615],g,0);
  for(let i=0;i<23;i++)box([7.45,.018,6.77/23-.004],m.oak,[.295,floor-.009,-.77+(i+.5)*6.77/23],g,.002);
  if(windows){kit.wall({position:[-3.55,floor,2.615],rotationY:Math.PI/2,width:6.99,height:h,depth:.22,openings:[{x:1.075,y:2.1,width:1.48,height:2.04}],parent:g});kit.window({position:[-3.42,floor+2.1,1.54],rotationY:Math.PI/2,width:1.48,height:2.04,parent:g});}
  else box([.22,h+.18,7.21],m.stone,[-3.55,floor+h/2,2.615],g,0);
  box([.22,h+.18,7.21],windows?m.plaster:m.stone,[4.14,floor+h/2,2.615],g,0);
  if(!windows)box([7.70,h+.18,.22],m.stone,[.295,floor+h/2,6.10],g,0);
  if(windows){
   for(const [x,w] of [[-3.2375,.525],[-.8075,.935],[2.78,2.94]])box([w,h,.22],m.plaster,[x,floor+h/2,-.77],g,0);
   box([7.7,h-2.7,.22],m.plaster,[.295,floor+(h+2.7)/2,-.77],g,0);
   kit.arch({position:[-2.1,floor,-.63],radius:.88,springHeight:1.85,parent:g});kit.arch({position:[.65,floor,-.63],radius:.70,springHeight:2.04,parent:g});
  }else{kit.portalWall({position:[.295,floor,-.77],width:7.70,height:h,depth:.22,openingX:.355,openingWidth:1.32,springHeight:1.82,material:m.stone,parent:g});kit.arch({position:[.65,floor,-.63],radius:.70,springHeight:1.82,parent:g});}
  for(const z of [.4,3.1,5.8])box([7.45,.16,.18],m.beam,[.295,ceiling-.10,z],g,.009);
  return g;
 };
 shell('ground-workshop-envelope',F,3.8555,{windows:true});
 shell('basement-lounge-envelope',plan.basement.floorY,plan.basement.ceilingY);
 const basementOffset=plan.basement.floorY-F;
 gaming.position.y=hearth.position.y=basementOffset;
 // The generic principles frame has a physical freestanding divider behind it.
 box([2.5,2.8,.18],m.plaster,[-1.6,F+1.4,2.35],workshop,0);
 // Hardware backing gives mounted objects real support in the open lounge.

 function heading(text,pos,yaw,width,parent){const g=group('exhibit-heading',pos,parent);g.rotation.y=yaw;kit.nameplate({text,width,height:.16,parent:g});}
 const backend=kit.workbench({position:[3.62,F,3.40],rotationY:-Math.PI/2,width:3.35,depth:.80,height:.94,parent:workshop});backend.root.name='backend-systems-bench';const T=backend.surface.topY;
 const units=[kit.phone({position:[-1.28,0,0],width:.22,height:.46,display:{title:'API',background:'#1b292c'},parent:backend.root}),kit.serviceUnit({position:[-.64,0,0],locked:true,parent:backend.root}),kit.serviceUnit({position:[0,0,0],parent:backend.root}),kit.queueRack({position:[.64,0,0],levels:3,parent:backend.root}),kit.databaseStack({position:[1.28,0,0],radius:.14,parent:backend.root})];
 units.forEach(o=>kit.placeOnSurface(o,{surfaceY:T}));for(const [i,text] of ['Client','Identity','Shop','Events','Data'].entries())kit.nameplate({text,width:.51,height:.085,position:[(i-2)*.64,backend.surface.centerY,backend.surface.frontZ],parent:backend.root,detailId:'backend'});
 for(let i=0;i<4;i++)tube([[-1.28+i*.64+.2,T+.10,.1],[-1.28+i*.64+.34,T+.025,.18],[-1.28+(i+1)*.64-.20,T+.10,.1]],.008,m.brass,backend.root);tag(backend.root,'backend');
 heading('Services that hold up',[4.015,F+1.93,3.40],-Math.PI/2,2.25,workshop);
 const full=kit.workbench({position:[-2.92,F,4.08],rotationY:Math.PI/2,width:2.95,depth:.84,height:.94,parent:workshop});full.root.name='full-stack-bench';
 for(const [x,id,label] of [[-.84,'flashstore','FlashStore'],[.82,'mandb','M&B']]){const laptop=kit.laptop({product:products.find(p=>p.id===id),position:[x,0,0],parent:full.root});kit.placeOnSurface(laptop,{surfaceY:full.surface.topY});kit.nameplate({text:label,width:.64,height:.095,position:[x,full.surface.centerY,full.surface.frontZ],detailId:'freelance',parent:full.root});}
 const folio=kit.projectFolio({position:[0,0,.045],pages:projectFolioPages,parent:full.root});kit.placeOnSurface(folio,{surfaceY:full.surface.topY});tag(full.root,'freelance');folio.traverse(o=>{if(o.isMesh)o.userData.detail='architecture';});kit.nameplate({text:'Design notes',width:.62,height:.095,position:[0,full.surface.centerY,full.surface.frontZ],parent:full.root,detailId:'architecture'});
 heading('Whole Product, Built Solo',[-3.31,F+1.95,4.08],Math.PI/2,2.45,workshop);
 const board=kit.documentBoard({position:[-1.45,F+1.72,2.475],width:.68,height:.82,content:architectureBoardContent,detailId:'architecture',parent:workshop});objects.set('architecture',board);
 const library=kit.wallShelf({position:[3.88,F+2.35,3.40],width:3.25,depth:.23,levels:[0],thickness:.085,parent:workshop});library.root.rotation.y=-Math.PI/2;
 for(let i=0;i<7;i++){const b=kit.book({position:[-.90+i*.19,0,0],size:[.10,.22+(i%2)*.045,.16],color:i%2?'#6a713e':'#755138',parent:library.root});kit.placeOnSurface(b,{surfaceY:library.shelves[0].topY});}kit.jug({position:[1.1,library.shelves[0].topY,0],scale:.50,parent:library.root});
 kit.lantern({position:[-3.25,F+2.60,5.50],scale:.62,parent:workshop}).rotation.y=Math.PI/2;kit.plant({position:[2.90,F,1.05],scale:.8,parent:workshop});box([3.5,.02,2.3],m.rug,[.55,F+.022,4.10],workshop,.003);
 const desk=kit.workstation({position:[2.25,F,-.27],parent:gaming});tag(desk,'games');kit.gamingChair({position:[1.55,F,.94],rotationY:2.61,parent:gaming});
 kit.lamp({position:[3.17,F+.84,-.02],scale:.60,parent:gaming});kit.plant({position:[1.27,F+.84,-.25],scale:.47,parent:gaming});
 const gamesShelf=kit.wallShelf({position:[2.25,F+2.46,-.57],width:2.48,depth:.23,levels:[0],thickness:.08,parent:gaming});
 for(let i=0;i<6;i++){const book=kit.book({position:[-.95+i*.16,0,0],size:[.08,.21+(i%3)*.03,.15],color:i%2?'#52684f':'#785945',parent:gamesShelf.root});kit.placeOnSurface(book,{surfaceY:gamesShelf.shelves[0].topY});}kit.plant({position:[.82,gamesShelf.shelves[0].topY,0],scale:.25,parent:gamesShelf.root});
 box([2.5,.024,1.5],m.rug,[2.25,F+.026,1.06],gaming,.003);heading('Still a gamer at heart',[4.01,F+2.67,1.20],-Math.PI/2,1.50,gaming);
 const hardware=kit.wallShelf({position:[3.91,F+1.05,3.50],rotationY:0,width:.80,depth:.25,levels:[0,.72],thickness:.08,parent:gaming});hardware.root.rotation.y=-Math.PI/2;
 for(const [x,color] of [[-.26,'#667a61'],[0,'#b57743'],[.26,'#778f9b']]){const h=kit.headset({position:[x,0,0],color,scale:.7,parent:hardware.root});kit.placeOnSurface(h,{surfaceY:hardware.shelves[0].topY});const mouse=kit.computerMouse({position:[x,0,0],color,scale:1.0,displayAngle:.95,parent:hardware.root});kit.placeOnSurface(mouse,{surfaceY:hardware.shelves[1].topY});}
 const retroShelf=kit.wallShelf({position:[3.82,F+2.24,3.50],width:.80,depth:.36,levels:[0],thickness:.08,parent:gaming});retroShelf.root.rotation.y=-Math.PI/2;const retro=kit.desktopMini({scale:.80,parent:retroShelf.root});kit.placeOnSurface(retro,{surfaceY:retroShelf.shelves[0].topY});
 for(const [x,content] of [[1.65,landingPosters[1]],[2.83,landingPosters[2]]])kit.documentBoard({position:[x,F+2.12,-.628],width:.55,height:.62,content,detailId:'games',parent:gaming});
 const artTexture=new THREE.TextureLoader(manager).load(exteriorArt);artTexture.colorSpace=THREE.SRGBColorSpace;const artMaterial=new THREE.MeshBasicMaterial({map:artTexture,toneMapped:false});box([1.08,.72,.045],m.darkWood,[-1.70,F+2.14,-.665],hearth,.008);const picture=kit.geometry.mesh(new THREE.PlaneGeometry(.96,.61),artMaterial,[-1.70,F+2.14,-.64],hearth);picture.castShadow=false;
 const fire=kit.fireplace({position:[-1.7,F,-.41],parent:hearth});tag(fire.root,'contact');
 const asset=new URL('../cinematic-v2/models/ArmChair_01/model-embedded.gltf',document.baseURI).href;
 kit.chair({assetUrl:asset,height:1.04,position:[-2.76,F,.62],yaw:2.80,parent:hearth,name:'hearth-left-chair'});kit.chair({assetUrl:asset,height:1.04,position:[-.64,F,.62],yaw:-2.80,parent:hearth,name:'hearth-right-chair'});
 const coffee=group('hearth-coffee-table',[-1.70,F,.88],hearth);cylinder(.47,.47,.07,m.crown,[0,.45,0],coffee);for(const x of [-.27,.27])for(const z of [-.24,.24])rod([x,0,z],[x,.415,z],.035,m.darkWood,coffee);const cup=kit.jug({position:[-.16,0,.1],scale:.32,parent:coffee});kit.placeOnSurface(cup,{surfaceY:.485});const coffeeBook=kit.book({position:[.15,0,-.08],size:[.04,.25,.17],lying:true,parent:coffee});kit.placeOnSurface(coffeeBook,{surfaceY:.485});kit.placeOnSurface(coffee,{surfaceY:F});
 const contact=kit.documentBoard({position:[-1.70,0,-.20],width:.78,height:.18,content:{eyebrow:'THE HEARTH',titleLines:["Let's build something."],sections:[],footer:'EMAIL / LINKEDIN / GITHUB / CV'},detailId:'contact',parent:hearth});kit.placeOnSurface(contact,{surfaceY:F+1.46});objects.set('contact',contact);
 const writing=kit.workbench({position:[-2.73,F,1.97],rotationY:Math.PI,width:1.10,depth:.44,height:.70,parent:hearth});kit.lamp({position:[-.37,writing.surface.topY,0],scale:.48,parent:writing.root});kit.plant({position:[3.52,F,5.70],scale:.65,parent:workshop});
 box([2.85,.02,1.75],m.rug,[-1.72,F+.025,1.00],hearth,.003);const mantelBook=kit.book({position:[-2.30,0,-.38],size:[.06,.27,.18],parent:hearth});kit.placeOnSurface(mantelBook,{surfaceY:F+1.46});kit.jug({position:[-1.20,F+1.46,-.40],scale:.4,parent:hearth});
 for(const [x,z,y] of [[1,4,F], [2.2,.6,plan.basement.floorY],[-1.7,1,plan.basement.floorY],[.5,4,plan.basement.floorY]]){const light=new THREE.PointLight('#ffe7bc',8,7,2);light.position.set(x,y+2.5,z);root.add(light);}
 root.userData.rooms={workshop:{floorY:F},gaming:{floorY:plan.basement.floorY},hearth:{floorY:plan.basement.floorY}};
 // Hobby objects belong beside gaming, on the basement's formerly empty front wall.
 const shelf=kit.wallShelf({position:[2.1,plan.basement.floorY+.85,5.76],width:3.1,depth:.65,levels:[0],parent:root});shelf.root.rotation.y=Math.PI;
 for(const [i,color] of ['#bb3024','#e88024','#a8b5b3'].entries()){const car=kit.raceCar({position:[(i-1)*.93,0,0],color,scale:.85,parent:shelf.root});kit.placeOnSurface(car,{surfaceY:shelf.shelves[0].topY});}kit.nameplate({text:'Formula 1',width:1.2,height:.11,position:[0,shelf.shelves[0].centerY,shelf.shelves[0].frontZ],parent:shelf.root,detailId:'f1'});objects.set('f1',shelf.root);
 const skin=group('basement-skin-collection',[-1.4,plan.basement.floorY+1.8,5.94]);skin.rotation.y=Math.PI;box([2.2,1.3,.06],m.darkWood,[0,0,0],skin,.008);
 kit.displayRifle({position:[0,.24,.08],scale:1.25,parent:skin});kit.displayRifle({position:[0,-.27,.08],kind:'sniper',scale:1.25,bodyColor:'#e4e2d7',accentColor:'#ea792c',parent:skin});kit.nameplate({text:'AK-47 Redline / AWP Asiimov',width:1.8,height:.09,position:[0,-.53,.036],detailId:'gaming',parent:skin});objects.set('gaming',skin);
 const blades=kit.wallShelf({position:[-1.4,plan.basement.floorY+.60,5.74],width:2.2,depth:.4,levels:[0],parent:root});blades.root.rotation.y=Math.PI;
 for(const [x,kind] of [[-.5,'butterfly'],[.5,'karambit']]){const knife=kit.knifeDisplay({position:[x,0,0],kind,parent:blades.root});kit.placeOnSurface(knife,{surfaceY:blades.shelves[0].topY});}
 for(const [i,content] of landingPosters.entries()){const board=kit.documentBoard({position:[1.05+i*.97,plan.basement.floorY+2.0,5.94],rotationY:Math.PI,width:.64,height:.87,content,parent:root});}

 const figures=kit.wallShelf({position:[-3.30,plan.basement.floorY+.82,3.80],width:1.65,depth:.36,levels:[0],parent:root});figures.root.rotation.y=Math.PI/2;
 for(const o of [kit.androidFigure({position:[-.50,0,0],scale:.63,parent:figures.root}),kit.gamepad({position:[0,0,0],parent:figures.root}),kit.terminalFigure({position:[.50,0,0],scale:.93,parent:figures.root})])kit.placeOnSurface(o,{surfaceY:figures.shelves[0].topY});kit.nameplate({text:'Play & create',width:.9,height:.09,position:[0,figures.shelves[0].centerY,figures.shelves[0].frontZ],detailId:'gaming',parent:figures.root});
 return {root,objects,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),update:t=>fire.update(t),dispose:()=>{kit.dispose();artTexture.dispose();artMaterial.dispose();}};
}
