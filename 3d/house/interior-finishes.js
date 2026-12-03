import * as THREE from 'three';
import {createSceneComponents} from '../../scene-components/index.js';
import {plan} from './layout.js';
/** Below ground the walls are stone; papered walls belong to the floors above. */
export const cellarFinish={pattern:'stone',paperColor:'#857964',patternColor:'#443c30'};
export const finishFaces={east:4.525,west:-.015,north:-4.755,south:-.885};
/** Interior-facing finishes are independent of the weathered exterior shell. */
export function buildInteriorFinishes(scene,manager,materials){
 const root=new THREE.Group();root.name='house-wall-finishes';scene.add(root);const kit=createSceneComponents({root,materials,manager,seed:421}),F=plan.floorY,U=plan.upper.floorY,B=plan.basement.floorY;
 const apply=options=>kit.wallCovering({...options,parent:root});
 // Open stair bay: match both window holes; do not paper across them.
 for(const [floor,winBottom,h] of [[F,1.025,3.94],[U,.975,3.73]]){
  apply({position:[-4.783,floor,1.775],rotationY:Math.PI/2,width:7.13,height:h,panelHeight:.86,openings:[{x:.20,bottom:winBottom,width:1.65,height:1.75}]});
  apply({position:[-3.075,floor,-1.783],width:3.65,height:h,panelHeight:.86});
 }
 // Sitting-room wall and the ground entry facade retain their real windows/door.
 const windows=[{x:2.70,bottom:1.30,width:.88,height:1.40},{x:-2.60,bottom:1.30,width:1.0,height:1.40}];
 apply({position:[.30,U,5.883],rotationY:Math.PI,width:7.48,height:3.74,openings:windows});
 apply({position:[.30,F,5.893],rotationY:Math.PI,width:7.48,height:3.80,openings:[...windows,{x:.30,bottom:0,width:1.96,height:3.26,springHeight:2.28}]});
 // Carry the same botanical paper around exhibits and doorways.
 apply({position:[4.023,F,2.615],rotationY:-Math.PI/2,width:6.77,height:3.79});
 apply({position:[1.44,U,-.543],width:5.30,height:3.78});
 // Basement lounge: coursed stone, distinct from the papered floors above.
 const cellar=cellarFinish;
 apply({...cellar,position:[-3.433,B,2.615],rotationY:Math.PI/2,width:6.77,height:2.92});
 apply({...cellar,position:[4.023,B,2.615],rotationY:-Math.PI/2,width:6.77,height:2.92});
 apply({...cellar,position:[.295,B,5.983],rotationY:Math.PI,width:7.46,height:2.92});
 apply({...cellar,position:[.295,B,-.653],width:7.46,height:2.92,openings:[{x:.355,bottom:0,width:1.32,height:2.48,springHeight:1.82}]});
 // Distinct cellar descent and the generous upper landing receive the same finish.
 apply({position:[.615,F,finishFaces.north-.008],width:8.02,height:3.78});
 apply({position:[-3.353,F,-3.32],rotationY:Math.PI/2,width:3.08,height:3.78});
 for(const [floor,height] of [[B,3.20],[F,3.78]]){
  apply({...(floor===B?cellar:{}),position:[finishFaces.east+.008,floor,-2.81],rotationY:-Math.PI/2,width:4.08,height});

 }
 apply({...cellar,position:[finishFaces.west-.008,B,-2.81],rotationY:Math.PI/2,width:4.08,height:3.19});
 // Complete the side-entry wall and both faces of the continuous return.
 apply({position:[4.033,U,2.55],rotationY:-Math.PI/2,width:6.80,height:3.74,openings:[{x:1.25,bottom:0,width:1.40,height:2.75,springHeight:2.05}]});
 apply({position:[1.455,F,-.653],width:5.37,height:3.78,openings:[{x:-.805,bottom:0,width:1.32,height:2.70,springHeight:2.04}]});
 apply({position:[1.65,F,finishFaces.south+.008],rotationY:Math.PI,width:5.76,height:3.78,openings:[{x:1.0,bottom:0,width:1.32,height:2.70,springHeight:2.04}]});
 apply({position:[-1.103,F,-1.33],rotationY:Math.PI/2,width:1.20,height:3.78});
 apply({position:[-1.277,F,-1.33],rotationY:-Math.PI/2,width:1.20,height:3.78});
 apply({position:[-2.255,F,-2.017],rotationY:Math.PI,width:2.21,height:3.78});
 apply({position:[-1.033,U,-1.30],rotationY:Math.PI/2,width:1.20,height:3.73});
 apply({position:[-1.207,U,-1.30],rotationY:-Math.PI/2,width:1.20,height:3.73});
 // Wallpaper continues below both flights and follows the single lined exit arch.
 apply({...cellar,position:[2.25,B,finishFaces.north-.008],width:4.56,height:3.20});
 apply({...cellar,position:[2.25,B,finishFaces.south+.008],rotationY:Math.PI,width:4.56,height:3.20,openings:[{x:1.60,bottom:0,width:1.32,height:2.48,springHeight:1.82}]});
 for(const [floor,height] of [[F,3.78],[U,3.73]]){
  apply({position:[-4.225,floor,5.333],rotationY:Math.PI,width:1.23,height});
  apply({position:[-3.433,floor,5.67],rotationY:Math.PI/2,width:.46,height});
 }
 apply({position:[-1.743,F,7.29],rotationY:Math.PI/2,width:2.38,height:3.10,openings:[{x:0,bottom:1.63,width:1.15,height:1.10}]});
 apply({position:[1.743,F,7.29],rotationY:-Math.PI/2,width:2.38,height:3.10});
 return {root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
