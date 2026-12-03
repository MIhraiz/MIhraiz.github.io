import {cellarFinish} from './interior-finishes.js';
import {buildStairLandingLife} from './stair-landing-life.js';
import * as THREE from 'three';
import {createSceneComponents} from '../../scene-components/index.js';
import {plan} from './layout.js';
import {interiorStairCurve} from './interior-route.js';
export function buildInteriorStairwell(scene,manager,materials){
 const root=new THREE.Group();root.name='separate-interior-stairs';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:8103}),{box,rod}=kit.geometry,m=materials,F=plan.floorY,U=plan.upper.floorY,B=plan.basement.floorY;
 const bay=new THREE.Group();bay.name='open-west-stair-bay';root.add(bay);
 const open=kit.curvedStaircase({curve:interiorStairCurve,width:plan.interiorStair.width,steps:plan.interiorStair.steps,surfaceMaterial:m.oak,parent:bay});open.root.name='open-upper-to-ground-stair';
 box([.95,.18,1.35],m.oak,[-1.625,U-.09,-1.175],bay,0).name='upper-stair-entry-landing';
 // Ground base and exterior enclosure: all square bearings overlap structurally.
 const foundationBottom=plan.groundY-.70,foundationTop=F-.04,foundationHeight=foundationTop-foundationBottom;
 box([.26,foundationHeight,7.35],m.stone,[-4.90,(foundationTop+foundationBottom)/2,1.775],bay,0).name='west-bay-stone-foundation';
 box([3.85,foundationHeight,.26],m.stone,[-3.075,(foundationTop+foundationBottom)/2,-1.90],bay,0);
 box([1.45,foundationHeight,.26],m.stone,[-4.225,(foundationTop+foundationBottom)/2,5.45],bay,0);
 box([1.55,.20,7.35],m.darkWood,[-4.325,F-.122,1.775],bay,0).name='west-bay-floor-backing';
 const stride=6.77/23;
 for(let i=-4;i<23;i++){const back=Math.max(-1.90,-.77+i*stride+.002),front=Math.min(5.34,-.77+(i+1)*stride-.002);if(front<=back)continue;box([1.24,.018,front-back],m.oak,[-4.17,F-.009,(back+front)/2],bay,.002).name='west-bay-finish-plank';}
 // The collection owns one continuous ceiling across this bay and the upper landing.
 kit.wall({position:[-4.90,F,1.775],rotationY:Math.PI/2,width:7.35,height:7.82,depth:.22,openings:[{x:.20,y:1.90,width:1.65,height:1.75},{x:.20,y:5.85,width:1.65,height:1.75}],material:m.exteriorPlaster,parent:bay});
 for(const y of [F+1.90,U+1.85])kit.window({position:[-4.76,y,1.575],rotationY:Math.PI/2,width:1.65,height:1.75,parent:bay});
 box([3.85,7.82,.22],m.plaster,[-3.075,F+3.91,-1.90],bay,0);
 box([1.45,7.82,.22],m.plaster,[-4.225,F+3.91,5.45],bay,0);
 box([.22,7.82,.76],m.plaster,[-3.55,F+3.91,5.82],bay,0);
 // Rail follows the true upper-floor aperture, leaving the arch/landing open.
 for(let z=.05;z<=5.35;z+=.55)rod([-2.67,U,z],[-2.67,U+.98,z],.025,m.darkWood,bay);
 rod([-2.67,U+.98,-.15],[-2.67,U+.98,5.40],.044,m.oak,bay);
 box([.14,.20,5.65],m.beam,[-2.68,U-.06,2.625],bay,0);
 for(const y of [1.9,5.5])kit.lantern({position:[-4.64,y,3.60],scale:.68,parent:bay}).rotation.y=Math.PI/2;
 // The cellar has its own enclosed east-side switchback, not an extension of this stair.
 const cellar=new THREE.Group();cellar.name='independent-cellar-stair';root.add(cellar);
 // Meet the landing finish at x=1.20 without a second exposed top face.
 box([.15,.14,1.16],m.oak,[1.275,F-.07,-2.73],cellar,0);
 kit.stairFlight({position:[1.35,F,-2.73],rotationY:Math.PI/2,width:1.06,run:2.30,drop:1.60,steps:12,undersideThickness:.26,treadMaterial:m.oak,structureMaterial:m.darkWood,parent:cellar});
 box([.884,.16,2.50],m.oak,[4.098,F-1.60-.08,-2.08],cellar,0);
 kit.stairFlight({position:[3.65,F-1.60,-1.43],rotationY:-Math.PI/2,width:1.06,run:2.30,drop:1.60,steps:12,undersideThickness:.26,omitLastTread:true,treadMaterial:m.oak,structureMaterial:m.darkWood,parent:cellar});

 const ceil=3.8555;
 box([.20,ceil-B+.30,4.30],m.stone,[4.64,(ceil+B-.30)/2,-2.81],cellar,0);
 box([8.25,ceil-B+.30,.20],m.plaster,[.615,(ceil+B-.30)/2,-4.87],cellar,0);
 box([3.31,ceil-B+.30,.20],m.plaster,[3.085,(ceil+B-.30)/2,-.77],cellar,0);
 box([8.25,.18,3.06],m.darkWood,[.615,ceil+.09,-3.43],cellar,0);
 box([5.89,.18,1.24],m.darkWood,[1.795,ceil+.09,-1.28],cellar,0);
 box([.16,3.80,1.20],m.plaster,[-1.12,U+1.90,-1.30],root,0);
 box([4.69,.18,4.19],m.oak,[2.295,B-.09,-2.865],cellar,0).name='single-cellar-floor';
 box([.18,F-B+.21,4.1],m.stone,[-.12,(F+B-.29)/2,-2.81],cellar,0);
 box([4.75,.18,4.10],m.darkWood,[-1.175,F-.112,-2.82],root,0).name='landing-floor-backing';
 for(let i=-14;i<0;i++){const back=Math.max(-4.77,-.77+i*stride+.002),front=Math.min(-.77,-.77+(i+1)*stride-.002);if(front>back)box([4.75,.018,front-back],m.oak,[-1.175,F-.009,(back+front)/2],root,.002).name='landing-finish-plank';}
 box([.16,3.82,1.20],m.plaster,[-1.19,F+1.91,-1.33],root,0).name='continuous-ground-return-wall';
 box([.18,3.85,3.2],m.plaster,[-3.45,1.96,-3.32],root,0);
 box([3.34,.18,1.45],m.oak,[2.87,F-.09,-4.075],cellar,0);
 // Close the unused pocket left of the first descending flight, beneath the display ledge.
 // All structure stays behind its front edge, outside both stair walking widths.
 const side=plan.basement.sideEnclosure,enclosure=new THREE.Group();enclosure.name='cellar-left-side-enclosure';cellar.add(enclosure);
 const sideHeight=F-side.deckThickness-B,sideLeft=side.left-side.wallThickness,sideWidth=side.right-sideLeft;
 box([sideWidth,sideHeight,side.wallThickness],m.plaster,[(sideLeft+side.right)/2,B+sideHeight/2,side.front-side.wallThickness/2],enclosure,0);
 const returnDepth=side.front-side.wallThickness-side.back;
 box([side.wallThickness,sideHeight,returnDepth],m.plaster,[side.left-side.wallThickness/2,B+sideHeight/2,side.back+returnDepth/2],enclosure,0);
 kit.wallCovering({...cellarFinish,position:[(sideLeft+side.right)/2,B,side.front+.003],width:sideWidth+.022,height:sideHeight,parent:enclosure});
 kit.wallCovering({...cellarFinish,position:[sideLeft-.003,B,(side.back+side.front)/2],rotationY:-Math.PI/2,width:side.front-side.back+.022,height:sideHeight,parent:enclosure});
 for(let x=1.4;x<4.45;x+=.65)rod([x,F,-3.33],[x,F+.95,-3.33],.025,m.iron,cellar);rod([1.35,F+.95,-3.33],[4.49,F+.95,-3.33],.032,m.darkWood,cellar);
 buildStairLandingLife(kit,cellar,m,F,B);
 for(const [x,y,z] of [[-3,5.9,1.6],[-3,2.6,1.6],[.2,2.70,-2.6]]){const l=new THREE.PointLight('#ffe0ac',8,7,2);l.position.set(x,y,z);root.add(l);}
 root.userData.flights=3;root.userData.distinctStairs=true;
 return {root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
