import * as THREE from 'three';
/** Continuous flue with caller-owned route and a restrained plume at its outlet. */
export function createChimney(context,{points,width=.62,smokeCount=7,parent=context.root}={}){
 if(!points||points.length<2)throw new Error('A chimney needs a connected flue route');
 const {group,box,rod}=context.geometry,m=context.materials,root=group('hearth-chimney',[0,0,0],parent);
 for(let i=1;i<points.length;i++){
  const a=new THREE.Vector3(...points[i-1]),b=new THREE.Vector3(...points[i]),mid=a.clone().add(b).multiplyScalar(.5),length=a.distanceTo(b);
  const segment=box([width,length+width*.15,width],m.stone,mid.toArray(),root,0);segment.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());segment.name='continuous-chimney-flue';
 }
 const outlet=new THREE.Vector3(...points.at(-1));
 for(let y=points.at(-2)[1]+.4;y<outlet.y-.15;y+=.48)box([width+.035,.035,width+.035],m.darkWood,[outlet.x,y,outlet.z],root,.002);
 box([width+.18,.13,width+.18],m.stone,[outlet.x,outlet.y,outlet.z],root,.012);
 for(const x of [-1,1])for(const z of [-1,1])rod([outlet.x+x*width*.38,outlet.y,outlet.z+z*width*.38],[outlet.x+x*width*.38,outlet.y+.28,outlet.z+z*width*.38],.018,m.iron,root);
 box([width+.24,.065,width+.24],m.iron,[outlet.x,outlet.y+.30,outlet.z],root,.014);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d'),gradient=c.createRadialGradient(64,64,5,64,64,64);gradient.addColorStop(0,'rgba(214,210,196,.8)');gradient.addColorStop(.45,'rgba(214,210,196,.36)');gradient.addColorStop(1,'rgba(214,210,196,0)');c.fillStyle=gradient;c.fillRect(0,0,128,128);const texture=new THREE.CanvasTexture(canvas);context.ownedTextures.add(texture);
 const puffs=Array.from({length:smokeCount},()=>{const mat=new THREE.SpriteMaterial({map:texture,transparent:true,opacity:0,depthWrite:false});context.ownedMaterials.add(mat);const puff=new THREE.Sprite(mat);puff.name='sparse-chimney-smoke';puff.userData.dynamic=true;root.add(puff);return puff;});
 root.userData.chimney={points,width,smokeCount};context.register(root,'chimney');
 function update(time){puffs.forEach((puff,i)=>{const t=(time/8+i/smokeCount)%1,scale=.22+.92*t;puff.position.copy(outlet).add(new THREE.Vector3(.7*t+.08*Math.sin(t*8),.36+2.8*t,-.20*t));puff.scale.set(scale,scale*1.3,1);puff.material.opacity=.27*Math.sin(Math.PI*t)*Math.pow(1-t,.35);});}
 update(0);return {root,outlet,update};
}
