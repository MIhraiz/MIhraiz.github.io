import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Keep doors, animated objects and clickable exhibits independent. Bake only
// static architecture into world-space batches that share a material.
export function batchStatic(scene, dynamicRoots) {
  scene.updateMatrixWorld(true);
  const groups=new Map();
  scene.traverse(obj=>{
    if(!obj.isMesh||Array.isArray(obj.material)||obj.userData.detail||obj.userData.dynamic)return;
    for(let parent=obj;parent;parent=parent.parent)if(dynamicRoots.has(parent))return;
    const key=`${obj.material.uuid}/${obj.castShadow}/${obj.receiveShadow}`;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(obj);
  });
  for(const meshes of groups.values()){
    if(meshes.length<3)continue;
    const geometries=meshes.map(m=>m.geometry.clone().applyMatrix4(m.matrixWorld));
    const geometry=mergeGeometries(geometries,false);
    geometries.forEach(g=>g.dispose());
    if(!geometry)continue;
    const batch=new THREE.Mesh(geometry,meshes[0].material);
    batch.castShadow=meshes[0].castShadow;batch.receiveShadow=meshes[0].receiveShadow;
    meshes.forEach(m=>m.removeFromParent());scene.add(batch);
  }
}
