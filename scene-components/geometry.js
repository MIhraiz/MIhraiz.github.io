import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

/** Geometry is local, measured in metres, with +Y up and +Z facing the viewer. */
export function createGeometry({root,ownedGeometry}){
 const group=(name,position=[0,0,0],parent=root)=>{const object=new THREE.Group();object.name=name;object.position.set(...position);parent?.add(object);return object;};
 function mesh(geometry,material,position=[0,0,0],parent=root){
  ownedGeometry.add(geometry);
  if(material.userData.referencePatch&&geometry.attributes.uv){
   const uv=geometry.attributes.uv;let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
   for(let i=0;i<uv.count;i++){minX=Math.min(minX,uv.getX(i));maxX=Math.max(maxX,uv.getX(i));minY=Math.min(minY,uv.getY(i));maxY=Math.max(maxY,uv.getY(i));}
   if(minX<0||maxX>1||minY<0||maxY>1)for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)-minX)/(maxX-minX||1),(uv.getY(i)-minY)/(maxY-minY||1));
  }
  const object=new THREE.Mesh(geometry,material);object.position.set(...position);object.castShadow=true;object.receiveShadow=true;parent?.add(object);return object;
 }
 const box=(size,material,position,parent=root,radius=.008)=>{
  const bevel=Math.min(radius,Math.min(...size)*.22);
  // Sub-4mm bevels need one segment; larger visible edges keep three.
  return mesh(new RoundedBoxGeometry(...size,bevel<.004?1:3,bevel),material,position,parent);
 };
 const cylinder=(top,bottom,height,material,position,parent=root)=>mesh(new THREE.CylinderGeometry(top,bottom,height,32),material,position,parent);
 const tube=(points,radius,material,parent=root)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,radius,8,false),material,[0,0,0],parent);
 function rod(a,b,radius,material,parent=root){const delta=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)),object=cylinder(radius,radius,delta.length(),material,a,parent);object.position.addScaledVector(delta,.5);object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return object;}
 const lathe=(points,material,position,parent=root)=>mesh(new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),48),material,position,parent);
 return {group,mesh,box,cylinder,tube,rod,lathe};
}

export function roundedRectangle(width,height,radius){
 const w=width/2,h=height/2,r=Math.min(radius,w,h),s=new THREE.Shape();
 s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s;
}
