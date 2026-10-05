import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {buildLandingCollections} from './landing-collections.js';
import {plan} from './layout.js';
export function buildGroundGallery(scene,manager,materials){
 const root=new THREE.Group();root.name='ground-collection-gallery';scene.add(root);const kit=createSceneComponents({root,materials,manager,seed:8103}),m=materials,F=plan.floorY,{box}=kit.geometry;
 box([4.70-plan.mobile.right,.18,4.20],m.oak,[(4.70+plan.mobile.right)/2,F-.09,-2.81],root,0);box([3.60,.14,4.20],m.darkWood,[2.90,3.85,-2.81],root,0);
 box([3.60,3.85,.17],m.plaster,[2.90,1.925,-4.85],root,0);box([3.60,3.85,.17],m.plaster,[2.90,1.925,-.77],root,0);
 const portal=kit.portalWall({position:[4.62,F,-2.81],width:4.08,height:3.85,depth:.65,openingWidth:1.30,openingX:-.08,springHeight:2.05,material:m.bark});portal.rotation.y=Math.PI/2;
 const frame=kit.arch({position:[4.28,F,-2.73],radius:.70,springHeight:2.05});frame.rotation.y=Math.PI/2;
 const door=kit.hingedDoor({position:[4.53,F+.012,-2.73],width:1.25,springHeight:2.04,material:m.exteriorWood});door.root.rotation.y=Math.PI/2;
 const collections=buildLandingCollections(kit,root,m,F,{includeHardware:false});kit.lantern({position:[4.22,2.25,-3.74],scale:.78}).rotation.y=-Math.PI/2;
 return {root,door:door.root,objects:collections.objects,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),update(p){const f=THREE.MathUtils.smoothstep(p,1.35,1.42),changed=Math.abs(door.root.userData.openFraction-f)>.00001;door.setOpen(f);return changed;},dispose:()=>kit.dispose()};
}
