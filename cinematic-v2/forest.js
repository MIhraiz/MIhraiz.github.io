import * as THREE from 'three';
export function buildForest(h){
 const {scene,cyl,pipe}=h;let seed=8943;const rand=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
 const leaves=[],grass=[];
 function branch(a,b,r){const delta=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)),m=cyl(r*.55,r,delta.length(),'#7c7155',a);m.position.addScaledVector(delta,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return m;}
 function crown(cx,cy,cz,r,count){for(let i=0;i<count;i++){const u=rand()*Math.PI*2,v=Math.acos(rand()*2-1),d=Math.cbrt(rand())*r;leaves.push({p:[cx+Math.cos(u)*Math.sin(v)*d,cy+Math.cos(v)*d*.48,cz+Math.sin(u)*Math.sin(v)*d],s:.32+rand()*.35,r:[rand()*Math.PI,rand()*6.28,rand()*6.28],color:new THREE.Color().setHSL(.20+rand()*.08,.30+rand()*.15,.16+rand()*.15)});}}
 const positions=[[-10,7],[10,4],[-9,-3],[9,-6],[-14,13],[13,13],[-14,-11],[14,-14],[-4,-13],[3,-15],[-20,3],[20,2],[-22,-15],[23,-13],[-25,19],[25,20],[-15,-24],[0,-25],[17,-26],[-29,-5],[29,-4]];
 for(const [x,z] of positions){const ht=10+rand()*6,r=.28+rand()*.24;cyl(r*.45,r,ht,'#7c7155',[x,ht/2-.1,z]);
  for(let j=0;j<7;j++){const a=j*2.399+rand()*.5,y=ht*(.55+j*.035),distance=2+rand()*2.1,tip=[x+Math.cos(a)*distance,y+2+rand(),z+Math.sin(a)*distance];branch([x,y,z],tip,r*.55);crown(...tip,1.8+rand()*.6,180);}
 }
 for(let j=0;j<9;j++){const a=j*2.399,tip=[-3+Math.cos(a)*4,13.8+j%3,-3+Math.sin(a)*4];branch([-3,10.4+j*.3,-3],tip,.25);crown(...tip,2.6,250);}
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-.34,.36,.045,0,1,0,.34,.36,-.045,0,.42,.10],3));geometry.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);geometry.computeVertexNormals();
 const material=new THREE.MeshStandardMaterial({color:'#d6d5a2',roughness:.85,side:THREE.DoubleSide});
 const mesh=new THREE.InstancedMesh(geometry,material,leaves.length),dummy=new THREE.Object3D();mesh.name='individual-forest-leaves';mesh.userData.dynamic=true;
 leaves.forEach((l,i)=>{dummy.position.set(...l.p);dummy.rotation.set(...l.r);dummy.scale.setScalar(l.s);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,l.color);});mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
 // Fine vegetation breaks up the forest floor without flat background plates.
 for(let i=0;i<6500;i++){const x=(rand()-.5)*44,z=(rand()-.5)*44;
  if(Math.abs(x)<6.6&&Math.abs(z)<6.6||z>6&&z<23&&Math.abs(x+3)<1.7||x>-1.2&&x<5.8&&z>6&&z<11)continue;
  grass.push([x,0,z,rand()*.24+.12,rand()*6.28]);}
 const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.03,0,0,.03,0,0,.055,.68,.035,.02,1,.08],3));blade.setIndex([0,1,2,0,2,3]);blade.computeVertexNormals();
 const lawn=new THREE.InstancedMesh(blade,new THREE.MeshStandardMaterial({color:'#728647',roughness:1,side:THREE.DoubleSide}),grass.length);lawn.userData.dynamic=true;lawn.name='forest-grass';
 grass.forEach(([x,y,z,s,r],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,r,0);dummy.scale.setScalar(s);dummy.updateMatrix();lawn.setMatrixAt(i,dummy.matrix);});lawn.receiveShadow=true;scene.add(lawn);
}
