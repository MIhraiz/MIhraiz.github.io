import * as THREE from 'three';

/** Bounds in the parent's coordinate system, including component rotation/scale. */
export function boundsInParent(object){
 object.updateWorldMatrix(true,true);
 const inverse=object.parent?object.parent.matrixWorld.clone().invert():new THREE.Matrix4(),bounds=new THREE.Box3();
 object.traverse(mesh=>{if(!mesh.isMesh)return;mesh.geometry.computeBoundingBox();const part=mesh.geometry.boundingBox.clone().applyMatrix4(inverse.clone().multiply(mesh.matrixWorld));bounds.union(part);});
 if(bounds.isEmpty())throw new Error('Wait for the model to load before placing it on a surface.');return bounds;
}

/** Seat the actual lowest geometry on a surface; no estimated object-height offsets. */
export function placeOnSurface(object,{surfaceY,clearance=0}){
 if(!Number.isFinite(surfaceY)||!Number.isFinite(clearance)||clearance<0)throw new Error('A finite surface height and non-negative clearance are required.');
 const bounds=boundsInParent(object),offset=surfaceY+clearance-bounds.min.y;object.position.y+=offset;
 bounds.min.y+=offset;bounds.max.y+=offset;object.userData.support={surfaceY,clearance};object.updateWorldMatrix(true,true);return bounds;
}
