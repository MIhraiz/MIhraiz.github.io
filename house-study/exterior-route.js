import * as THREE from 'three';
import {treeRadiusAt,treeCenter} from './tree-profile.js';
export class ExteriorStairCurve extends THREE.CubicBezierCurve3{
 constructor(){
  const outline=t=>{const a=THREE.MathUtils.lerp(2.48,.88,t),y=.0355+4*t,r=treeRadiusAt(a,y+.4845)+.84;return new THREE.Vector3(treeCenter.x+Math.sin(a)*r,y,treeCenter.z+Math.cos(a)*r);};
  const a=outline(0),d=outline(1),outerX=Math.max(...Array.from({length:101},(_,i)=>outline(i/100).x))+1.35;a.z=-2.73;
  super(a,new THREE.Vector3(outerX,a.y+4/3,a.z+2.2),new THREE.Vector3(outerX,a.y+8/3,d.z-2.2),d);this.arcLengthDivisions=500;
 }
}
export const exteriorStairCurve=new ExteriorStairCurve();
export function exteriorStairPose(t){const position=exteriorStairCurve.getPoint(t),e=.05,h=s=>-s*s*s+2*s*s;const rise=t<e?e*h(t/e):t>1-e?1-e*h((1-t)/e):t;position.y=.0355+4*rise+1.60;const look=exteriorStairCurve.getPoint(Math.min(1,t+.14));if(t>.86){const ahead=exteriorStairCurve.getTangent(1).multiplyScalar((t-.86)*7);look.add(ahead);}look.y+=1.45;look.lerp(new THREE.Vector3(2.85,5.5855,6.0),THREE.MathUtils.smoothstep(t,.80,1));return {position,look};}
