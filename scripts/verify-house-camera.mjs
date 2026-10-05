import assert from 'node:assert/strict';
import {journey} from '../house-study/layout.js';
import {createArrivalPose} from '../house-study/camera-path.js';

const pose=createArrivalPose(journey),epsilon=1e-6;
const direction=p=>{const a=pose(p);return a.look.sub(a.position).normalize();};
const joins=[];
for(const node of journey.filter(n=>n.p>=1.30&&n.p<=1.755)){
 const p=node.p,at=direction(p),before=at.clone().sub(direction(p-epsilon)).divideScalar(epsilon),after=direction(p+epsilon).sub(at).divideScalar(epsilon);
 const position=pose(p).position,velocityBefore=position.clone().sub(pose(p-epsilon).position).divideScalar(epsilon),velocityAfter=pose(p+epsilon).position.sub(position).divideScalar(epsilon);
 const angularJump=before.distanceTo(after),velocityJump=velocityBefore.distanceTo(velocityAfter);
 assert.ok(angularJump<.20,`Gaze velocity is continuous at ${p}: ${angularJump}`);
 assert.ok(velocityJump<.08,`Camera velocity is continuous at ${p}: ${velocityJump}`);
 joins.push({p,angularJump,velocityJump,angularSpeed:before.length()});
}
assert.ok(joins.find(j=>j.p===1.335).angularSpeed>10,'The gaze travels through the intermediate shelf waypoint without an artificial stop');
let previous=direction(1.30);
for(let i=1;i<=130;i++){
 const next=direction(1.30+i*.0005),signedTurn=previous.z*next.x-previous.x*next.z;
 assert.ok(signedTurn<=1e-8,'Departure keeps turning right without a heading reversal');previous=next;
}
for(const node of journey.filter(n=>n.p>=1.30&&n.p<=1.755)){
 const expected=pose(node.p).position.clone().set(...node.look).sub(pose(node.p).position).normalize();
 assert.ok(direction(node.p).distanceTo(expected)<1e-9,'Exhibit and landing views retain their authored directions');
}
console.log(JSON.stringify({passed:true,joins},null,2));
