import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function batchStatic(scene,dynamic){
 scene.updateMatrixWorld(true);const groups=new Map();
 scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||Array.isArray(m.material)||m.userData.dynamic||m.userData.detail)return;for(let p=m;p;p=p.parent)if(dynamic.has(p))return;const key=m.material.uuid+'/'+m.castShadow+'/'+m.receiveShadow;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(m);});
 for(const meshes of groups.values()){
  if(meshes.length<3)continue;
  const geos=meshes.map(m=>{let g=m.geometry.clone().applyMatrix4(m.matrixWorld);if(g.index){const n=g.toNonIndexed();g.dispose();g=n;}for(const a in g.attributes)if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);return g;});
  const geometry=mergeGeometries(geos,false);geos.forEach(g=>g.dispose());if(!geometry)continue;
  const mesh=new THREE.Mesh(geometry,meshes[0].material);mesh.name='architecture-'+(mesh.material.userData.surface||'detail');mesh.castShadow=meshes[0].castShadow;mesh.receiveShadow=meshes[0].receiveShadow;meshes.forEach(m=>m.removeFromParent());scene.add(mesh);
 }
}
