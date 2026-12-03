import * as THREE from 'three';
// Open west-side descent. Both tread edges and camera sample this curve.
export const interiorStairCurve=new THREE.CubicBezierCurve3(new THREE.Vector3(-2.1,4.0355,-1.15),new THREE.Vector3(-4.7,2.702167,-1.15),new THREE.Vector3(-4.7,1.368833,1.80),new THREE.Vector3(-2.65,.0355,3.20));
interiorStairCurve.arcLengthDivisions=500;
export function interiorStairPose(t){t=t+.8*t*t-.8*t*t*t;const position=interiorStairCurve.getPoint(t),e=.04,h=s=>-s*s*s+2*s*s,f=t<e?e*h(t/e):t>1-e?1-e*h((1-t)/e):t;position.y=4.0355-4*f+1.6;const look=interiorStairCurve.getPoint(Math.min(1,t+.18));if(t>.82)look.addScaledVector(interiorStairCurve.getTangent(1),(t-.82)*8);const ahead=Math.hypot(look.x-position.x,look.z-position.z);look.y=position.y-Math.min(.95,ahead*.50)*(1-THREE.MathUtils.smoothstep(t,.75,1))-.10;return {position,look};}
