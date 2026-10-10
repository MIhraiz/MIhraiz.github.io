import assert from 'node:assert/strict';
import {interiorStairCurve,interiorStairPose} from '../house-study/interior-route.js';
import {plan,journey} from '../house-study/layout.js';
import {createArrivalPose} from '../house-study/camera-path.js';
assert.ok(interiorStairCurve.getPoint(0).x<0&&interiorStairCurve.getPoint(1).x<0,'Upper stair occupies west side');
assert.ok(plan.basement.stair.startX>0,'Cellar stair remains separate on east');
assert.ok(Math.abs(interiorStairCurve.getPoint(0).y-plan.upper.floorY)<.001);
assert.ok(Math.abs(interiorStairCurve.getPoint(1).y-plan.floorY)<.001);
let minimumRadius=Infinity;for(let t=.002;t<.998;t+=.002){const h=.0001,a=interiorStairCurve.getPoint(t-h),b=interiorStairCurve.getPoint(t),c=interiorStairCurve.getPoint(t+h),dx=(c.x-a.x)/(2*h),dz=(c.z-a.z)/(2*h),ddx=(c.x-2*b.x+a.x)/(h*h),ddz=(c.z-2*b.z+a.z)/(h*h);minimumRadius=Math.min(minimumRadius,Math.pow(dx*dx+dz*dz,1.5)/Math.abs(dx*ddz-dz*ddx));}assert.ok(minimumRadius>.80,'Inner tread edge must not fold; radius='+minimumRadius);
let last=interiorStairPose(0).position;for(let i=1;i<=200;i++){const p=interiorStairPose(i/200);assert.ok(p.position.y<=last.y+.00001,'Descent never rises');assert.ok(p.position.distanceTo(last)<.15,'Continuous interior descent');last=p.position;}
const pose=createArrivalPose(journey);for(let i=1;i<=3080;i++){const p=i/1000;assert.ok(pose(p).position.distanceTo(pose(p-.001).position)<.28,'Route has no jumps');}
console.log('PASS: separate west/east stairs and continuous four-metre open descent');
