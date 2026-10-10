import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {plan} from './layout.js';
import {interiorStairCurve} from './interior-route.js';
export function buildInteriorStairwell(scene,manager,materials){
 const root=new THREE.Group();root.name='separate-interior-stairs';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:8103}),{box,rod}=kit.geometry,m=materials,F=plan.floorY,U=plan.upper.floorY,B=plan.basement.floorY;
 const bay=new THREE.Group();bay.name='open-west-stair-bay';root.add(bay);
 const open=kit.curvedStaircase({curve:interiorStairCurve,width:plan.interiorStair.width,steps:plan.interiorStair.steps,surfaceMaterial:m.oak,parent:bay});open.root.name='open-upper-to-ground-stair';
 box([.95,.18,1.35],m.oak,[-1.625,U-.09,-1.175],bay,0).name='upper-stair-entry-landing';
 // Ground base and exterior enclosure: all square bearings overlap structurally.
 const foundationBottom=plan.groundY-.70,foundationHeight=F-foundationBottom;
 box([.26,foundationHeight,7.35],m.stone,[-4.90,(F+foundationBottom)/2,1.775],bay,0).name='west-bay-stone-foundation';
 box([3.85,foundationHeight,.26],m.stone,[-3.075,(F+foundationBottom)/2,-1.90],bay,0);
 box([1.45,foundationHeight,.26],m.stone,[-4.225,(F+foundationBottom)/2,5.45],bay,0);
 box([1.485,.20,7.35],m.oak,[-4.3575,F-.10,1.775],bay,0);
 box([2.35,.18,7.35],m.darkWood,[-3.825,7.94,1.775],bay,0);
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
 box([.35,.14,1.16],m.oak,[1.175,F-.07,-2.73],cellar,0);
 kit.stairFlight({position:[1.35,F,-2.73],rotationY:Math.PI/2,width:1.06,run:2.30,drop:1.60,steps:12,undersideThickness:.26,parent:cellar});
 box([.89,.16,2.50],m.stone,[4.095,F-1.60-.08,-2.08],cellar,0);
 kit.stairFlight({position:[3.65,F-1.60,-1.43],rotationY:-Math.PI/2,width:1.06,run:2.30,drop:1.60,steps:12,undersideThickness:.26,parent:cellar});
 box([1.40,.16,1.30],m.oak,[.65,B-.08,-1.37],cellar,0);
 const ceil=3.8555;
 box([.20,ceil-B+.30,4.30],m.stone,[4.64,(ceil+B-.30)/2,-2.81],cellar,0);
 box([8.25,ceil-B+.30,.20],m.plaster,[.615,(ceil+B-.30)/2,-4.87],cellar,0);
 box([3.49,ceil-B+.30,.20],m.plaster,[2.895,(ceil+B-.30)/2,-.77],cellar,0);
 box([8.25,.18,3.06],m.darkWood,[.615,ceil+.09,-3.43],cellar,0);
 box([5.89,.18,1.24],m.darkWood,[1.795,ceil+.09,-1.28],cellar,0);
 box([.16,3.80,1.20],m.plaster,[-1.12,U+1.90,-1.30],root,0);
 box([4.69,.18,4.30],m.stone,[2.295,B-.09,-2.81],cellar,0);
 box([.18,F-B+.25,4.1],m.stone,[0,(F+B-.25)/2,-2.81],cellar,0);
 box([4.55,.18,4.1],m.oak,[-1.075,F-.09,-2.81],root,0);
 box([.18,3.85,3.2],m.plaster,[-3.45,1.96,-3.32],root,0);
 box([3.38,.18,1.45],m.oak,[2.85,F-.09,-4.075],cellar,0);
 for(let x=1.4;x<4.45;x+=.65)rod([x,F,-3.33],[x,F+.95,-3.33],.025,m.iron,cellar);rod([1.35,F+.95,-3.33],[4.49,F+.95,-3.33],.032,m.darkWood,cellar);
 kit.lantern({position:[4.30,F+.20,-2.08],scale:.62,parent:cellar}).rotation.y=-Math.PI/2;
 for(const [x,y,z] of [[-3,5.9,1.6],[-3,2.6,1.6],[.2,2.70,-2.6]]){const l=new THREE.PointLight('#ffe0ac',8,7,2);l.position.set(x,y,z);root.add(l);}
 root.userData.flights=3;root.userData.distinctStairs=true;
 return {root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
