import * as THREE from 'three';
import {createSceneComponents} from '../scene-components/index.js';
import {exteriorStairCurve} from './exterior-route.js';
import {plan} from './layout.js';
export function buildExteriorStair(scene,manager,materials){
 const root=new THREE.Group();root.name='sheltered-exterior-ascent';scene.add(root);const kit=createSceneComponents({root,materials,manager,seed:207}),m=materials,{box,mesh,rod,tube}=kit.geometry,F=plan.floorY,U=plan.upper.floorY;
 const stair=kit.curvedStaircase({curve:exteriorStairCurve,width:1.15,steps:26});
 box([1.40,.16,2.75],m.exteriorWood,[5.40,F-.08,-3.06],root,0).name='side-porch-floor';
 box([1.40,.24,2.75],m.stone,[5.40,F-.28,-3.06],root,0);
 const end=exteriorStairCurve.getPoint(1),tangent=exteriorStairCurve.getTangent(1),normal=new THREE.Vector3(tangent.z,0,-tangent.x).normalize(),inner=end.clone().addScaledVector(normal,-stair.deckWidth/2),outer=end.clone().addScaledVector(normal,stair.deckWidth/2);
 const outline=[[inner.x,inner.z],[outer.x,outer.z],[4.75,8.10],[2.12,8.10],[2.12,6.11],[3.58,6.11],[3.58,inner.z]];
 box([1.2,.16,.21],m.exteriorWood,[2.85,U-.08,6.005],root,0).name='upper-door-threshold';
 const shape=new THREE.Shape();outline.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:false});geo.rotateX(-Math.PI/2);mesh(geo,m.exteriorWood,[0,U-.16,0],root).name='upper-porch-floor';
 // Rail only exposed porch edges; entry and stair edge remain open.
 for(const [a,b] of [[[outer.x,outer.z],[4.75,8.10]],[[4.75,8.10],[2.12,8.10]],[[2.12,8.10],[2.12,6.25]]]){const length=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(length/.55);for(let i=0;i<=n;i++){const x=THREE.MathUtils.lerp(a[0],b[0],i/n),z=THREE.MathUtils.lerp(a[1],b[1],i/n);rod([x,U,z],[x,U+.95,z],.026,m.exteriorWood,root);}rod([a[0],U+.95,a[1]],[b[0],U+.95,b[1]],.035,m.darkWood,root);}
 for(const t of [.08,.30,.55,.80]){const p=exteriorStairCurve.getPoint(t);kit.branch({points:[[p.x,p.y-.20,p.z],[p.x-.40,plan.groundY+.18,p.z-.20],[p.x-1.0,plan.groundY,p.z-.60]],radius:.18,tip:.08});}
 for(const [x,z,w,d,y] of [[5.20,-3.06,1.9,2.8,F],[3.35,7.10,2.65,2.7,U]]){
  for(const dx of [-w/2+.10,w/2-.10])rod([x+dx,y,(y===F?z-d/2+.12:z+d/2-.12)],[x+dx,y+(y===F?3.30:2.70),(y===F?z-d/2+.12:z+d/2-.12)],.055,m.exteriorWood,root);
  kit.roof({position:[x,y+(y===F?3.55:2.95),z],halfWidth:w/2+.12,rise:.35,length:d+.18});
 }
 const portal=kit.portalWall({position:[2.85,U,6.15],width:1.65,height:2.90,depth:.55,openingWidth:1.2,springHeight:2.05,material:m.bark});
 kit.arch({position:[2.85,U,6.46],radius:.66,springHeight:2.05});const door=kit.hingedDoor({position:[2.85,U+.012,6.25],width:1.16,springHeight:2.04,material:m.exteriorWood});
 for(const t of [.18,.55,.90]){const p=exteriorStairCurve.getPoint(t),d=exteriorStairCurve.getTangent(t),n=new THREE.Vector3(d.z,0,-d.x).normalize();p.addScaledVector(n,-.76);rod([p.x,p.y,p.z],[p.x,p.y+1.78,p.z],.025,m.iron,root);kit.lantern({position:[p.x,p.y+1.40,p.z],scale:.55});}
 kit.lantern({position:[3.62,U+1.85,6.48],scale:.73});
 return {root,door:door.root,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),update(p){const f=THREE.MathUtils.smoothstep(p,1.77,1.845),changed=Math.abs(door.root.userData.openFraction-f)>.00001;door.setOpen(f);return changed;},dispose:()=>kit.dispose()};
}
