import * as THREE from 'three';

/** Clip a rectangular XZ opening while retaining the surrounding terrain and UVs. */
export function cutTerrainOpening(geometry,{left,right,back,front}){
 const p=geometry.attributes.position,n=geometry.attributes.normal,uv=geometry.attributes.uv,index=geometry.index,positions=[],normals=[],uvs=[];
 const vertex=i=>({p:[p.getX(i),p.getY(i),p.getZ(i)],n:[n.getX(i),n.getY(i),n.getZ(i)],uv:[uv.getX(i),uv.getY(i)]});
 const mix=(a,b,t)=>Object.fromEntries(['p','n','uv'].map(k=>[k,a[k].map((v,i)=>v+(b[k][i]-v)*t)]));
 const clip=(poly,distance)=>{const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=distance(a),db=distance(b),inside=da>=0;if(inside)out.push(a);if(inside!==(db>=0))out.push(mix(a,b,da/(da-db)));}return out;};
 const emit=poly=>{for(let i=1;i<poly.length-1;i++)for(const v of [poly[0],poly[i],poly[i+1]]){positions.push(...v.p);normals.push(...v.n);uvs.push(...v.uv);}};
 const planes=[v=>v.p[0]-left,v=>right-v.p[0],v=>v.p[2]-back,v=>front-v.p[2]];
 for(let i=0;i<(index?.count||p.count);i+=3){let polygon=[0,1,2].map(j=>vertex(index?index.getX(i+j):i+j));const xs=polygon.map(v=>v.p[0]),zs=polygon.map(v=>v.p[2]);if(Math.max(...xs)<=left||Math.min(...xs)>=right||Math.max(...zs)<=back||Math.min(...zs)>=front){emit(polygon);continue;}for(const plane of planes){if(!polygon.length)break;emit(clip(polygon,v=>-plane(v)));polygon=clip(polygon,plane);}}
 const result=new THREE.BufferGeometry();result.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));result.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));result.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));return result;
}
