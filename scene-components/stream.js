import * as THREE from 'three';
import {Water} from 'three/addons/objects/Water.js';

export function createStream(context,{centerAt,zStart=0,zEnd=25,width=1.7,waterY=-.7,parent=context.root}){
 const root=context.geometry.group('woodland-stream',[0,waterY,0],parent),positions=[],indices=[],uvs=[],segments=180;
 for(let i=0;i<=segments;i++){const z=THREE.MathUtils.lerp(zStart,zEnd,i/segments),x=centerAt(z);positions.push(x-width/2,-z,0,x+width/2,-z,0);uvs.push(0,i/8,1,i/8);if(i<segments){const n=i*2;indices.push(n,n+2,n+1,n+1,n+2,n+3);}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();context.ownedGeometry.add(geo);
 const size=128,data=new Uint8Array(size*size*4);for(let y=0;y<size;y++)for(let x=0;x<size;x++){const nx=.30*Math.sin(x*.29+y*.17)+.14*Math.cos(y*.47),ny=.27*Math.cos(y*.31-x*.18),v=new THREE.Vector3(nx,ny,1).normalize(),i=(y*size+x)*4;data[i]=Math.round((v.x*.5+.5)*255);data[i+1]=Math.round((v.y*.5+.5)*255);data[i+2]=Math.round((v.z*.5+.5)*255);data[i+3]=255;}
 const normals=new THREE.DataTexture(data,size,size);normals.wrapS=normals.wrapT=THREE.RepeatWrapping;normals.needsUpdate=true;context.ownedTextures.add(normals);
 const water=new Water(geo,{textureWidth:512,textureHeight:512,waterNormals:normals,sunDirection:new THREE.Vector3(-9,14,15).normalize(),sunColor:0xffe7ba,waterColor:0x315f56,distortionScale:.65,alpha:1,fog:true});water.rotation.x=-Math.PI/2;water.name='reflective-running-water';water.userData.dynamic=true;
 const renderReflection=water.onBeforeRender;// The mirror redraws the world, so refresh it only outdoors, when the eye moved,
 // at most every second frame, and without objects that cannot be seen in it.
 let reflecting=true,frame=0,drawn=false,hidden=[];const lastEye=new THREE.Matrix4(),lastProjection=new THREE.Matrix4();
 water.onBeforeRender=function(renderer,scene,camera,...args){
  if(scene.overrideMaterial)return;frame++;
  const moved=!lastEye.equals(camera.matrixWorld)||!lastProjection.equals(camera.projectionMatrix);
  if(drawn&&(!reflecting||!moved||frame%2))return;
  lastEye.copy(camera.matrixWorld);lastProjection.copy(camera.projectionMatrix);drawn=true;
  const concealed=hidden.filter(o=>o.visible);concealed.forEach(o=>{o.visible=false;});
  try{renderReflection.call(this,renderer,scene,camera,...args);}finally{concealed.forEach(o=>{o.visible=true;});}
 };
 root.add(water);context.ownedMaterials.add(water.material);context.register(root,'stream');root.userData.channel={width,zStart,zEnd,waterY};
 return {root,water,setReflecting(value){reflecting=value;},excludeFromReflection(objects){hidden=objects;},setTime(seconds){water.material.uniforms.time.value=seconds*.4;}};
}
