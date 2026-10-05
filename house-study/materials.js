import * as THREE from 'three';
import barkURL from '../cinematic-v2/assets/materials/bark-color.jpg';
import barkNormalURL from '../cinematic-v2/assets/materials/bark-normal.jpg';
import soilURL from '../cinematic-v2/assets/materials/ground-color.jpg';
import soilNormalURL from '../cinematic-v2/assets/materials/ground-normal.jpg';
import oakURL from '../cinematic-v2/assets/materials/oak-color.jpg';
import oakNormalURL from '../cinematic-v2/assets/materials/oak-normal.jpg';
import plasterURL from '../cinematic-v2/assets/materials/plaster-color.jpg';
import plasterNormalURL from '../cinematic-v2/assets/materials/plaster-normal.jpg';
export function makeExteriorMaterials(manager){
 const loader=new THREE.TextureLoader(manager);
 function texture(url,color=true,repeat=[1,1]){const t=loader.load(url);t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...repeat);t.anisotropy=16;return t;}
 const wood=texture(oakURL),wn=texture(oakNormalURL,false),plaster=texture(plasterURL),pn=texture(plasterNormalURL,false);
 const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.9,...extra});
 return {
  exteriorWood:mat('#806343',{map:wood,normalMap:wn,normalScale:new THREE.Vector2(.48,.48)}),
  exteriorPlaster:mat('#c2b28c',{map:plaster,normalMap:pn,normalScale:new THREE.Vector2(.7,.7)}),
  bark:mat('#b1a080',{map:texture(barkURL,true,[3,3]),normalMap:texture(barkNormalURL,false,[3,3]),normalScale:new THREE.Vector2(.9,.9)}),
  earth:mat('#69664b',{map:texture(soilURL,true,[32,32]),normalMap:texture(soilNormalURL,false,[32,32]),normalScale:new THREE.Vector2(.8,.8)}),
  soil:mat('#66513a',{map:texture(soilURL,true,[2,2]),normalMap:texture(soilNormalURL,false,[2,2])}),
  stone:mat('#b8b39a',{map:plaster,normalMap:pn,normalScale:new THREE.Vector2(1.3,1.3)}),
  roof:mat('#a19a68',{map:wood,normalMap:wn,normalScale:new THREE.Vector2(.7,.7)}),
  moss:mat('#62733a',{map:texture(soilURL),normalMap:texture(soilNormalURL,false),normalScale:new THREE.Vector2(.65,.65)}),
  foliage:mat('#6a813d',{side:THREE.DoubleSide}),
  grass:mat('#727a3b',{side:THREE.DoubleSide}),
  tomato:mat('#bd4321',{roughness:.36}),
  cucumber:mat('#42682b',{roughness:.65}),
 };
}
