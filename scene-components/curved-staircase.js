import * as THREE from 'three';

/** Treads share their exact boundary vertices; the camera uses the same curve. */
export function createCurvedStaircase(context,{curve,width=1.15,steps=26,surfaceMaterial=null,parent=context.root}){
 if(!curve||width<=0||!Number.isInteger(steps)||steps<2)throw new Error('A curve, positive width and whole step count are required');
 const {group,mesh,rod,tube}=context.geometry,m=context.materials,root=group('curved-exterior-staircase',[0,0,0],parent);
 const railRadius=.036,railOffset=width/2+railRadius,deckWidth=width+railRadius*4;
 const edge=(t,side,offset=deckWidth/2)=>{const p=curve.getPoint(t),tangent=curve.getTangent(t);return p.add(new THREE.Vector3(tangent.z,0,-tangent.x).normalize().multiplyScalar(side*offset));};
 const vertices=[];const quad=(a,b,c,d)=>vertices.push(...a,...b,...c,...a,...c,...d);
 for(let i=0;i<steps;i++){
  const a=edge(i/steps,-1),b=edge(i/steps,1),c=edge((i+1)/steps,1),d=edge((i+1)/steps,-1),startY=curve.getPoint(i/steps).y,endY=curve.getPoint((i+1)/steps).y,top=Math.max(startY,endY),bottom=Math.min(startY,endY)-.16;
  const points=[a,b,c,d].map(p=>[p.x,top,p.z]),low=points.map(p=>[p[0],bottom,p[2]]);
  quad(points[0],points[3],points[2],points[1]);quad(low[0],low[1],low[2],low[3]);
  for(let j=0;j<4;j++){const k=(j+1)%4;quad(points[j],points[k],low[k],low[j]);}
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));const uv=[];for(let i=0;i<vertices.length;i+=3)uv.push(vertices[i]*.5,vertices[i+2]*.5);geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.computeVertexNormals();mesh(geometry,surfaceMaterial||m.exteriorWood,[0,0,0],root).name='continuous-curved-treads';
 for(const side of [-1,1]){
  const rail=[],stringer=[];for(let i=0;i<=104;i++){const p=edge(i/104,side,railOffset);rail.push([p.x,p.y+.95,p.z]);stringer.push([p.x,p.y-.13,p.z]);}
  tube(rail,railRadius,m.darkWood,root);tube(stringer,.060,m.beam,root);
  for(let i=0;i<=steps;i+=2){const p=edge(i/steps,side,railOffset);rod(p.toArray(),[p.x,p.y+.95,p.z],.025,m.iron,root);}
 }
 root.userData.stairs={width,deckWidth,steps,rise:curve.getPoint(1).y-curve.getPoint(0).y};context.register(root,'curved-staircase');
 return {root,walkingCurve:curve,deckWidth,entry:curve.getPoint(0),exit:curve.getPoint(1)};
}
