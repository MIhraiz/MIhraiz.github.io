import assert from 'node:assert/strict';
import {plan,journey} from '../house-study/layout.js';
import {createArrivalPose} from '../house-study/camera-path.js';
const pose=createArrivalPose(journey);
assert.equal(plan.stops.welcome,.46);
assert.deepEqual([plan.frontDoor.x,plan.frontDoor.floorY,plan.frontDoor.z],[0,.0355,8.58],'Original ground entrance stays put');
assert.equal(plan.upperDoor.x,4.14,'Upper entry is on the right wall');
assert.ok(pose(plan.exteriorStair.to).position.x>4.8&&pose(plan.exteriorStair.to).position.z<5,'Climb wraps around to the right side');
assert.ok(pose(plan.exteriorStair.from).position.x>3,'Stair begins at front-right');
assert.ok(pose(plan.exteriorStair.from).position.z>8,'Stair begins in front of house');
for(const [key,floor] of [['welcome',plan.upper.floorY],['products',plan.upper.floorY],['prototypes',plan.upper.floorY],['mobile',plan.floorY],['systems',plan.floorY],['fullstack',plan.floorY],['gaming',plan.basement.floorY],['hearth',plan.basement.floorY]])assert.ok(Math.abs(pose(plan.stops[key]).position.y-floor-1.6)<.36,key+' uses its intended floor');
for(let p=.001;p<journey.at(-1).p;p+=.001)assert.ok(pose(p).position.distanceTo(pose(p-.001).position)<.28,'No discontinuous position at '+p);
for(let p=plan.exteriorStair.from;p<plan.exteriorStair.to-.002;p+=.002){const a=pose(p),b=pose(p+.002);assert.ok(b.position.y>=a.position.y,'Outside stairs ascend');const heading=a.look.clone().sub(a.position);heading.y=0;const travel=b.position.clone().sub(a.position);travel.y=0;assert.ok(heading.normalize().dot(travel.normalize())>.80,'Gaze follows the ascent');}
assert.ok(plan.stops.prototypes<plan.upperDescent.from&&plan.upperDescent.to<plan.stops.mobile);
assert.ok(plan.stops.fullstack<plan.cellarDescent.from&&plan.cellarDescent.to<plan.stops.gaming);
console.log('PASS: upper-first entrance, assigned floors, continuous route and forward-facing stair travel');
