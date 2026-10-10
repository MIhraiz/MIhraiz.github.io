import {interiorStairPose,interiorStairCurve} from './interior-route.js';
import {exteriorStairPose,exteriorStairCurve} from './exterior-route.js';
import * as THREE from 'three';
import {plan} from './layout.js';

// The door carries the welcome statement; onward travel stays continuous.
export function createArrivalPose(route){
 const v=a=>new THREE.Vector3(...a),start=route[0],welcome=route.find(r=>Math.abs(r.p-plan.exteriorStair.from)<1e-8);
 const end=v(welcome.pos),dir=exteriorStairCurve.getTangent(0);dir.y=0;dir.normalize();
 const curve=new THREE.CubicBezierCurve3(v(start.pos),v([2.5,2.5,19]),end.clone().addScaledVector(dir,-3),end);curve.arcLengthDivisions=600;curve.updateArcLengths();
 const endRate=.35,duration=welcome.p,doorTangent=curve.getTangent(1).multiplyScalar(curve.getLength()*endRate/duration);
 const stopPoints=new Set([.46,.65,.8215,.8425,1,1.015,1.65,1.98,2.14,2.85,3.08]);
 // Interpolate unwrapped heading and pitch with shared, monotone tangents.
 // Independent ease-in/out rotations stopped the gaze at every stair waypoint.
 const angles=route.map((node,i)=>{const d=v(node.look).sub(v(node.pos));return {p:node.p,yaw:Math.atan2(d.x,-d.z),pitch:Math.atan2(d.y,Math.hypot(d.x,d.z)),distance:d.length()};});
 for(let i=1;i<angles.length;i++)angles[i].yaw=angles[i-1].yaw+THREE.MathUtils.euclideanModulo(angles[i].yaw-angles[i-1].yaw+Math.PI,2*Math.PI)-Math.PI;
 function angleTangent(i,key){
  if(i===0||i===angles.length-1||stopPoints.has(angles[i].p))return 0;
  const a=angles[i-1],b=angles[i],c=angles[i+1],h0=b.p-a.p,h1=c.p-b.p,d0=(b[key]-a[key])/h0,d1=(c[key]-b[key])/h1;
  if(d0*d1<=0)return 0;
  const w0=2*h1+h0,w1=h1+2*h0;return (w0+w1)/(w0/d0+w1/d1);
 }
 function angleAt(i,key,t){const a=angles[i],b=angles[i+1],h=b.p-a.p,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*a[key]+(t3-2*t2+t)*h*angleTangent(i,key)+(-2*t3+3*t2)*b[key]+(t3-t2)*h*angleTangent(i+1,key);}
 function tangent(i,key){if(key==='pos'&&(Math.abs(route[i].p-1.11)<1e-8||Math.abs(route[i].p-1.51)<1e-8)){const t=Math.abs(route[i].p-1.11)<1e-8?0:1,e=.00001,d=interiorStairPose(t===0?e:1).position.sub(interiorStairPose(t===0?0:1-e).position).divideScalar(e*.40);d.y=0;return d;}if(key==='pos'&&(Math.abs(route[i].p-.12)<1e-8||Math.abs(route[i].p-.40)<1e-8)){const t=Math.abs(route[i].p-.12)<1e-8?0:1,e=.00001;const tangent=exteriorStairCurve.getPoint(t===0?e:1).sub(exteriorStairCurve.getPoint(t===0?0:1-e)).divideScalar(e*.28);tangent.y=0;return tangent;}if(route[i].p===duration)return key==='pos'?doorTangent.clone():new THREE.Vector3();if(i===0||i===route.length-1||stopPoints.has(route[i].p))return new THREE.Vector3();const a=v(route[i-1][key]),b=v(route[i][key]),c=v(route[i+1][key]);if(a.distanceToSquared(b)<1e-10||b.distanceToSquared(c)<1e-10)return new THREE.Vector3();return c.sub(a).divideScalar(route[i+1].p-route[i-1].p);}
 function interpolate(i,key,t){const a=route[i],b=route[i+1],span=b.p-a.p,t2=t*t,t3=t2*t;return v(a[key]).multiplyScalar(2*t3-3*t2+1).addScaledVector(tangent(i,key),span*(t3-2*t2+t)).addScaledVector(v(b[key]),-2*t3+3*t2).addScaledVector(tangent(i+1,key),span*(t3-t2));}
 return p=>{
  p=THREE.MathUtils.clamp(p,0,route.at(-1).p);
  if(p>=1.11&&p<=1.51)return interiorStairPose((p-1.11)/.40);
  if(p>=.12&&p<=.40)return exteriorStairPose((p-.12)/.28);
  if(p<=duration){const t=p/duration,s=t+.65*t*t-.65*t*t*t;return {position:curve.getPointAt(s),look:v(start.look).lerp(v(welcome.look),THREE.MathUtils.smoothstep(t,0,1))};}
  const i=route.findIndex((r,j)=>j<route.length-1&&p>=r.p&&p<=route[j+1].p),a=route[i],b=route[i+1],t=(p-a.p)/(b.p-a.p);
  const position=p>=.12&&p<=.40?exteriorStairPose((p-.12)/.28).position:interpolate(i,'pos',t);
  if(p>=.12){const yaw=angleAt(i,'yaw',t),pitch=angleAt(i,'pitch',t),distance=THREE.MathUtils.lerp(angles[i].distance,angles[i+1].distance,t),horizontal=Math.cos(pitch);return {position,look:position.clone().addScaledVector(new THREE.Vector3(Math.sin(yaw)*horizontal,Math.sin(pitch),-Math.cos(yaw)*horizontal),distance)};}
  return {position,look:interpolate(i,'look',t)};
 };
}
