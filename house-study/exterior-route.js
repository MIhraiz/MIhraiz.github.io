import * as THREE from 'three';
export class ExteriorStairCurve extends THREE.CubicBezierCurve3{
 constructor(){super(new THREE.Vector3(6.8,.0355,12.2),new THREE.Vector3(7.7,1.368833,8.8),new THREE.Vector3(3.8,2.702167,11.3),new THREE.Vector3(1.1,4.0355,10));this.arcLengthDivisions=500;}
}
export const exteriorStairCurve=new ExteriorStairCurve();
export function exteriorStairPose(t){const position=exteriorStairCurve.getPoint(t),e=.04,h=s=>-s*s*s+2*s*s,rise=t<e?e*h(t/e):t>1-e?1-e*h((1-t)/e):t;position.y=.0355+4*rise+1.6;const direction=exteriorStairCurve.getTangent(t);direction.y=0;direction.normalize();const look=position.clone().addScaledVector(direction,2.3);look.y-=.18;return {position,look};}
