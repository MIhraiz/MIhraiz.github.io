import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {plan} from './layout.js';
export function buildInteriorStairwell(scene,manager,materials){
 const root=new THREE.Group();root.name='stacked-interior-stairwell';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:8103}),{box,rod}=kit.geometry,m=materials,F=plan.floorY,U=plan.upper.floorY,B=plan.basement.floorY;
 // Stacked switchbacks: shared XZ footprint, independent measured elevations.
 for(const [top,drop,name] of [[U,4,'upper-to-ground'],[F,3.2,'ground-to-basement']]){
  const g=new THREE.Group();g.name=name;root.add(g);
  box([.35,.14,1.16],m.oak,[1.175,top-.07,-2.73],g,0);
  kit.stairFlight({position:[1.35,top,-2.73],rotationY:Math.PI/2,width:1.06,run:2.30,drop:drop/2,steps:12,undersideThickness:.26,parent:g});
  box([.89,.16,2.50],m.stone,[4.095,top-drop/2-.08,-2.08],g,0);
  kit.stairFlight({position:[3.65,top-drop/2,-1.43],rotationY:-Math.PI/2,width:1.06,run:2.30,drop:drop/2,steps:12,undersideThickness:.26,parent:g});
  box([1.40,.16,1.30],m.oak,[.65,top-drop-.08,-1.37],g,0);
  kit.lantern({position:[4.30,top-drop/2+1.8,-2.08],scale:.62,parent:g}).rotation.y=-Math.PI/2;
 }
 // Upper gallery rests on the mobile workshop ceiling. No slab crosses a flight.
 box([4.62,.18,4.20],m.darkWood,[-1.075,U-.09,-2.81],root,0);
 for(let i=0;i<14;i++)box([4.48,.018,.295],m.oak,[-1.075,U-.009,-4.765+(i+.5)*.30],root,.002);
 box([3.38,.18,1.45],m.oak,[2.85,U-.09,-4.075],root,0);
 box([3.38,.18,1.45],m.oak,[2.85,F-.09,-4.075],root,0);
 // Structural enclosure: continuous bearings below the cellar, up to upper roof.
 const ceil=7.8555;
 box([.20,ceil-B+.30,4.30],m.stone,[4.64,(ceil+B-.30)/2,-2.81],root,0);
 box([8.25,ceil-B+.30,.20],m.plaster,[.615,(ceil+B-.30)/2,-4.87],root,0);
 box([3.49,ceil-B+.30,.20],m.plaster,[2.895,(ceil+B-.30)/2,-.77],root,0);
 box([.20,ceil-U,4.10],m.plaster,[-3.45,(ceil+U)/2,-2.81],root,0);
 box([8.25,.18,4.30],m.darkWood,[.615,ceil+.09,-2.81],root,0);
 box([4.69,.18,4.30],m.stone,[2.295,B-.09,-2.81],root,0);
 box([.18,F-B+.25,4.1],m.stone,[0,(F+B-.25)/2,-2.81],root,0);
 // A low opaque front bearing closes the underground gallery seam.
 box([3.49,.35,.20],m.stone,[2.895,B-.12,-.77],root,0);
 for(const top of [F,U])for(const z of [-3.33]){for(let x=1.4;x<4.45;x+=.65)rod([x,top,z],[x,top+.95,z],.025,m.iron,root);rod([1.35,top+.95,z],[4.49,top+.95,z],.032,m.darkWood,root);}
 for(const y of [U+2.65,F+2.65]){const l=new THREE.PointLight('#ffe0ac',8,7,2);l.position.set(.2,y,-2.6);root.add(l);}
 root.userData.flights=4;
 return {root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
