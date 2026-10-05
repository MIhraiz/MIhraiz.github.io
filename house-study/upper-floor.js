import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {products} from '../3d/products.js';
import {plan} from './layout.js';
import exteriorArt from '../cinematic/assets/production/exterior-4k.webp';
import {landingPosters} from './landing-artwork.js';
import {architectureBoardContent,projectFolioPages} from './workshop-content.js';
export function buildUpperFloor(scene,manager,materials){
 const root=new THREE.Group();root.name='canopy-upper-floor';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:9218}),m=materials,{group,box,rod,tube,cylinder}=kit.geometry,U=plan.upper,F=U.floorY,H=U.ceilingY-F;
 const workshop=group('upper-workshop'),gaming=group('gaming-room'),hearth=group('hearth-room'),objects=new Map();
 const tag=(o,id)=>{o.traverse(n=>{if(n.isMesh)n.userData.detail=id;});objects.set(id,o);return o;};
 box([7.71,.18,6.99],m.darkWood,[.295,F-.105,2.615],root,0).name='upper-continuous-floor';
 box([7.71,.18,6.99],m.darkWood,[.295,U.ceilingY+.09,2.615],root,0).name='upper-continuous-ceiling';
 for(const x of [-3.40,3.99])box([.16,.18,6.85],m.darkWood,[x,F-.06,2.615],root,0);
 box([7.65,.18,.18],m.darkWood,[.295,F-.06,-.73],root,0);
 for(const [x,w] of [[-.625,5.75],[3.775,.65]])box([w,.18,.18],m.darkWood,[x,F-.06,5.96],root,0);
 for(let i=0;i<23;i++){const z=-.66+(i+.5)*6.56/23;box([7.27,.014,6.56/23-.003],m.oak,[.295,F-.007,z],root,.002);}
 kit.wall({position:[-3.45,F,2.615],rotationY:Math.PI/2,width:6.77,height:H,depth:.22,material:m.plaster,openings:[{x:1.9,y:1.87,width:1.15,height:1.45}]});
 kit.window({position:[-3.32,F+1.87,.715],rotationY:Math.PI/2,width:1.15,height:1.45});
 kit.wall({position:[4.04,F,2.615],rotationY:-Math.PI/2,width:6.77,height:H,depth:.22,material:m.plaster,openings:[{x:-1.965,y:1.85,width:1.25,height:1.35}]});
 kit.window({position:[3.90,F+1.85,.65],rotationY:-Math.PI/2,width:1.25,height:1.35});
 kit.wall({position:[.295,F,-.77],width:7.49,height:H,depth:.22,material:m.plaster,openings:[{x:-3.245,y:1.95,width:.65,height:1.30},{x:-.645,y:1.95,width:.65,height:1.30}]});
 for(const [x,w,h,y] of [[-2.95,.65,1.30,1.95],[-.35,.65,1.30,1.95]])kit.window({position:[x,F+y,-.635],width:w,height:h});
 kit.portalWall({position:[.295,F,6],width:7.49,height:H,depth:.30,openingX:2.555,openingWidth:1.2,springHeight:2.05,material:m.plaster,windows:[{x:-2.795,y:1.90,width:1.15,height:1.5}]});
 for(const [x,w] of [[-2.50,1.15]])kit.window({position:[x,F+1.90,5.865],rotationY:Math.PI,width:w,height:1.5});
 kit.portalWall({position:[.295,F,2.35],width:7.49,height:H,depth:.20,openingX:2.305,openingWidth:1.10,springHeight:2.05,material:m.plaster});kit.arch({position:[2.6,F,2.48],radius:.60,springHeight:2.05});
 const shared=kit.portalWall({position:[.35,F,.74],width:3.02,height:H,depth:.20,openingX:.36,openingWidth:1.10,springHeight:2.05,material:m.plaster});shared.rotation.y=-Math.PI/2;const arch=kit.arch({position:[.48,F,1.1],radius:.60,springHeight:2.05});arch.rotation.y=-Math.PI/2;
 for(const z of [-.60,2.35,5.80])box([7.24,.15,.17],m.beam,[.295,U.ceilingY-.10,z],root,.010);
 for(const x of [-3.30,.35,3.89])for(const z of [-.61,2.52,5.83])if(!(x===.35&&z===5.83))box([.10,H,.10],m.beam,[x,F+H/2,z],root,.008);
 function heading(text,pos,yaw,width,parent){const g=group('exhibit-heading',pos,parent);g.rotation.y=yaw;kit.nameplate({text,width,height:.16,parent:g});}
 const backend=kit.workbench({position:[.50,F,5.48],rotationY:Math.PI,width:3.35,depth:.80,height:.94,parent:workshop});backend.root.name='backend-systems-bench';const T=backend.surface.topY;
 const units=[kit.phone({position:[-1.28,0,0],width:.22,height:.46,display:{title:'API',background:'#1b292c'},parent:backend.root}),kit.serviceUnit({position:[-.64,0,0],locked:true,parent:backend.root}),kit.serviceUnit({position:[0,0,0],parent:backend.root}),kit.queueRack({position:[.64,0,0],levels:3,parent:backend.root}),kit.databaseStack({position:[1.28,0,0],radius:.14,parent:backend.root})];
 units.forEach(o=>kit.placeOnSurface(o,{surfaceY:T}));for(const [i,text] of ['Client','Identity','Shop','Events','Data'].entries())kit.nameplate({text,width:.51,height:.085,position:[(i-2)*.64,backend.surface.centerY,backend.surface.frontZ],parent:backend.root,detailId:'backend'});
 for(let i=0;i<4;i++)tube([[-1.28+i*.64+.2,T+.10,.1],[-1.28+i*.64+.34,T+.025,.18],[-1.28+(i+1)*.64-.20,T+.10,.1]],.008,m.brass,backend.root);tag(backend.root,'backend');
 heading('Services that hold up',[.5,F+1.93,5.83],Math.PI,2.25,workshop);
 const full=kit.workbench({position:[-2.92,F,4.08],rotationY:Math.PI/2,width:2.95,depth:.84,height:.94,parent:workshop});full.root.name='full-stack-bench';
 for(const [x,id,label] of [[-.84,'flashstore','FlashStore'],[.82,'mandb','M&B']]){const laptop=kit.laptop({product:products.find(p=>p.id===id),position:[x,0,0],parent:full.root});kit.placeOnSurface(laptop,{surfaceY:full.surface.topY});kit.nameplate({text:label,width:.64,height:.095,position:[x,full.surface.centerY,full.surface.frontZ],detailId:'freelance',parent:full.root});}
 const folio=kit.projectFolio({position:[0,0,.045],pages:projectFolioPages,parent:full.root});kit.placeOnSurface(folio,{surfaceY:full.surface.topY});tag(full.root,'freelance');folio.traverse(o=>{if(o.isMesh)o.userData.detail='architecture';});kit.nameplate({text:'Design notes',width:.62,height:.095,position:[0,full.surface.centerY,full.surface.frontZ],parent:full.root,detailId:'architecture'});
 heading('Whole Product, Built Solo',[-3.31,F+1.95,4.08],Math.PI/2,2.45,workshop);
 const board=kit.documentBoard({position:[-1.45,F+1.72,2.475],width:.68,height:.82,content:architectureBoardContent,detailId:'architecture',parent:workshop});objects.set('architecture',board);
 const library=kit.wallShelf({position:[.5,F+2.35,5.68],width:3.25,depth:.23,levels:[0],thickness:.085,parent:workshop});library.root.rotation.y=Math.PI;
 for(let i=0;i<7;i++){const b=kit.book({position:[-.90+i*.19,0,0],size:[.10,.22+(i%2)*.045,.16],color:i%2?'#6a713e':'#755138',parent:library.root});kit.placeOnSurface(b,{surfaceY:library.shelves[0].topY});}kit.jug({position:[1.1,library.shelves[0].topY,0],scale:.50,parent:library.root});
 kit.lamp({position:[-3.00,F+.94,5.30],scale:.6,parent:workshop});kit.plant({position:[3.52,F,3.00],scale:.8,parent:workshop});box([3.5,.02,2.3],m.rug,[.55,F+.022,4.10],workshop,.003);
 const desk=kit.workstation({position:[2.25,F,-.27],parent:gaming});tag(desk,'games');kit.gamingChair({position:[1.55,F,.94],rotationY:2.61,parent:gaming});
 kit.lamp({position:[3.17,F+.84,-.02],scale:.60,parent:gaming});kit.plant({position:[1.27,F+.84,-.25],scale:.47,parent:gaming});
 const gamesShelf=kit.wallShelf({position:[2.25,F+2.62,-.57],width:2.48,depth:.23,levels:[0],thickness:.08,parent:gaming});
 for(let i=0;i<6;i++){const book=kit.book({position:[-.95+i*.16,0,0],size:[.08,.21+(i%3)*.03,.15],color:i%2?'#52684f':'#785945',parent:gamesShelf.root});kit.placeOnSurface(book,{surfaceY:gamesShelf.shelves[0].topY});}kit.plant({position:[.82,gamesShelf.shelves[0].topY,0],scale:.43,parent:gamesShelf.root});
 box([2.5,.024,1.5],m.rug,[2.25,F+.026,1.06],gaming,.003);heading('Still a gamer at heart',[3.89,F+2.67,1.20],-Math.PI/2,1.50,gaming);
 const hardware=kit.wallShelf({position:[.60,F+1.05,-.12],rotationY:0,width:.80,depth:.25,levels:[0,.72],thickness:.08,parent:gaming});hardware.root.rotation.y=Math.PI/2;
 for(const [x,color] of [[-.26,'#667a61'],[0,'#b57743'],[.26,'#778f9b']]){const h=kit.headset({position:[x,0,0],color,scale:.7,parent:hardware.root});kit.placeOnSurface(h,{surfaceY:hardware.shelves[0].topY});const mouse=kit.computerMouse({position:[x,0,0],color,scale:1.0,displayAngle:.95,parent:hardware.root});kit.placeOnSurface(mouse,{surfaceY:hardware.shelves[1].topY});}
 const retroShelf=kit.wallShelf({position:[.60,F+2.42,-.12],width:.80,depth:.36,levels:[0],thickness:.08,parent:gaming});retroShelf.root.rotation.y=Math.PI/2;const retro=kit.desktopMini({scale:.80,parent:retroShelf.root});kit.placeOnSurface(retro,{surfaceY:retroShelf.shelves[0].topY});
 for(const [x,content] of [[1.65,landingPosters[1]],[2.83,landingPosters[2]]])kit.documentBoard({position:[x,F+2.12,-.628],width:.55,height:.62,content,detailId:'games',parent:gaming});
 const artTexture=new THREE.TextureLoader(manager).load(exteriorArt);artTexture.colorSpace=THREE.SRGBColorSpace;const artMaterial=new THREE.MeshBasicMaterial({map:artTexture,toneMapped:false});box([1.08,.72,.045],m.darkWood,[-1.70,F+2.14,-.665],hearth,.008);const picture=kit.geometry.mesh(new THREE.PlaneGeometry(.96,.61),artMaterial,[-1.70,F+2.14,-.64],hearth);picture.castShadow=false;
 const fire=kit.fireplace({position:[-1.7,F,-.41],parent:hearth});tag(fire.root,'contact');
 const asset=new URL('../cinematic-v2/models/ArmChair_01/model-embedded.gltf',document.baseURI).href;
 kit.chair({assetUrl:asset,height:1.04,position:[-2.76,F,.62],yaw:2.80,parent:hearth,name:'hearth-left-chair'});kit.chair({assetUrl:asset,height:1.04,position:[-.64,F,.62],yaw:-2.80,parent:hearth,name:'hearth-right-chair'});
 const coffee=group('hearth-coffee-table',[-1.70,F,.88],hearth);cylinder(.47,.47,.07,m.crown,[0,.45,0],coffee);for(const x of [-.27,.27])for(const z of [-.24,.24])rod([x,0,z],[x,.415,z],.035,m.darkWood,coffee);const cup=kit.jug({position:[-.16,0,.1],scale:.32,parent:coffee});kit.placeOnSurface(cup,{surfaceY:.485});const coffeeBook=kit.book({position:[.15,0,-.08],size:[.04,.25,.17],lying:true,parent:coffee});kit.placeOnSurface(coffeeBook,{surfaceY:.485});kit.placeOnSurface(coffee,{surfaceY:F});
 const contact=kit.documentBoard({position:[-1.70,0,-.20],width:.78,height:.18,content:{eyebrow:'THE HEARTH',titleLines:["Let's build something."],sections:[],footer:'EMAIL / LINKEDIN / GITHUB / CV'},detailId:'contact',parent:hearth});kit.placeOnSurface(contact,{surfaceY:F+1.46});objects.set('contact',contact);
 const writing=kit.workbench({position:[-2.73,F,1.97],rotationY:Math.PI,width:1.10,depth:.44,height:.70,parent:hearth});kit.lamp({position:[-.37,writing.surface.topY,0],scale:.48,parent:writing.root});kit.plant({position:[3.52,F,5.30],scale:.65,parent:workshop});
 box([2.85,.02,1.75],m.rug,[-1.72,F+.025,1.00],hearth,.003);const mantelBook=kit.book({position:[-2.30,0,-.38],size:[.06,.27,.18],parent:hearth});kit.placeOnSurface(mantelBook,{surfaceY:F+1.46});kit.jug({position:[-1.20,F+1.46,-.40],scale:.4,parent:hearth});
 for(const [x,z] of [[1,4], [2.2,.6],[-1.7,1]]){const light=new THREE.PointLight('#ffe7bc',8,7,2);light.position.set(x,F+2.5,z);root.add(light);}
 root.userData.rooms={workshop:{min:[-3.34,F,2.45],max:[3.93,U.ceilingY,5.89]},gaming:{min:[.45,F,-.66],max:[3.93,U.ceilingY,2.25]},hearth:{min:[-3.34,F,-.66],max:[.25,U.ceilingY,2.25]}};
 return {root,objects,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),update:t=>fire.update(t),dispose:()=>{kit.dispose();artTexture.dispose();artMaterial.dispose();}};
}
