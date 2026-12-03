import * as THREE from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

/** Hollow organic envelope. The caller supplies the room clearance and openings. */
export function createTreeHome(context){
 const {group,mesh,box,rod}=context.geometry,m=context.materials;
 function treeHome({position=[0,0,0],height=17,radiusAt,openings=[],omit=()=>false,thickness=.16,parent=context.root}){
  if(typeof radiusAt!=='function')throw new Error('Tree homes require a radius profile.');
  const root=group('inhabited-tree',position,parent),angular=180,vertical=100;
  const angles=Array.from({length:angular+1},(_,i)=>-Math.PI+i*Math.PI*2/angular),levels=Array.from({length:vertical+1},(_,i)=>i*height/vertical);
  for(const o of openings){angles.push(o.angle-o.halfAngle,o.angle+o.halfAngle);levels.push(o.bottom,o.top);}
  const unique=values=>[...new Set(values)].sort((a,b)=>a-b),aa=unique(angles),yy=unique(levels),positions=[],uvs=[];
  const point=(a,y,inner=false)=>{const r=radiusAt(a,y)-(inner?thickness:0);return [Math.sin(a)*r,y,Math.cos(a)*r];};
  const valid=(a,y)=>!omit(a,y)&&!openings.some(o=>Math.abs(a-o.angle)<o.halfAngle&&y>o.bottom&&y<o.top);
  function quad(a,b,c,d,tex){for(const p of [a,b,d,b,c,d])positions.push(...p);uvs.push(...tex[0],...tex[1],...tex[3],...tex[1],...tex[2],...tex[3]);}
  // Texture follows real arc length, so bark is not smeared where the radius
  // changes quickly. A whole number of repeats keeps the seam closed.
  const arc=[0],refY=height*.3;for(let i=1;i<aa.length;i++){const p=point(aa[i-1],refY),q=point(aa[i],refY);arc.push(arc[i-1]+Math.hypot(q[0]-p[0],q[2]-p[2]));}
  const turns=Math.max(1,Math.round(arc.at(-1)/4*3))/3,around=arc.map(v=>v/arc.at(-1)*turns);
  const filled=Array.from({length:yy.length-1},(_,j)=>Array.from({length:aa.length-1},(_,i)=>valid((aa[i]+aa[i+1])/2,(yy[j]+yy[j+1])/2)));
  for(let j=0;j<yy.length-1;j++)for(let i=0;i<aa.length-1;i++){
   if(!filled[j][i])continue;const a0=aa[i],a1=aa[i+1],y0=yy[j],y1=yy[j+1],a=point(a0,y0),b=point(a1,y0),c=point(a1,y1),d=point(a0,y1),ai=point(a0,y0,true),bi=point(a1,y0,true),ci=point(a1,y1,true),di=point(a0,y1,true),uv=[[around[i],y0/4],[around[i+1],y0/4],[around[i+1],y1/4],[around[i],y1/4]];
   quad(a,b,c,d,uv);quad(bi,ai,di,ci,uv);
   if(i===0||!filled[j][i-1])quad(ai,a,d,di,uv);if(i===aa.length-2||!filled[j][i+1])quad(b,bi,ci,c,uv);
   if(j===0||!filled[j-1][i])quad(ai,bi,b,a,uv);if(j===yy.length-2||!filled[j+1][i])quad(d,c,ci,di,uv);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));const smooth=mergeVertices(geometry);geometry.dispose();smooth.computeVertexNormals();
  const bark=mesh(smooth,m.bark,[0,0,0],root);bark.name='continuous-hollow-trunk';
  context.register(root,'tree-home');
  return {root,surfaceAt(angle,y){return new THREE.Vector3(...point(angle,y));}};
 }
 function branch({position=[0,0,0],points,radius=.5,tip=.05,material=m.bark,parent=context.root}){
  const root=group('living-root-or-branch',position,parent),curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),segments=48,radial=18,geo=new THREE.TubeGeometry(curve,segments,1,radial,false),pos=geo.attributes.position;
  for(let i=0;i<=segments;i++){const t=i/segments,center=curve.getPointAt(t),r=THREE.MathUtils.lerp(radius,tip,t);for(let j=0;j<=radial;j++){const n=i*(radial+1)+j,p=new THREE.Vector3().fromBufferAttribute(pos,n).sub(center);p.multiplyScalar(r*(1+.04*Math.sin(j*3+t*12))).add(center);pos.setXYZ(n,p.x,p.y,p.z);}}
  geo.computeVertexNormals();mesh(geo,material,[0,0,0],root);return context.register(root,'branch');
 }
 function footbridge({position=[0,0,0],length=3.8,width=1.5,rise=.24,parent=context.root}){
  const root=group('arched-footbridge',position,parent),deckY=x=>.15+rise*Math.sin((x/length+.5)*Math.PI),count=19,stride=length/count;
  for(let i=0;i<count;i++){const x=-length/2+(i+.5)*stride,plank=box([stride-.008,.10,width],m.exteriorWood,[x,deckY(x),0],root,.012);plank.rotation.z=Math.atan(rise*Math.PI/length*Math.cos((x/length+.5)*Math.PI));}
  for(const side of [-1,1]){const points=[];for(let i=0;i<=12;i++){const x=-length/2+i*length/12;points.push([x,deckY(x)-.11,side*(width/2-.10)]);}branch({points,radius:.075,tip:.075,material:m.exteriorWood,parent:root});
   for(let i=0;i<=4;i++){const x=-length/2+i*length/4,y=deckY(x);rod([x,y-.12,side*width/2],[x+.035,y+.74,side*width/2],.035,m.exteriorWood,root);}
   for(const h of [.39,.70]){const pts=[];for(let i=0;i<=12;i++){const x=-length/2+i*length/12;pts.push([x,deckY(x)+h,side*width/2]);}branch({points:pts,radius:.025,tip:.025,material:m.exteriorWood,parent:root});}
  }
  for(const x of [-length/2,length/2])box([.40,.35,width+.12],m.stone,[x,-.10,0],root,.05);
  root.userData.deck={length,width,rise};return context.register(root,'footbridge');
 }
 return {treeHome,branch,footbridge};
}
