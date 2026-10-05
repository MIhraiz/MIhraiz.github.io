import * as THREE from 'three';
export function createWalker(camera,canvas,scene,door){
 const keys=new Set(),colliders=[];let enabled=false,yaw=0,pitch=0,drag=null,dragged=false,settle=null,lookOffset={x:0,y:0};
 const euler=new THREE.Euler(0,0,0,'YXZ'),forward=new THREE.Vector3(),right=new THREE.Vector3();
 scene.updateMatrixWorld(true);
 scene.traverse(m=>{if(m.userData.solid&&m.visible){let dynamic=false;for(let p=m;p;p=p.parent)if(p===door)dynamic=true;if(!dynamic)colliders.push(new THREE.Box3().setFromObject(m));}});
 const doorBounds=new THREE.Box3();
 function blocked(pos,foot){
  door.updateWorldMatrix(true,true);doorBounds.setFromObject(door);
  return [...colliders,doorBounds].some(b=>b.max.y>foot+.25&&b.min.y<pos.y+.14&&pos.x>b.min.x-.18&&pos.x<b.max.x+.18&&pos.z>b.min.z-.18&&pos.z<b.max.z+.18);
 }
 function floorAt(pos,oldFoot){
  if(Math.abs(pos.x)>6.3||Math.abs(pos.z)>6.3)return -.08;
  const dx=pos.x+3,dz=pos.z+3,r=Math.hypot(dx,dz);
  if(pos.x<0&&pos.z<0&&r>1.1&&r<2.25){let u=((Math.atan2(dx,dz)-Math.PI/2+Math.PI*2)%(Math.PI*2))/(Math.PI*2);if(u<.04&&oldFoot>3.1)u=1;const y=.18+Math.floor(u*30)/30*3.5;if(Math.abs(y-oldFoot)<.28)return y;}
  if(oldFoot>2.8){if(pos.x<-.1&&pos.z<0&&!(pos.x>-1.5&&Math.abs(pos.z+3)<.9))return null;return 3.68;}
  return .18;
 }
 addEventListener('keydown',e=>{if(!enabled||document.querySelector('dialog')?.open)return;if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){keys.add(e.code);e.preventDefault();}});
 addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};dragged=false;canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>2)dragged=true;
  if(enabled){yaw-=dx*.003;pitch=THREE.MathUtils.clamp(pitch-dy*.003,-1.1,1.1);}else{lookOffset.x=THREE.MathUtils.clamp(lookOffset.x-dx*.003,-.9,.9);lookOffset.y=THREE.MathUtils.clamp(lookOffset.y-dy*.003,-.65,.65);}drag={x:e.clientX,y:e.clientY};
 });canvas.addEventListener('pointerup',()=>{drag=null;});canvas.addEventListener('pointercancel',()=>{drag=null;});
 document.querySelectorAll('[data-walk]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(b.dataset.walk);b.setPointerCapture(e.pointerId);});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(b.dataset.walk));});
 return {
  get enabled(){return enabled;},get dragged(){return dragged;},colliders,
  includeFurnishings(){scene.updateMatrixWorld(true);scene.traverse(m=>{if(m.name.startsWith('scanned-')&&/ArmChair|coffee_table|potted_plant/.test(m.name))colliders.push(new THREE.Box3().setFromObject(m));});},
  clearLine(a,b){const steps=Math.max(2,Math.ceil(a.distanceTo(b)/.12));for(let i=0;i<=steps;i++){const p=a.clone().lerp(b,i/steps);if(blocked(p,p.y-1.5))return false;}return true;},
  toggle(value=!enabled){enabled=value;keys.clear();if(enabled){euler.setFromQuaternion(camera.quaternion,'YXZ');yaw=euler.y;pitch=euler.x;const floor=floorAt(camera.position,camera.position.y-1.5);settle=floor===null?null:floor+1.5;}lookOffset={x:0,y:0};document.body.classList.toggle('exploring',enabled);return enabled;},
  update(dt){if(!enabled)return;
   if(settle!==null){camera.position.y=THREE.MathUtils.damp(camera.position.y,settle,5,dt);if(Math.abs(camera.position.y-settle)<.02){camera.position.y=settle;settle=null;}else return;}
   camera.quaternion.setFromEuler(euler.set(pitch,yaw,0,'YXZ'));
   let z=+(keys.has('KeyW')||keys.has('ArrowUp'))-+(keys.has('KeyS')||keys.has('ArrowDown')),x=+(keys.has('KeyD')||keys.has('ArrowRight'))-+(keys.has('KeyA')||keys.has('ArrowLeft'));if(!x&&!z)return;
   forward.set(-Math.sin(yaw),0,-Math.cos(yaw));right.set(Math.cos(yaw),0,-Math.sin(yaw));const movement=forward.multiplyScalar(z).add(right.multiplyScalar(x)).normalize().multiplyScalar(dt*1.8);
   for(const axis of ['x','z']){const pos=camera.position.clone();pos[axis]+=movement[axis];const foot=camera.position.y-1.5,nextFloor=floorAt(pos,foot);if(nextFloor===null||Math.abs(nextFloor-foot)>.31)continue;pos.y=nextFloor+1.5;if(!blocked(pos,nextFloor))camera.position.copy(pos);}
  },
  look(){euler.setFromQuaternion(camera.quaternion,'YXZ');euler.y+=lookOffset.x;euler.x+=lookOffset.y;camera.quaternion.setFromEuler(euler);},
  resetLook(){lookOffset={x:0,y:0};}
 };
}
