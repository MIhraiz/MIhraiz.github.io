import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function createFurnishings(scene,manager){
 const loader=new GLTFLoader(manager),cache=new Map(),pending=[];
 function place(id,pos,height,parent=scene,yaw=0){
  const anchor=new THREE.Group();anchor.name='scanned-'+id;anchor.position.set(...pos);anchor.rotation.y=yaw;parent.add(anchor);
  if(!cache.has(id))cache.set(id,loader.loadAsync(new URL(`./models/${id}/model-embedded.gltf`,document.baseURI).href));
  const ready=cache.get(id).then(gltf=>{
   const object=gltf.scene.clone(true),bounds=new THREE.Box3().setFromObject(object),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3()),scale=height/size.y;
   object.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);object.scale.setScalar(scale);
   object.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;if(m.material){m.material.envMapIntensity=.65;if(m.material.map)m.material.map.anisotropy=8;}});
   anchor.add(object);return anchor;
  });pending.push(ready);return anchor;
 }
 return {place,pending};
}
