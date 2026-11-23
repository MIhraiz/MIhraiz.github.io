import * as THREE from 'three';
export class ExteriorStairCurve extends THREE.CubicBezierCurve3{
 constructor(){super(new THREE.Vector3(3.7,.0355,10.4),new THREE.Vector3(7.4,1.368833,9.2),new THREE.Vector3(6.2,2.702167,6.2),new THREE.Vector3(5.9,4.0355,3.8));this.arcLengthDivisions=500;}
}
export const exteriorStairCurve=new ExteriorStairCurve();
export function exteriorStairPose(t){const position=exteriorStairCurve.getPoint(t),e=.04,h=s=>-s*s*s+2*s*s,rise=t<e?e*h(t/e):t>1-e?1-e*h((1-t)/e):t;position.y=.0355+4*rise+1.6;const direction=exteriorStairCurve.getTangent(t);direction.y=0;direction.normalize();const look=position.clone().addScaledVector(direction,2.3);look.y-=.18;return {position,look};}
