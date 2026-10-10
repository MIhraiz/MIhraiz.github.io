import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/** Batch in the component's own coordinate system, preserving nested components. */
export function batchComponent(root,context){
 if(root.userData.component==='nameplate')return;
 root.updateWorldMatrix(true,true);const inverse=root.matrixWorld.clone().invert(),groups=new Map();
 root.traverse(mesh=>{
  if(!mesh.isMesh||mesh.isInstancedMesh||mesh.isSkinnedMesh||Array.isArray(mesh.material)||mesh.userData.dynamic)return;
  for(let p=mesh.parent;p&&p!==root;p=p.parent)if(context.keepHierarchy.has(p)||p.userData.support)return;
  const key=`${mesh.material.uuid}/${mesh.castShadow}/${mesh.receiveShadow}/${mesh.userData.detail||''}`;
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(mesh);
 });
 for(const meshes of groups.values()){
  if(meshes.length<3)continue;
  const parts=meshes.map(mesh=>{let geo=mesh.geometry.clone().applyMatrix4(inverse.clone().multiply(mesh.matrixWorld));if(geo.index){const expanded=geo.toNonIndexed();geo.dispose();geo=expanded;}for(const attr in geo.attributes)if(!['position','normal','uv'].includes(attr))geo.deleteAttribute(attr);return geo;});
  const geometry=mergeGeometries(parts,false);parts.forEach(p=>p.dispose());if(!geometry)continue;context.ownedGeometry.add(geometry);
  const batch=new THREE.Mesh(geometry,meshes[0].material);batch.name=`${root.name}:static-parts`;batch.castShadow=meshes[0].castShadow;batch.receiveShadow=meshes[0].receiveShadow;if(meshes[0].userData.detail)batch.userData.detail=meshes[0].userData.detail;meshes.forEach(m=>m.removeFromParent());root.add(batch);
 }
}
