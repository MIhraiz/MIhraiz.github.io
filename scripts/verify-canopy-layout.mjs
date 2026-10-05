import assert from 'node:assert/strict';
import {plan,journey} from '../house-study/layout.js';
import {createArrivalPose} from '../house-study/camera-path.js';

// Catches a route that still ends underground instead of reaching the hearth.
assert.equal(journey.at(-1).p,2.60,'The complete journey reaches the hearth');
assert.ok(plan.upper&&plan.exteriorStair,'Upper rooms and exterior ascent have measured geometry');
const pose=createArrivalPose(journey),start=pose(1.48).position,end=pose(1.82).position;
assert.ok(Math.abs((end.y-start.y)-4)<.03,'Exterior ascent rises four metres');
let prior=start;for(let i=1;i<=100;i++){const p=1.48+i*.34/100,next=pose(p).position;assert.ok(next.y>=prior.y-.00001,'Ascent never reverses vertically');assert.ok(next.distanceTo(prior)<.30,'Ascent has no position jumps');prior=next;}
for(const p of [1.98,2.14,2.36,2.60])assert.ok(Math.abs(pose(p).position.y-(4.0355+1.60))<.15,'Upper exhibits are reached at standing eye height');
assert.deepEqual(journey.find(p=>p.p===.28).pos,[0,1.68,11.4],'Approved entrance is preserved');
console.log('PASS: upstairs journey, continuous four-metre ascent and preserved entry');
