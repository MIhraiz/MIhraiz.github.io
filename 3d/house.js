import * as THREE from 'three';
import { buildWelcomeCertificate } from './welcome-certificate.js';
import { buildKitchenGarden, buildFrontPath, ENTRANCE_STEP_WIDTH } from './kitchen-garden.js';

export function buildHouse(h){
 const {scene,box,cyl,ball,group,add,light,glow,pipe,board,clickable}=h;
 let seed=713;const rand=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
 // Textured timber and moss keep the small silhouette tactile and imperfect.
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=512;const ctx=canvas.getContext('2d');
 ctx.fillStyle='#8c7753';ctx.fillRect(0,0,256,512);
 for(let i=0;i<180;i++){ctx.strokeStyle=i%2?'#342b2545':'#e5bc7440';ctx.lineWidth=1+rand()*3;ctx.beginPath();const x=rand()*256;ctx.moveTo(x,0);ctx.bezierCurveTo(x+15,140,x-20,350,x+4,512);ctx.stroke();}
 const wood=new THREE.CanvasTexture(canvas);wood.colorSpace=THREE.SRGBColorSpace;
 function timber(obj){obj.material=obj.material.clone();obj.material.map=wood;return obj;}
 box([100,.3,100],'#425237',[0,-.25,-12]);
 for(let i=0;i<36;i++){
  const x=(rand()-.5)*65,z=(rand()-.5)*65-5;if(Math.abs(x)<10&&z>-10&&z<16||x>0&&x<16&&z>6)continue;
  const s=.7+rand()*.65,g=group([x,0,z]);timber(cyl(.35*s,.65*s,12*s,'#7c7155',[0,6*s,0],g));
  for(let j=0;j<5;j++){const a=j*2.4;const leaf=add(new THREE.IcosahedronGeometry(2.3*s,1),['#3c5940','#526d43','#657b4c'][j%3],[Math.sin(a)*2*s,(10+j%2*2)*s,Math.cos(a)*2*s],g);leaf.scale.y=.65;}
 }
 const tree=timber(cyl(.85,1.1,18,'#7b704c',[-3,8.8,-3]));
 for(let i=0;i<8;i++){const a=i*2.4;const leaf=add(new THREE.IcosahedronGeometry(2.8,1),['#46613c','#587342','#72884b'][i%3],[-3+Math.sin(a)*3,15+i%3,-3+Math.cos(a)*3]);leaf.scale.y=.6;}
 buildFrontPath({add});
 buildKitchenGarden({box,cyl,ball,group,add,pipe,board});
 // Square footprint: three useful rooms and one stair quadrant on each floor.
 function upperSlab(top,depth,color){
  const outline=new THREE.Shape();outline.moveTo(-6,0);outline.lineTo(0,0);outline.lineTo(0,-6);outline.lineTo(6,-6);outline.lineTo(6,6);outline.lineTo(-6,6);outline.closePath();
  const slab=add(new THREE.ExtrudeGeometry(outline,{depth,bevelEnabled:false}),color,[0,top,0]);slab.rotation.x=Math.PI/2;return slab;
 }
 for(const y of [0,3.5]){
  if(y===0)box([12,.2,12],'#73583b',[0,0,0]);
  else upperSlab(3.6,.2,'#73583b');
  for(let row=0;row<24;row++){const z=5.75-row*.5;for(const x of [-3,3])if(y===0||x>0||z>0)box([5.96,.05,.485],row%3?'#a58b61':'#927751',[x,y+.13,z]);}
 }
 // Low ground-floor ceiling; the upper rooms open into the sloping roof.
 upperSlab(3.425,.15,'#76583a');
 const atticWalls=[];
 for(let floor=0;floor<2;floor++){
  const y=floor*3.5,H=floor?1.88:3.3;
  // Outer east and west walls: the attic side walls sit under low eaves.
  for(const side of [-1,1])for(const z of [-3,3]){
   const x=side*6;
   if(floor===0&&side===-1&&z===3){box([.22,3.3,6],'#c1aa7d',[x,1.78,z]);continue;}
   if(floor===0){box([.22,.95,6],'#c1aa7d',[x,y+.56,z]);box([.22,.6,6],'#bda278',[x,y+3,z]);
    for(const dz of [-2,2])box([.22,1.95,2],'#c1aa7d',[x,y+1.85,z+dz]);
    for(const dz of [-1.05,1.05])timber(box([.33,2,.11],'#795936',[x,y+1.85,z+dz]));
    for(const wy of [.86,2.86])timber(box([.34,.11,2.2],'#795936',[x,y+wy,z]));
    box([.2,1.9,.055],'#765839',[x,y+1.85,z]);
   }else box([.22,H,6],'#b3a079',[x,y+H/2,z]);
  }
  // Shared walls; no corridors. Each opening serves an adjacent square room.
  function partition(zCenter,axis){const wall=group([0,y,0]);if(axis==='x')wall.rotation.y=Math.PI/2;
   const d=zCenter;for(const side of [-1,1])box([2.01,3.25,.18],'#b59d76',[side*2.02,1.75,d],wall);
   box([2.1,.72,.18],'#ac956e',[0,3.015,d],wall);
   for(const x of [-1.075,1.075])timber(box([.12,2.55,.24],'#785735',[x,1.45,d],wall));
   const arch=add(new THREE.TorusGeometry(1.04,.065,6,24,Math.PI),'#8f6b43',[0,2.25,d],wall);
   if(floor)atticWalls.push(wall);return wall;
  }
  // Each half-wall is centred on the room's doorway, along the grid midlines.
  for(const z of [-3,3]){const wall=partition(0,'x');wall.position.z=z;if(floor===0&&z===3)wall.position.x=1.2;}
  for(const x of [-3,3]){const wall=partition(0,'z');wall.position.x=x;}
  for(const [x,z] of [[-3,3],[3,3],[3,-3]]){
   const rug=box([3.25,.015,2.65],floor?'#5f7060':'#806d50',[x,y+.17,z]);
   for(const zz of [-1.15,1.15])box([3.05,.015,.04],'#c4ad76',[x,y+.185,z+zz]);
   light([x,y+2.7,z],'#ffe1a1',15,6);
  }
 }
 // Continuous rim beams seal the floor-to-wall junction around the open stairwell.
 for(const x of [-6,6])box([.30,.28,12.2],'#8a704a',[x,3.40,0]);
 for(const z of [-6,6])box([12.2,.28,.30],'#8a704a',[0,3.40,z]);
 // Front lower wall has a rounded entrance; upper front is a timber gable.
 for(const [x,w] of [[-5.1,1.8],[2.1,7.8]])box([w,3.35,.24],'#b59d73',[x,1.78,6]);
 box([2.15,.52,.24],'#b59d73',[-3,3.18,6]);
 box([12,3.35,.22],'#b19d75',[0,1.78,-6]);
 function gable(z,rotation=0){
  const s=new THREE.Shape();s.moveTo(-6.12,-.06);s.lineTo(6.12,-.06);
  for(let i=0;i<=48;i++){const x=6.12-i/48*12.24,t=Math.abs(x)/6.65;const roofY=8.85-3.9*t-.1*Math.sin(t*Math.PI)+.12*Math.sin(z*.35)*t;s.lineTo(x,roofY-3.5+.025);}
  s.closePath();const g=add(new THREE.ShapeGeometry(s),'#bfa780',[0,3.5,z],scene,{side:THREE.DoubleSide});g.rotation.y=rotation;return g;
 }
 gable(6.04);gable(-6.04,Math.PI);
 // Curved roof slopes droop over the eaves. Shingles replace long metal seams.
 function roofSurface(side){const verts=[],uv=[],indices=[];const nx=16,nz=16;
  for(let z=0;z<=nz;z++)for(let i=0;i<=nx;i++){const t=i/nx,x=side*t*6.65,y=8.85-3.9*t-.1*Math.sin(t*Math.PI),zz=-6.7+z/nz*13.5;verts.push(x,y+.12*Math.sin(zz*.35)*t,zz);uv.push(t,z/nz);}
  for(let z=0;z<nz;z++)for(let i=0;i<nx;i++){const a=z*(nx+1)+i,b=a+nx+1;if(side>0)indices.push(a,b,a+1,b,b+1,a+1);else indices.push(a,a+1,b,b,a+1,b+1);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
  add(geo,'#506449',[0,0,0],scene,{side:THREE.DoubleSide});
  for(let row=0;row<11;row++)for(let col=0;col<18;col++){const t=(row+.4)/11,x=side*t*6.65,z=-6.6+col*.76+(row%2)*.2,y=8.91-3.9*t-.1*Math.sin(t*Math.PI)+.12*Math.sin(z*.35)*t;const tile=box([.66,.055,.75],['#65714c','#6e7950','#526447','#788050'][(row+col)%4],[x,y,z]);tile.rotation.z=-side*.535;}
  pipe([[side*6.75,4.85,6.7],[side*4,6.5,6.8],[side*1,8.45,6.8],[0,8.97,6.7]],'#806b43',.14);
 }
 roofSurface(-1);roofSurface(1);
 // Round attic windows and a small lopsided porch keep the cottage domestic.
 function roundWindow(x,y,z,r){const g=group([x,y,z]);cyl(r,r,.1,'#e5be71',[0,0,0],g,glow('#ffc16c',.6)).rotation.x=Math.PI/2;add(new THREE.TorusGeometry(r+.08,.09,8,40),'#685332',[0,0,.05],g);box([.06,r*1.9,.08],'#715b38',[0,0,.12],g);box([r*1.9,.06,.08],'#715b38',[0,0,.12],g);return g;}
 roundWindow(-2.7,5.95,6.2,.56);roundWindow(2.7,5.95,6.2,.56);roundWindow(0,7.55,6.22,.35);
 // Ground-floor round window on the right, with a little flower box.
 roundWindow(2.8,1.9,6.23,.72);box([1.9,.25,.48],'#7c6543',[2.8,.95,6.3]);
 // A small glazed opening beside the entrance replaces the certificate wall's window.
 const entranceWindow=roundWindow(-5.13,1.95,6.23,.39);
 const innerEntranceWindow=roundWindow(-5.13,1.95,5.82,.39);innerEntranceWindow.rotation.y=Math.PI;
 box([1.12,.12,.28],'#8d744f',[-5.13,1.43,6.26]);
 for(let i=0;i<7;i++){ball(.18,'#6e894b',[2.05+i*.25,1.15,6.4]);if(i%2)ball(.065,'#dbb66a',[2.05+i*.25,1.31,6.44]);}
 box([4.5,.15,1.9],'#8e744e',[-3,.1,6.9]);
 for(const x of [-5.1,-.9])timber(box([.16,2.65,.16],'#876842',[x,1.4,7.6]));
 const awning=box([4.8,.15,2.1],'#5f744f',[-3,3.08,6.85]);awning.rotation.x=.18;
 for(let i=0;i<3;i++)box([ENTRANCE_STEP_WIDTH,.14,.5],'#9b997c',[-3,.02-i*.035,8+i*.4]);
 const door=group([-4.02,.2,6.2]);box([2.04,2.43,.16],'#977345',[1.02,1.22,0],door);
 const ds=new THREE.Shape();ds.absarc(0,0,1.02,0,Math.PI,false);ds.closePath();add(new THREE.ShapeGeometry(ds),'#977345',[1.02,2.43,.01],door);
 for(let i=0;i<8;i++)box([.017,2.35,.015],'#725530',[.17+i*.24,1.21,.09],door);
 add(new THREE.TorusGeometry(.15,.025,7,24),'#dbb773',[1.65,1.12,.15],door);
 add(new THREE.TorusGeometry(1.14,.14,8,32,Math.PI),'#a09b78',[-3,2.68,6.38]);for(const x of [-4.14,-1.86])box([.28,2.55,.3],'#a09b78',[x,1.4,6.32]);
 light([-1.45,2.2,6.7],'#ffc377',10,5);ball(.13,'#ffd58b',[-1.45,2.15,6.5],scene,glow('#ffbf65',1));
 // The roots remain grounded and asymmetric, not tall decorative columns.
 for(const side of [-1,1]){timber(pipe([[side*7.4,0,8],[side*6.6,.6,5],[side*6.6,1,1],[side*6.7,1.5,-3]],'#7c6d48',.25));}
 // Exposed timber, uneven siding and a little ivy break up the plaster facade.
 timber(box([12.1,.18,.16],'#79623e',[0,3.5,6.21]));
 timber(box([.15,4.7,.14],'#7d6541',[0,5.9,6.21]));
 for(const side of [-1,1]){
  timber(pipe([[side*5.5,3.6,6.2],[side*3.7,4.6,6.2],[side*1.3,7.6,6.2]],'#7b6541',.07));
  for(let i=0;i<16;i++){const x=side*(5.68+Math.sin(i*.45)*.13),y=.5+i*.25;const leaf=ball(.105,i%2?'#728a4b':'#547341',[x,y,6.3]);leaf.scale.set(.9,1.3,.32);leaf.rotation.z=Math.sin(i)*.6;}
 }
 for(let i=0;i<9;i++){const y=.24+i*.32;box([7.4,.025,.04],'#9d845d',[2.1,y,6.16]);}
 for(let i=0;i<60;i++){const x=(rand()-.5)*16,z=(rand()-.5)*17;if(Math.abs(x)<5.8&&Math.abs(z)<6||Math.abs(x+3)<1.3&&z>6)continue;const leaf=add(new THREE.IcosahedronGeometry(.15+rand()*.3,0),i%2?'#648348':'#7b9051',[x,.14,z]);leaf.scale.set(1.5,.55,1);}
 // Chimney and tiny amber fairy lights under the porch.
 box([.65,1.75,.7],'#969078',[4.15,7.35,-2]);box([.85,.14,.92],'#5c634e',[4.15,8.3,-2]);
 for(let i=0;i<9;i++){const x=-5+i*.5;ball(.045,'#ffdb91',[x,2.89-Math.sin(i/8*Math.PI)*.16,7.8],scene,glow('#ffd581',1.5));}
 // Stair corner: open treads wind around the trunk inside the 6×6 quadrant.
 for(let i=0;i<30;i++){const u=i/30,a=Math.PI/2+u*Math.PI*2,g=group([-3,.18+u*3.5,-3]);g.rotation.y=a;box([.48,.12,1.15],'#a4885b',[0,0,1.65],g);if(i%2===0)box([.05,.8,.05],'#796344',[0,.45,2.18],g);}
 const rail=[];for(let i=0;i<=60;i++){const u=i/60,a=Math.PI/2+u*Math.PI*2;rail.push([-3+Math.sin(a)*2.18,1+u*3.5,-3+Math.cos(a)*2.18]);}pipe(rail,'#bba374',.045);
 box([1.25,.14,1.7],'#987d50',[-.65,3.62,-3]);light([-4.3,3.2,-4.5],'#ffda9c',14,7);
 // The entrance's west wall is solid; its window moved beside the front door.
 buildWelcomeCertificate({group,box,clickable});
 // Trim attic partitions to the sloping roof, instead of leaving full-height
 // walls poking out through the eaves. The central doorways retain headroom.
 scene.updateMatrixWorld(true);
 for(const root of atticWalls)root.traverse(mesh=>{if(!mesh.isMesh)return;const geo=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld),p=geo.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,Math.min(p.getY(i),8.6-Math.abs(p.getX(i))*.59));
  geo.computeVertexNormals();const inverse=mesh.matrixWorld.clone().invert();geo.applyMatrix4(inverse);mesh.geometry=geo;
 });
 return {door};
}
