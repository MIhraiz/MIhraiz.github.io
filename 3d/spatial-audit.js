import * as THREE from 'three';

// Opt-in local QA: test the actual camera path against oriented solid boxes.
// Decorative planes, transparent glazing and the moving entrance door are excluded.
export function auditCameraPath(scene,route,door){
 scene.updateMatrixWorld(true);
 const solids=[];
 scene.traverse(mesh=>{
  if(!mesh.isMesh||mesh.geometry.type!=='BoxGeometry'||mesh.material.transparent||mesh.material.wireframe)return;
  for(let node=mesh;node;node=node.parent)if(node===door)return;
  mesh.geometry.computeBoundingBox();
  solids.push({mesh,inverse:mesh.matrixWorld.clone().invert(),bounds:mesh.geometry.boundingBox.clone(),world:new THREE.Box3().setFromObject(mesh)});
 });
 const camera=new THREE.Vector3(),local=new THREE.Vector3(),aV=new THREE.Vector3(),bV=new THREE.Vector3();
 const collisions=[];
 for(let i=0;i<=700;i++){
  const p=i/700;let index=route.findIndex((r,j)=>j<route.length-1&&p>=r[0]&&p<=route[j+1][0]);if(index<0)index=route.length-2;
  const a=route[index],b=route[index+1];let t=(p-a[0])/(b[0]-a[0]);if(!(p>.565&&p<.665))t=t*t*(3-2*t);
  camera.lerpVectors(aV.fromArray(a[1]),bV.fromArray(b[1]),t);
  for(const {mesh,inverse,bounds,world} of solids){
   if(!world.containsPoint(camera))continue;
   local.copy(camera).applyMatrix4(inverse);
   if(bounds.containsPoint(local))collisions.push({progress:+p.toFixed(4),position:camera.toArray(),object:mesh.name||mesh.parent.name||'solid',color:mesh.material.color?.getHexString(),bounds:[world.min.toArray(),world.max.toArray()]});
  }
 }
 return {samples:701,solids:solids.length,collisions};
}
