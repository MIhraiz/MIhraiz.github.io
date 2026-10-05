import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {products} from '../3d/products.js';
import {plan} from './layout.js';
import {architectureBoardContent,projectFolioPages} from './workshop-content.js';
import {buildLandingCollections} from './landing-collections.js';

export function buildBasement(scene,manager,materials){
 const root=new THREE.Group();root.name='shared-basement-workshop';scene.add(root);
 const B=plan.basement.floorY,F=plan.floorY,S=plan.basement.stair,ceiling=plan.basement.ceilingY;
 const stone=materials.plaster.clone();stone.color.set('#aaa18c');stone.normalScale.set(.55,.55);stone.roughness=1;
 const m={...materials,stone},kit=createSceneComponents({root,materials:m,manager,seed:8103}),{group,mesh,box,rod,cylinder,tube}=kit.geometry;
 const tag=(object,id)=>{object.traverse(o=>{if(o.isMesh)o.userData.detail=id;});return object;};
 // Open upper landing opposite the mobile desk. Both flights retain 10 steps.
 const top=box([.22,.065,1.16],m.oak,[1.24,F-.0325,S.firstZ],root,.003);top.name='cellar-top-landing';
 const first=kit.stairFlight({position:[S.startX,F,S.firstZ],rotationY:Math.PI/2,width:S.width,run:2.30,drop:1.60,steps:10,supportDrop:3.38});first.name='desk-facing-stair-flight';
 const middle=box([.80,.15,2.52],m.stone,[S.landingX,F-1.60-.075,-2.08],root,.003);middle.name='cellar-turn-landing';
 kit.stairFlight({position:[S.endX,F-1.60,S.secondZ],rotationY:-Math.PI/2,width:S.width,run:2.30,drop:1.60,steps:10});
 const bottom=box([1.30,.14,1.25],m.stone,[.70,B-.07,-1.375],root,.003);bottom.name='cellar-bottom-landing';
 box([S.right-S.left+.18,.18,S.front-S.back+.18],m.stone,[(S.left+S.right)/2,B-.24,(S.back+S.front)/2],root,0).name='solid-stairwell-base';
 box([2.30,1.60,.16],m.stone,[2.50,B+.80,-2.08],root,.003);
 // Join the gaming landing to the mobile floor's actual edge. The former
 // 1.35 m start left an unguarded 18.5 cm slot beside the collection table.
 const gamingLanding={left:plan.mobile.right,right:3.15,back:S.firstZ+S.width/2+.04,front:S.front};
 box([gamingLanding.right-gamingLanding.left,.14,gamingLanding.front-gamingLanding.back],m.oak,[(gamingLanding.left+gamingLanding.right)/2,F-.07,(gamingLanding.back+gamingLanding.front)/2],root,0).name='gaming-upper-landing';
 root.userData.gamingLanding={...gamingLanding,topY:F};
 box([3.38,.065,1.38],m.oak,[2.85,F-.0325,-4.075],root,.003);
 // Solid below-ground enclosure and an open, full-height upper room connection.
 // Stairwell backing extends below the landing slabs; square bearings close
 // the side/bottom joints without altering the visible tread bevels.
 box([.18,F-B+.28,S.front-S.back+.18],m.stone,[S.left,(F+B-.28)/2,(S.back+S.front)/2],root,0).name='stairwell-west-backing';
 box([S.right-S.left+.18,F-B+.28,.18],m.stone,[(S.left+S.right)/2,(F+B-.28)/2,S.back],root,0).name='stairwell-north-backing';
 box([.18,3.85-B+.28,4.08],m.stone,[S.right,(3.85+B-.28)/2,-2.81],root,0).name='stairwell-east-backing';
 box([3.38,3.85,.17],m.plaster,[2.85,1.925,S.enclosureBack],root,.002);
 box([3.38,3.85-ceiling,.16],m.stone,[2.85,(3.85+ceiling)/2,-.84],root,.002);
 box([.64,ceiling-B+.28,.20],m.stone,[4.22,(ceiling+B-.28)/2,-.84],root,0).name='stairwell-south-backing';
 box([3.38,.14,4.08],m.darkWood,[2.85,3.85,-2.81],root,.003);
 for(const [z,end] of [[-3.41,4.42],[-2.02,3.10]]){for(let x=1.45;x<=end;x+=.72)rod([x,F,z],[x,F+.78,z],.022,m.iron,root);rod([1.37,F+.80,z],[end,F+.80,z],.028,m.darkWood,root);}
 for(const z of [-2.02,-.94])rod([3.10,F,z],[3.10,F+.80,z],.022,m.iron,root);rod([3.10,F+.80,-2.02],[3.10,F+.80,-.94],.028,m.darkWood,root);
 const lanternA=kit.lantern({position:[4.29,.75,-2.73],scale:.66});lanternA.rotation.y=-Math.PI/2;
 const lanternB=kit.lantern({position:[.22,B+1.86,-1.85],scale:.66});lanternB.rotation.y=Math.PI/2;
 // One cellar, with two exhibit walls. The north arch meets the lower landing.
 const height=ceiling-B;
 kit.portalWall({position:[.30,B-.08,-.75],width:7.62,height:height+.16,depth:.20,openingWidth:1.32,openingX:plan.basement.doorX-.30,springHeight:1.90,material:m.stone});
 kit.arch({position:[plan.basement.doorX,B,-.62],radius:.70,springHeight:1.82});
 box([1.32,.14,.20],m.stone,[plan.basement.doorX,B-.07,-.75],root,.002);
 // Unbeveled structural backing extends through floor/ceiling bearings.
 // Rounded display masonry alone left millimetre slits open to the sky.
 for(const x of [-3.40,4.00])box([.22,height+.16,5.71],m.stone,[x,B+height/2,2.005],root,0).name='cellar-continuous-side-wall';
 box([7.18,height+.16,.22],m.stone,[.30,B+height/2,4.75],root,0).name='cellar-continuous-end-wall';
 box([7.62,.16,5.71],m.darkWood,[.30,ceiling+.08,2.005],root,0).name='cellar-continuous-ceiling';
 box([7.62,.16,5.71],m.stone,[.30,B-.095,2.005],root,0).name='cellar-continuous-floor';
 for(let row=0;row<9;row++)for(let col=0;col<11;col++){const w=7.18/11,d=5.28/9;box([w-.007,.015,d-.007],m.stone,[-3.29+(col+.5)*w,B-.0075,-.64+(row+.5)*d],root,.003);}
 // Mortar is the continuous wall behind each shallow masonry course.
 for(let row=0;row<9;row++)for(let col=0;col<12;col++){const w=7.18/12,x=-3.29+(col+.5)*w,y=B+.16+row*.30;box([w-.014,.282,.045],m.stone,[x,y,4.619],root,.018);}
 for(const x of [-3.266,3.866])for(let row=0;row<9;row++)for(let col=0;col<9;col++){const d=5.28/9;box([.045,.282,d-.014],m.stone,[x,B+.16+row*.30,-.64+(col+.5)*d],root,.018);}
 // Timber ribs and restrained roots give the underground room its own character.
 for(const z of [.35,2.12,4.45]){if(z!==2.12){box([.18,height,.22],m.darkWood,[-3.17,B+height/2,z],root,.025);box([.18,height,.22],m.darkWood,[3.77,B+height/2,z],root,.025);}const points=[];for(let i=0;i<=24;i++){const x=-3.12+i*6.84/24;points.push([x,ceiling-.19+.10*Math.sin(i/24*Math.PI),z]);}tube(points,.085,m.beam,root);}
 kit.branch({points:[[-3.25,ceiling-.10,.20],[-2.2,ceiling-.04,.55],[-1.4,ceiling-.12,1.10]],radius:.10,tip:.018});
 kit.branch({points:[[3.86,ceiling-.20,3.9],[3.05,ceiling-.08,3.8],[2.15,ceiling-.12,3.2]],radius:.12,tip:.024});
 function heading(text,position,rotationY,width=2.2){const g=group('wall-exhibit-title',position);g.rotation.y=rotationY;kit.nameplate({text,width,height:.20,depth:.015,position:[0,0,0],parent:g});return g;}
 heading('Services that hold up',[-.85,B+1.95,4.59],Math.PI,2.15);
 heading('Whole Product, Built Solo',[3.84,B+1.95,2.10],-Math.PI/2,2.35);
 const backend=kit.workbench({position:[-.85,B,4.20],rotationY:Math.PI,width:3.95,depth:.84,height:.97}),backendRoot=backend.root,T=backend.surface.topY;
 backendRoot.name='backend-systems-bench';
 const client=kit.phone({position:[-1.47,0,0],width:.23,height:.48,display:{title:'API',background:'#1b292c'},parent:backendRoot});
 const auth=kit.serviceUnit({position:[-.76,0,0],locked:true,parent:backendRoot});
 const shop=kit.serviceUnit({position:[-.02,0,0],parent:backendRoot});
 const queue=kit.queueRack({position:[.76,0,0],parent:backendRoot});
 const data=kit.databaseStack({position:[1.49,0,0],parent:backendRoot});
 const backendExhibits=[client,auth,shop,queue,data];for(const o of backendExhibits)kit.placeOnSurface(o,{surfaceY:T});
 for(const [x,text,w] of [[-1.47,'Client',.49],[-.76,'Identity',.58],[-.02,'Shop',.46],[.76,'Events',.51],[1.49,'Data',.45]])kit.nameplate({text,width:w,height:.10,position:[x,backend.surface.centerY,backend.surface.frontZ],parent:backendRoot,detailId:'backend'});
 const pulseMaterial=new THREE.MeshBasicMaterial({color:'#ffcf73',toneMapped:false}),pulses=[];
 for(const [a,b] of [[-1.33,-1.005],[-.515,-.265],[.225,.505],[1.015,1.30]]){const points=[[a,T+.23,.015],[a+(b-a)*.32,T+.16,.10],[a+(b-a)*.67,T+.16,.10],[b,T+.23,.015]],curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));tube(points,.012,m.brass,backendRoot);const pulse=mesh(new THREE.SphereGeometry(.014,10,8),pulseMaterial,[0,0,0],backendRoot);pulse.castShadow=false;pulse.userData.dynamic=true;pulses.push({pulse,curve});}
 tag(backendRoot,'backend');
 const library=kit.wallShelf({position:[-.85,B+2.30,4.48],width:3.35,depth:.26,levels:[0],thickness:.10});library.root.rotation.y=Math.PI;
 for(let i=0;i<5;i++){const b=kit.book({position:[-1.20+i*.20,0,0],size:[.11,.22+(i%2)*.025,.18],color:['#595c3c','#795934','#554232'][i%3],parent:library.root});kit.placeOnSurface(b,{surfaceY:library.shelves[0].topY});}
 kit.jug({position:[1.10,library.shelves[0].topY,0],scale:.46,parent:library.root});
 kit.lamp({position:[-2.77,B+.97,4.25],scale:.69});
 const archive=kit.wallShelf({position:[-2.90,B+.60,2.45],width:1.45,depth:.34,levels:[0,.53,1.09],thickness:.10});archive.root.rotation.y=Math.PI/2;
 for(let level=0;level<3;level++)for(let i=0;i<5;i++){const b=kit.book({position:[-.51+i*.205,0,-.02],size:[.10,.28+(i%2)*.04,.20],color:['#624731','#5c6144','#77603d'][i%3],parent:archive.root});kit.placeOnSurface(b,{surfaceY:archive.shelves[level].topY});}
 kit.nameplate({text:'Architecture notes',width:.89,height:.09,position:[0,archive.shelves[1].centerY,archive.shelves[1].frontZ],parent:archive.root,detailId:'backend'});
 const systemsStool=kit.stool({position:[-.85,B,2.97],scale:.72});systemsStool.name='systems-bench-stool';
 const full=kit.workbench({position:[3.48,B,2.10],rotationY:-Math.PI/2,width:2.95,depth:.84,height:.97}),fullRoot=full.root;fullRoot.name='full-stack-bench';
 const flash=products.find(p=>p.id==='flashstore');
 const storefront=kit.laptop({product:flash,position:[-.84,0,0],parent:fullRoot});storefront.name='full-stack-storefront';
 const folio=kit.projectFolio({position:[0,0,.045],pages:projectFolioPages,detailId:'architecture',parent:fullRoot});
 const mandb=kit.laptop({position:[.82,0,0],product:products.find(p=>p.id==='mandb'),parent:fullRoot});mandb.name='full-stack-mandb';
 const fullExhibits=[storefront,folio,mandb];for(const o of fullExhibits)kit.placeOnSurface(o,{surfaceY:full.surface.topY});
 for(const [x,text,w] of [[-.84,'FlashStore.ps',.72],[.82,'M&B',.54]])kit.nameplate({text,width:w,height:.10,position:[x,full.surface.centerY,full.surface.frontZ],parent:fullRoot,detailId:'freelance'});
 tag(fullRoot,'freelance');tag(folio,'architecture');
 kit.nameplate({text:'Design notes',width:.62,height:.10,position:[0,full.surface.centerY,full.surface.frontZ],parent:fullRoot,detailId:'architecture'});
 const architectureBoard=kit.documentBoard({position:[3.81,B+1.59,3.85],rotationY:-Math.PI/2,content:architectureBoardContent,detailId:'architecture',width:.68,height:.82});
 const lamp=kit.lamp({position:[3.48,B+.97,.77],scale:.66});
 const drafts=kit.wallShelf({position:[3.77,B+2.30,2.15],width:2.85,depth:.25,levels:[0],thickness:.10});drafts.root.rotation.y=-Math.PI/2;
 const drawings=group('rolled-product-plans',[-1.02,0,0],drafts.root);for(let i=0;i<3;i++){const roll=cylinder(.027,.027,.44,m.paper,[0,.027+i*.055,0],drawings);roll.rotation.z=Math.PI/2;}kit.placeOnSurface(drawings,{surfaceY:drafts.shelves[0].topY});
 for(let i=0;i<5;i++){const b=kit.book({position:[-.53+i*.18,0,0],size:[.09,.23+(i%2)*.04,.16],color:i%2?'#716147':'#54563a',parent:drafts.root});kit.placeOnSurface(b,{surfaceY:drafts.shelves[0].topY});}
 kit.jug({position:[.96,drafts.shelves[0].topY,0],scale:.45,parent:drafts.root});
 const projectStool=kit.stool({position:[2.14,B,3.20],scale:.72});projectStool.name='full-stack-stool';
 box([3.6,.018,2.55],m.rug,[-.45,B+.009,1.55],root,.003);
 const chest=group('cellar-storage-chest',[-2.9,B,.4]);box([.70,.49,.47],m.darkWood,[0,.245,0],chest,.024);box([.74,.075,.51],m.crown,[0,.5275,0],chest,.012);for(const x of [-.24,.24])box([.035,.45,.012],m.brass,[x,.25,.24],chest,.002);
 kit.jug({position:[-2.86,B+.565,.40],scale:.65});
 const lantern=kit.lantern({position:[-3.06,B+2.15,.65],scale:.84});lantern.rotation.y=Math.PI/2;
 const wash=new THREE.RectAreaLight('#ffdeb0',4.2,4.0,1.0);wash.position.set(-.8,ceiling-.22,2.9);wash.lookAt(-.85,B+1.1,4.20);root.add(wash);
 const productsWash=new THREE.RectAreaLight('#ffe3b8',3.6,2.6,1.0);productsWash.position.set(1.9,ceiling-.25,2.10);productsWash.lookAt(3.48,B+1.1,2.1);root.add(productsWash);
 const landingCollections=buildLandingCollections(kit,root,m,F);
 root.userData.basement={floorY:B,ceilingY:ceiling,exhibits:['backend','freelance'],stairs:{steps:20,totalDrop:3.20},schematic:true};
 return {root,components:kit.components,objects:new Map([['backend',backendRoot],['freelance',fullRoot],['architecture',architectureBoard],...landingCollections.objects]),get ready(){return kit.ready;},optimize:()=>kit.optimize(),update(time){pulses.forEach(({pulse,curve},i)=>pulse.position.copy(curve.getPoint((time*.24+i*.21)%1)));},dispose(){kit.dispose();stone.dispose();pulseMaterial.dispose();}};
}
