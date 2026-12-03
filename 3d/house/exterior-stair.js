import * as THREE from 'three';
import profilePhoto from '../assets/profile-photo.jpg';
import {createSceneComponents} from '../../scene-components/index.js';
import {exteriorStairCurve} from './exterior-route.js';
import {plan} from './layout.js';
export function buildExteriorStair(scene,manager,materials){
 const root=new THREE.Group();root.name='sheltered-exterior-ascent';scene.add(root);
 const kit=createSceneComponents({root,materials,manager,seed:207}),m=materials,{box,rod}=kit.geometry,F=plan.floorY,U=plan.upper.floorY;
 const stair=kit.curvedStaircase({curve:exteriorStairCurve,width:plan.exteriorStair.width,steps:plan.exteriorStair.steps});
 box([1.8,.18,1.50],m.exteriorWood,[3.55,F-.09,10.70],root,0).name='front-right-stair-landing';
 box([1.8,F-plan.groundY-.18,1.50],m.stone,[3.55,(F+plan.groundY-.18)/2,10.70],root,0);
 kit.stoneWalk({from:[0,15],to:[3.55,11.45],width:1.6,startTop:plan.groundY+.09,endTop:F,groundY:plan.groundY});
 const end=exteriorStairCurve.getPoint(1),d=exteriorStairCurve.getTangent(1),n=new THREE.Vector3(d.z,0,-d.x).normalize(),inner=end.clone().addScaledVector(n,stair.deckWidth/2),outer=end.clone().addScaledVector(n,-stair.deckWidth/2);
 const outline=[[4.02,2.775],[6.58,2.775],[6.58,outer.z],[outer.x,outer.z],[inner.x,inner.z],[5.14,4.825],[4.02,4.825]],shape=new THREE.Shape();outline.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.18,bevelEnabled:false});geo.rotateX(-Math.PI/2);kit.geometry.mesh(geo,m.exteriorWood,[0,U-.18,0],root).name='upper-entrance-porch';
 for(const [a,b] of [[[4.02,2.775],[6.58,2.775]],[[6.58,2.775],[6.58,3.70]],[[4.02,4.825],[5.14,4.825]]]){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5);for(let i=0;i<=n;i++){const x=THREE.MathUtils.lerp(a[0],b[0],i/n),z=THREE.MathUtils.lerp(a[1],b[1],i/n);rod([x,U,z],[x,U+.95,z],.024,m.exteriorWood,root);}rod([a[0],U+.95,a[1]],[b[0],U+.95,b[1]],.034,m.darkWood,root);}
 for(const t of [.06,.3,.55,.8]){const p=exteriorStairCurve.getPoint(t);kit.branch({points:[[p.x,p.y-.15,p.z],[p.x-.25,plan.groundY+.25,p.z-.25],[p.x-.9,plan.groundY,p.z-.6]],radius:.18,tip:.08});}
 for(const z of [2.88,3.58])rod([6.48,U,z],[6.48,U+3.02,z],.06,m.exteriorWood,root);
 const canopy=new THREE.Group();canopy.position.set(5.30,U+3.2,3.80);canopy.rotation.y=Math.PI/2;root.add(canopy);kit.roof({position:[0,0,0],halfWidth:1.18,rise:.35,length:2.90,parent:canopy});
 const D=plan.upperDoor,door=kit.hingedDoor({position:[D.x+.015,U+.012,D.z],width:D.width-.04,springHeight:D.springHeight,material:m.exteriorWood});door.root.rotation.y=D.rotationY;door.root.name='upper-side-entrance-door';
 const arch=kit.arch({position:[D.x+.16,U,D.z],radius:D.width/2+.055,springHeight:D.springHeight});arch.rotation.y=D.rotationY;
 kit.lantern({position:[D.x+.23,U+2.0,D.z-1.02],scale:.78}).rotation.y=D.rotationY;
 // Gives the last steps of the climb a lit subject on the trunk.
 kit.lantern({position:[4.47,U+1.75,.95],scale:.70}).rotation.y=D.rotationY;
 const certificate=kit.certificate({position:[(D.width-.04)/2,1.56,.115],parent:door.pivot,title:['A generalist,','on purpose.'],eyebrow:'A NOTE ON HOW I WORK',lines:['Go deep where it counts.','Stay curious everywhere else.'],name:'Mohammad Ihraiz',subtitle:'MOBILE / BACKEND / FULL-STACK',sealImage:profilePhoto,detailId:'about'});certificate.scale.setScalar(.56);
 for(const t of [.15,.55,.88]){const p=exteriorStairCurve.getPoint(t),d=exteriorStairCurve.getTangent(t),n=new THREE.Vector3(d.z,0,-d.x).normalize();p.addScaledVector(n,.79);rod([p.x,p.y,p.z],[p.x,p.y+1.7,p.z],.024,m.iron,root);kit.lantern({position:[p.x,p.y+1.33,p.z],scale:.50});}
 return {root,door:door.root,certificate,components:kit.components,update(p){const f=THREE.MathUtils.smoothstep(p,.47,.52),changed=Math.abs(door.root.userData.openFraction-f)>.00001;door.setOpen(f);return changed;},get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
