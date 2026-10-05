import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
export function buildMobileRoom(scene,manager,materials){
 const root=new THREE.Group();root.name='mobile-workshop';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:1947}),m=materials,{group,mesh,box,rod,cylinder,tube}=kit.geometry,F=.0355;
 // Connected to the existing collection arch at X -2.1, Z -.55.
 kit.wall({position:[-3.4,0,-2.81],width:4.08,height:3.85,depth:.16,rotationY:Math.PI/2,openings:[{x:-.06,y:2.23,width:2.35,height:1.65}]});
 kit.window({position:[-3.29,2.23,-2.75],width:2.35,height:1.65,rotationY:Math.PI/2});
 // The east side opens directly onto stairs facing the desk: no partition or arch.
 box([4.48,3.85,.17],m.plaster,[-1.075,1.925,-4.85],root);
 box([4.48,.14,4.08],m.darkWood,[-1.075,3.85,-2.81],root);
 for(const z of [-1.1,-2.7,-4.65])box([4.48,.16,.17],m.beam,[-1.075,3.65,z],root,.012);
 for(const x of [-3.26,1.13])for(const z of [-.88,-4.72])box([.12,3.60,.14],m.beam,[x,1.80,z],root,.012);
 for(let i=0;i<12;i++){const d=4.215/12,z=-4.765+(i+.5)*d;box([4.48,.065,d-.004],m.oak,[-1.075,.003,z],root,.003);}
 const desk=kit.workbench({position:[-2.94,F,-2.73],rotationY:Math.PI/2,width:3.15,depth:.72,height:.94}),bench=desk.root,mount=desk.surface;
 const android=kit.androidFigure({position:[-.70,0,.01],scale:1.14,parent:bench});kit.placeOnSurface(android,{surfaceY:mount.topY});
 const core=kit.moduleBlock({position:[0,0,.02],parent:bench});kit.placeOnSurface(core,{surfaceY:mount.topY});
 const ivory=new THREE.MeshStandardMaterial({color:'#e7dfca',roughness:.28,metalness:.14});
 const ios=kit.phone({position:[.68,0,.015],width:.27,height:.53,caseMaterial:ivory,display:{title:'iOS',background:'#172a32'},parent:bench});ios.name='ios-workshop-device';kit.placeOnSurface(ios,{surfaceY:mount.topY});
 for(const item of [android,core,ios])item.traverse(o=>{if(o.isMesh)o.userData.detail='mobile';});
 for(const [x,text,w] of [[-.70,'Android',.51],[0,'Shared Kotlin',.66],[.68,'iOS',.43]])kit.nameplate({text,width:w,height:.095,position:[x,mount.centerY,mount.frontZ],parent:bench,detailId:'mobile'});
 kit.nameplate({text:'KMP',width:.16,height:.066,depth:.002,position:[0,.115,.116],parent:core,detailId:'mobile'});
 const cableY=mount.topY;
 tube([[-.52,cableY+.23,.06],[-.43,cableY+.045,.12],[-.25,cableY+.035,.10],[-.145,cableY+.115,.02]],.010,m.brass,bench);
 tube([[.145,cableY+.115,.02],[.29,cableY+.032,.11],[.49,cableY+.033,.12],[.59,cableY+.06,.06]],.010,m.brass,bench);
 kit.plant({position:[-1.25,mount.topY,-.05],scale:.67,parent:bench});
 const cup=kit.jug({position:[1.29,mount.topY,-.08],scale:.45,parent:bench});for(let i=0;i<7;i++)rod([0,.18,0],[(i-3)*.025,.54+(i%3)*.025,(i%2)*.04],.007,m.darkWood,cup);
 let bookTop=mount.topY;for(let i=0;i<2;i++){const b=kit.book({position:[1.10,0,.09],size:[.035,.32,.19],color:i?'#6c6545':'#66503c',lying:true,parent:bench});bookTop=kit.placeOnSurface(b,{surfaceY:bookTop}).max.y;}
 const stool=kit.stool({position:[-1.93,F,-3.76],scale:.83});stool.name='mobile-workbench-stool';const stoolBounds=kit.boundsInParent(stool);box([.53,.075,.36],m.linen,[-1.93,stoolBounds.max.y+.0375,-3.76],root,.025);
 // Window-sill props sit to the sides of the central platform exhibit.
 kit.jug({position:[-3.02,1.395,-3.60],scale:.37});kit.plant({position:[-3.05,1.395,-1.80],scale:.45});
 const backShelf=kit.wallShelf({position:[.24,1.43,-4.66],width:1.72,depth:.31,levels:[0,.57,1.12],thickness:.10});
 backShelf.root.name='compact-mobile-reference-shelves';backShelf.root.scale.setScalar(.70);
 for(let shelf=0;shelf<3;shelf++){const surface=backShelf.shelves[shelf];for(let i=0;i<(shelf===0?4:6);i++){const b=kit.book({position:[-.63+i*.18,0,-.02],size:[.09,.26+(i%3)*.045,.17],color:['#526348','#7d5735','#514433'][i%3],parent:backShelf.root});kit.placeOnSurface(b,{surfaceY:surface.topY});}}
 kit.lamp({position:[.48,backShelf.shelves[0].topY,0],scale:.52,parent:backShelf.root});
 for(const [i,text] of [[0,'Offline-first'],[1,'Koin & Ktor'],[2,'Jetpack Compose']])kit.nameplate({text,width:.68,height:.083,position:[0,backShelf.shelves[i].centerY,backShelf.shelves[i].frontZ],parent:backShelf.root,detailId:'mobile'});
 kit.ivy({position:[.61,1.48,.21],length:.78,parent:backShelf.root});
 const rail=kit.wallShelf({position:[-3.18,3.20,-2.75],width:3.0,depth:.28,levels:[0],thickness:.105});rail.root.rotation.y=Math.PI/2;
 kit.jug({position:[-.92,rail.shelves[0].topY,0],scale:.50,parent:rail.root});kit.plant({position:[.95,rail.shelves[0].topY,0],scale:.38,parent:rail.root});
 kit.ivy({position:[.93,rail.shelves[0].topY+.25,.13],length:.68,parent:rail.root});
 const rug=box([2.58,.025,2.73],m.rug,[-.65,F+.019,-2.88],root,.004);rug.name='mobile-workshop-rug';
 const chest=group('workshop-storage-chest',[-2.95,F,-1.42]);box([.52,.43,.44],m.darkWood,[0,.215,0],chest,.022);box([.55,.07,.47],m.crown,[0,.465,0],chest,.016);for(const x of [-.18,.18])box([.035,.40,.012],m.brass,[x,.23,.226],chest,.003);
 // Side lighting picks out the devices without putting a lamp in the doorway.
 const daylight=new THREE.RectAreaLight('#ffe9c1',4.0,2.2,1.4);daylight.position.set(-3.18,2.18,-2.75);daylight.lookAt(-.4,1.1,-2.75);root.add(daylight);
 const fill=new THREE.PointLight('#ffe4bc',6,5,2);fill.position.set(.3,2.7,-2.9);root.add(fill);
 root.userData.mobile={bounds:{min:[-3.32,F,-4.765],max:[1.165,3.78,-.77]},desk:'joiners-workbench',exhibits:['android-figure','shared-module','ios-workshop-device']};
 return {root,components:kit.components,objects:new Map([['mobile',bench]]),get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose(){kit.dispose();ivory.dispose();}};
}
