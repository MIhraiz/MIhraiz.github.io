import * as THREE from 'three';

/** Straight paving measured across the direction of travel. */
export function createStoneWalk(context,kit,{from,to,width=1.45,startTop=.1,endTop=startTop,groundY=Math.min(startTop,endTop)-thickness,thickness=.075,maxStoneLength=.60,gap=.008,parent=context.root}){
 const dx=to[0]-from[0],dz=to[1]-from[1],length=Math.hypot(dx,dz);
 if(length<=0||width<=0)throw new Error('Walkways need positive length and width.');
 const root=context.geometry.group('straight-stone-walk',[from[0],0,from[1]],parent);root.rotation.y=Math.atan2(dx,dz);
 const w=width/2-.0175,low=startTop-thickness+.003,high=endTop-thickness+.003;
 const foundation=new THREE.BufferGeometry();foundation.setAttribute('position',new THREE.Float32BufferAttribute([-w,groundY,0,w,groundY,0,w,groundY,length,-w,groundY,length,-w,low,0,w,low,0,w,high,length,-w,high,length],3));foundation.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,5,1,0,4,5,1,6,2,1,5,6,2,7,3,2,6,7,3,4,0,3,7,4]);foundation.computeVertexNormals();context.geometry.mesh(foundation,context.materials.stone,[0,0,0],root).name='walkway-foundation';
 const count=Math.ceil(length/maxStoneLength),stride=length/count,slope=Math.atan2(endTop-startTop,length),stones=[];
 for(let i=0;i<count;i++){
  const t=(i+.5)/count,top=THREE.MathUtils.lerp(startTop,endTop,t);
  const stone=kit.flagstone({position:[0,top-thickness,(i+.5)*stride],width,depth:stride-gap,height:thickness,parent:root});stone.rotation.x=-slope;stone.name=`walk-stone-${i}`;stones.push(stone);
 }
 root.userData.walk={from,to,width,length,startTop,endTop,count,gap};context.register(root,'stone-walk');return {root,stones};
}
