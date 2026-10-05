import * as THREE from 'three';
import {route} from './journey.js';
const v=a=>new THREE.Vector3(...a);
// Cubic Hermite interpolation keeps the camera velocity continuous. Holds and
// the stair helix remain explicit, so smoothing cannot cut across shared walls.
function tangent(i,column){
 const a=route[Math.max(0,i-1)],b=route[i],c=route[Math.min(route.length-1,i+1)];
 const before=v(b[column]).sub(v(a[column])),after=v(c[column]).sub(v(b[column]));
 if(before.lengthSq()<.00001||after.lengthSq()<.00001)return new THREE.Vector3();
 const t=v(c[column]).sub(v(a[column])).multiplyScalar(1/(c[0]-a[0]));
 return t.multiplyScalar(.55);
}
const derivatives=route.map((_,i)=>[null,tangent(i,1),tangent(i,2)]);
export function sampleJourney(p,portrait=false){
 p=THREE.MathUtils.clamp(p,0,1);let i=route.findIndex((r,j)=>j<route.length-1&&p>=r[0]&&p<=route[j+1][0]);if(i<0)i=route.length-2;
 const a=route[i],b=route[i+1],duration=b[0]-a[0],t=(p-a[0])/duration;
 const interpolate=column=>v(a[column]).multiplyScalar(2*t**3-3*t*t+1).addScaledVector(derivatives[i][column],(t**3-2*t*t+t)*duration).addScaledVector(v(b[column]),-2*t**3+3*t*t).addScaledVector(derivatives[i+1][column],(t**3-t*t)*duration);
 const position=interpolate(1),look=interpolate(2);
 if(portrait){
  for(const [stop,from,to,width] of [[.23,[-2.7,1.68,5.3],[-2.57,1.5,.6],.044],[.36,[1.7,1.6,3.25],[5.08,1.42,3.25],.055],[.49,[3,1.6,-.45],[3,1.43,-4.65],.05],[.74,[1.2,5.1,-1.9],[4.1,4.4,-4.7],.05],[.87,[.25,5.15,3.1],[5.05,4.85,3.1],.045]]){
   const weight=1-THREE.MathUtils.smoothstep(Math.abs(p-stop),.017,width);position.lerp(v(from),weight);look.lerp(v(to),weight);
  }
 }
 return {position,look};
}
