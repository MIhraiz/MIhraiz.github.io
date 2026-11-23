import * as THREE from 'three';
import {createSceneComponents} from '../../scene-components/index.js';
import {plan} from './layout.js';
export function buildMobileRoom(scene,manager,materials){
 const root=new THREE.Group();root.name='mobile-workshop';scene.add(root);const kit=createSceneComponents({root,materials,manager,seed:1947}),m=materials,F=plan.floorY,{rod}=kit.geometry;
 const desk=kit.workbench({position:[-2.35,F,5.43],rotationY:Math.PI,width:2.10,depth:.76,height:.94}),bench=desk.root,T=desk.surface.topY;bench.name='mobile-platform-bench';
 const android=kit.androidFigure({position:[-.64,0,0],scale:1.03,parent:bench}),core=kit.moduleBlock({position:[0,0,.02],parent:bench}),ivory=new THREE.MeshStandardMaterial({color:'#e7dfca',roughness:.28,metalness:.14}),ios=kit.phone({position:[.64,0,0],width:.25,height:.5,caseMaterial:ivory,display:{title:'iOS',background:'#172a32'},parent:bench});ios.name='ios-workshop-device';
 for(const o of [android,core,ios]){kit.placeOnSurface(o,{surfaceY:T});o.traverse(n=>{if(n.isMesh)n.userData.detail='mobile';});}
 for(const [x,text,w] of [[-.64,'Android',.50],[0,'Shared Kotlin',.61],[.64,'iOS',.43]])kit.nameplate({text,width:w,height:.095,position:[x,desk.surface.centerY,desk.surface.frontZ],parent:bench,detailId:'mobile'});
 kit.nameplate({text:'KMP',width:.16,height:.066,depth:.002,position:[0,.115,.116],parent:core,detailId:'mobile'});
 for(const side of [-1,1])kit.geometry.tube([[side*.15,T+.10,.03],[side*.30,T+.03,.12],[side*.46,T+.035,.10],[side*.55,T+.16,.01]],.008,m.brass,bench);
 // Compact reference compartments are part of the same bench, not a second focal wall.
 const refs=kit.wallShelf({position:[0,.30,-.03],width:1.83,depth:.44,levels:[0],thickness:.07,parent:bench});refs.root.name='compact-mobile-reference-shelves';
 for(const [i,text] of ['Offline-first','Koin & Ktor','Jetpack Compose'].entries()){const x=(i-1)*.60;let y=refs.shelves[0].topY;for(let j=0;j<2;j++){const book=kit.book({position:[x,0,0],size:[.035,.27,.18],lying:true,color:j?'#59634a':'#795536',parent:refs.root});y=kit.placeOnSurface(book,{surfaceY:y}).max.y;}kit.nameplate({text,width:.56,height:.073,position:[x,refs.shelves[0].centerY,refs.shelves[0].frontZ],parent:refs.root,detailId:'mobile'});}
 const heading=kit.nameplate({text:'Mobile / shared foundations',width:1.95,height:.14,position:[-2.35,F+2.93,5.86],rotation:[0,Math.PI,0],detailId:'mobile'});
 const rail=kit.wallShelf({position:[-2.35,F+3.20,5.78],width:2.12,depth:.22,levels:[0],thickness:.08});rail.root.rotation.y=Math.PI;
 kit.plant({position:[-.73,rail.shelves[0].topY,0],scale:.31,parent:rail.root});kit.jug({position:[.71,rail.shelves[0].topY,0],scale:.37,parent:rail.root});
 const stool=kit.stool({position:[-3.04,F,4.75],scale:.68});stool.name='mobile-workbench-stool';
 root.userData.mobile={exhibits:['android-figure','shared-module','ios-workshop-device'],floorY:F,location:'front-left-window'};
 return {root,components:kit.components,objects:new Map([['mobile',bench]]),get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose(){kit.dispose();ivory.dispose();}};
}
