import {clone as cloneModel} from 'three/addons/utils/SkeletonUtils.js';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

/** Cached, independently positioned instances of a supplied glTF asset. */
export function createModelAssetFactory(context){
 const loader=new GLTFLoader(context.manager),cache=new Map();
 return function createModelAsset({url,height=1,position=[0,0,0],rotation=[0,0,0],parent=context.root,name='model-asset'}={}){
  if(!url||height<=0)throw new Error('A model URL and positive height are required.');
  const root=context.geometry.group(name,position,parent);root.rotation.set(...rotation);root.userData.component='model-asset';root.userData.assetUrl=url;context.keepHierarchy.add(root);context.components.push(root);
  if(!cache.has(url))cache.set(url,loader.loadAsync(url).then(gltf=>{
   const own=(resource,set)=>{if(set.has(resource))return;set.add(resource);if(context.disposed)resource.dispose();};
   gltf.scene.traverse(m=>{if(!m.isMesh)return;own(m.geometry,context.ownedGeometry);for(const material of Array.isArray(m.material)?m.material:[m.material]){own(material,context.ownedMaterials);for(const value of Object.values(material))if(value?.isTexture)own(value,context.ownedTextures);}});return gltf;
  }));
  root.userData.ready=cache.get(url).then(({scene})=>{
   if(context.disposed)return root;
   const model=cloneModel(scene),bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3()),scale=height/size.y;
   model.scale.setScalar(scale);model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
   model.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});root.add(model);
   root.userData.dimensions={width:size.x*scale,height,depth:size.z*scale};return root;
  });
  context.pending.push(root.userData.ready);return root;
 };
}
