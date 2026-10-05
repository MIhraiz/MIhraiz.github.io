import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {exteriorStairCurve} from './exterior-route.js';
import {plan} from './layout.js';
export function buildExteriorStair(scene,manager,materials){
 const root=new THREE.Group();root.name='sheltered-exterior-ascent';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:207}),m=materials,{box,rod}=kit.geometry,F=plan.floorY,U=plan.upper.floorY;
 kit.curvedStaircase({curve:exteriorStairCurve,width:plan.exteriorStair.width,steps:plan.exteriorStair.steps});
 box([1.8,.18,1.50],m.exteriorWood,[6.8,F-.09,12.50],root,0).name='front-right-stair-landing';
 box([1.8,F-plan.groundY-.18,1.50],m.stone,[6.8,(F+plan.groundY-.18)/2,12.50],root,0);
 kit.stoneWalk({from:[0,15],to:[6.8,13.15],width:1.6,startTop:plan.groundY+.09,endTop:F,groundY:plan.groundY});
 box([3.20,.18,2.30],m.exteriorWood,[.25,U-.09,9.61],root,0).name='upper-entrance-porch';
 for(const [a,b] of [[[-1.35,8.50],[-1.35,10.76]],[[-1.35,10.76],[1.85,10.76]],[[1.85,8.50],[1.85,9.20]]]){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5);for(let i=0;i<=n;i++){const x=THREE.MathUtils.lerp(a[0],b[0],i/n),z=THREE.MathUtils.lerp(a[1],b[1],i/n);rod([x,U,z],[x,U+.95,z],.024,m.exteriorWood,root);}rod([a[0],U+.95,a[1]],[b[0],U+.95,b[1]],.034,m.darkWood,root);}
 for(const t of [.06,.3,.55,.8]){const p=exteriorStairCurve.getPoint(t);kit.branch({points:[[p.x,p.y-.15,p.z],[p.x-.25,plan.groundY+.25,p.z-.25],[p.x-.9,plan.groundY,p.z-.6]],radius:.18,tip:.08});}
 for(const x of [-1.25,1.75])rod([x,U,10.62],[x,U+3.02,10.62],.06,m.exteriorWood,root);
 kit.roof({position:[.25,U+3.2,9.65],halfWidth:1.85,rise:.5,length:2.65});
 for(const t of [.15,.55,.88]){const p=exteriorStairCurve.getPoint(t),d=exteriorStairCurve.getTangent(t),n=new THREE.Vector3(d.z,0,-d.x).normalize();p.addScaledVector(n,.79);rod([p.x,p.y,p.z],[p.x,p.y+1.7,p.z],.024,m.iron,root);kit.lantern({position:[p.x,p.y+1.33,p.z],scale:.50});}
 return {root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
