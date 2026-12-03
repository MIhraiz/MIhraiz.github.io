import * as THREE from 'three';

/** Local-space outdoor components; the caller owns their palette and plan. */
export function createLandscape(context){
 const {group,mesh,box,cylinder,rod,tube}=context.geometry,m=context.materials,random=context.random;
 const leafShape=new THREE.Shape();leafShape.moveTo(0,-.5);leafShape.bezierCurveTo(-.30,-.19,-.34,.18,0,.5);leafShape.bezierCurveTo(.34,.18,.30,-.19,0,-.5);
 const leafGeo=new THREE.ShapeGeometry(leafShape,4);const leafPos=leafGeo.attributes.position;for(let i=0;i<leafPos.count;i++)leafPos.setZ(i,.10*Math.sin(leafPos.getY(i)*Math.PI)+.2*Math.abs(leafPos.getX(i)));leafGeo.computeVertexNormals();context.ownedGeometry.add(leafGeo);
 function leaves(parent,clouds,count,scale=1){
  const leaves=new THREE.InstancedMesh(leafGeo,m.foliage,count),dummy=new THREE.Object3D(),color=new THREE.Color();leaves.castShadow=true;leaves.receiveShadow=true;leaves.name='individual-canopy-leaves';
  for(let i=0;i<count;i++){const c=clouds[i%clouds.length],angle=random()*Math.PI*2,r=Math.sqrt(random())*c[3];dummy.position.set(c[0]+Math.cos(angle)*r,c[1]+(random()-.5)*c[3]*.95,c[2]+Math.sin(angle)*r);dummy.rotation.set(-Math.PI/2+(random()-.5)*1.8,random()*Math.PI,(random()-.5)*Math.PI);const size=scale*(.19+random()*.21);dummy.scale.set(size*.62,size,1);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);color.setHSL(.19+random()*.07,.22+random()*.13,.52+random()*.23);leaves.setColorAt(i,color);}
  leaves.computeBoundingSphere();parent.add(leaves);return leaves;
 }
 function bough(parent,points,base,tip,segments=32,radial=12){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),geo=new THREE.TubeGeometry(curve,segments,1,radial,false),pos=geo.attributes.position;
  for(let i=0;i<=segments;i++){const t=i/segments,center=curve.getPointAt(t),radius=base*(1-t)+tip*t;for(let j=0;j<=radial;j++){const index=i*(radial+1)+j,p=new THREE.Vector3().fromBufferAttribute(pos,index).sub(center),r=radius*(1+.045*Math.sin(j*2.8+t*15));p.multiplyScalar(r).add(center);pos.setXYZ(index,p.x,p.y,p.z);}}
  geo.computeVertexNormals();return mesh(geo,m.bark,[0,0,0],parent);
 }
 function tree({position=[0,0,0],height=12,radius=.48,canopyCount=1700,parent=context.root,hero=false}){
  const g=group(hero?'old-guardian-tree':'woodland-tree',position,parent),h=height;g.rotation.y=random()*Math.PI*2;
  bough(g,[[0,0,0],[.1,h*.22,.12],[-.12,h*.48,0],[.4,h*.72,-.1],[.8,h,.15]],radius,radius*.14,...(hero?[]:[20,10]));
  const clouds=[];
  for(let i=0;i<7;i++){const a=i*2.4,level=.48+(i%4)*.105,len=h*(hero?.41:.30),end=[Math.cos(a)*len,h*(level+.17),Math.sin(a)*len];bough(g,[[0,h*level,0],[end[0]*.36,h*(level+.08),end[2]*.36],end],radius*.30,.022,...(hero?[]:[10,7]));clouds.push([...end,len*.62]);}
  clouds.push([.5,h*.95,0,h*.23]);leaves(g,clouds,canopyCount,hero?2.3:2.1);
  for(let i=0;i<(hero?9:5);i++){const a=i*2.39,length=radius*(hero?3.7:2.4);bough(g,[[0,radius*.48,0],[Math.cos(a)*length*.5,.16,Math.sin(a)*length*.5],[Math.cos(a)*length,-.03,Math.sin(a)*length]],radius*.32,.035,...(hero?[]:[8,7]));}
  return context.register(g,'tree');
 }
 function roof({position=[0,0,0],halfWidth=4,rise=2.3,length=7.5,sides=[-1,1],parent=context.root}){
  const g=group('shingled-gable-roof',position,parent),slope=Math.atan2(rise,halfWidth),slant=Math.hypot(halfWidth,rise),rows=Math.ceil(slant/.34),cols=Math.ceil(length/.43);
  for(const side of sides){
   const plane=box([slant,.10,length],m.exteriorWood,[side*halfWidth/2,-rise/2,0],g,.009);plane.rotation.z=-side*slope;
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const d=(r+.45)*slant/rows,t=d/slant,z=-length/2+(c+.5)*length/cols+(r%2?.09:0);
    const layer=.010*(rows-r); // Overlapping courses have distinct physical depths.
    const shingle=box([slant/rows+.055,.045,length/cols-.012],m.roof,[side*t*halfWidth,-t*rise+.082+layer,z],g,.009);shingle.rotation.z=-side*slope;
    if(random()<.34){const patch=mesh(new THREE.SphereGeometry(1,8,5),m.moss,[side*t*halfWidth,-t*rise+.118+layer,z],g);patch.scale.set(.15+random()*.09,.035,.16);patch.rotation.z=-side*slope;}
   }
   for(const z of [-length/2-.025,length/2+.025]){const bar=box([slant+.15,.14,.14],m.exteriorWood,[side*halfWidth/2,-rise/2+.08,z],g,.035);bar.rotation.z=-side*slope;}
  }
  const ridge=box([.24,.18,length+.20],m.exteriorWood,[0,.12,0],g,.06);ridge.name='ridge-beam';return context.register(g,'roof');
 }
 function flagstone({position=[0,0,0],width=2.1,depth=.65,height=.09,parent=context.root,material=m.stone}){
  const g=group('flagstone',position,parent),w=width/2-.016,d=depth/2-.016,s=new THREE.Shape();
  s.moveTo(-w+.13,-d);s.lineTo(w-.12,-d);s.lineTo(w,-d+.12);s.lineTo(w,d-.07);s.lineTo(w-.14,d);s.lineTo(-w+.08,d);s.lineTo(-w,d-.10);s.lineTo(-w,-d+.12);s.closePath();
  const slab=mesh(new THREE.ExtrudeGeometry(s,{depth:height-.018,bevelEnabled:true,bevelSize:.016,bevelThickness:.009,bevelSegments:2}),material,[0,.009,0],g);slab.rotation.x=-Math.PI/2;
  g.userData.width=width;return context.register(g,'flagstone');
 }
 function shrub({position=[0,0,0],radius=1,height=1.4,count=900,parent=context.root}){const g=group('woodland-shrub',position,parent);leaves(g,[[0,height*.56,0,radius],[radius*.48,height*.64,0,radius*.64],[-radius*.48,height*.4,.1,radius*.72]],count,.85);return context.register(g,'shrub');}
 function groundCover({bounds=[-14,14,-8,22],count=6500,groundY=0,heightAt=()=>0,exclude=()=>false,parent=context.root}){
  const g=group('woodland-ground-cover',[0,groundY,0],parent),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([-.017,0,0,.017,0,0,-.009,.17,.014,.009,.17,.014,.004,.30,.06],3));geo.setIndex([0,1,2,1,3,2,2,3,4]);geo.computeVertexNormals();context.ownedGeometry.add(geo);
  const grass=new THREE.InstancedMesh(geo,m.grass,count),dummy=new THREE.Object3D(),color=new THREE.Color();let placed=0;
  for(let attempts=0;placed<count&&attempts<count*8;attempts++){const x=bounds[0]+random()*(bounds[1]-bounds[0]),z=bounds[2]+random()*(bounds[3]-bounds[2]);if(exclude(x,z))continue;dummy.position.set(x,heightAt(x,z),z);dummy.rotation.set(0,random()*Math.PI*2,0);dummy.scale.setScalar(.45+random()*.9);dummy.updateMatrix();grass.setMatrixAt(placed,dummy.matrix);color.setHSL(.18+random()*.10,.25+random()*.20,.38+random()*.20);grass.setColorAt(placed,color);placed++;}
  grass.count=placed;grass.receiveShadow=true;grass.computeBoundingSphere();g.add(grass);return context.register(g,'ground-cover');
 }
 function kitchenGarden({position=[0,0,0],parent=context.root}){
  const g=group('kitchen-garden',position,parent);
  function bed(x,z,width,depth){const b=group('raised-stone-bed',[x,0,z],g);box([width,.22,depth],m.soil,[0,.11,0],b,.03);
   for(const side of [-1,1]){for(let i=0;i<5;i++)box([width/5-.014,.32,.15],m.stone,[-width/2+(i+.5)*width/5,.13,side*depth/2],b,.045);for(let i=0;i<3;i++)box([.15,.32,depth/3-.02],m.stone,[side*width/2,.13,-depth/2+(i+.5)*depth/3],b,.04);}return b;}
  const tomatoes=bed(0,0,2.2,1.4);tomatoes.name='tomato-bed';
  for(const x of [-.65,0,.65]){
   rod([x,.2,0],[x+.04,1.60,-.07],.014,m.exteriorWood,tomatoes);
   tube([[x,.22,0],[x-.06,.67,.01],[x+.07,1.25,.04],[x,1.5,0]],.012,m.foliage,tomatoes);
   for(let j=0;j<7;j++){const y=.40+j*.145,side=j%2?1:-1,tip=[x+side*.23,y+.10,.10];rod([x,y,0],tip,.006,m.foliage,tomatoes);for(let k=0;k<3;k++){const l=mesh(leafGeo,m.foliage,[tip[0]-(k-1)*.055,tip[1]+k*.026,tip[2]+k*.04],tomatoes);l.scale.set(.18,.30,1);l.rotation.set(.9,.2,side*.7+k*.7);}if(j<5){const fruit=mesh(new THREE.SphereGeometry(.074,16,12),m.tomato,[tip[0],y-.03,.13],tomatoes);fruit.scale.y=.9;for(let k=0;k<5;k++){const angle=k*Math.PI*2/5;rod([tip[0],y+.036,.13],[tip[0]+Math.cos(angle)*.04,y+.04,.13+Math.sin(angle)*.04],.006,m.foliage,tomatoes);}}}
  }
  const cucumbers=bed(0,2.1,2.2,1.3);cucumbers.name='cucumber-bed';
  for(const x of [-.90,.90])rod([x,0,-.3],[x,1.95,-.3],.026,m.exteriorWood,cucumbers);
  for(let j=0;j<5;j++)rod([-.92,.42+j*.33,-.3],[.92,.42+j*.33,-.3],.015,m.exteriorWood,cucumbers);
  for(const x of [-.55,0,.55]){rod([x,.2,-.3],[x,1.93,-.3],.009,m.exteriorWood,cucumbers);const pts=[];for(let j=0;j<12;j++)pts.push([x+Math.sin(j)*.065,.25+j*.14,-.25+Math.cos(j)*.04]);tube(pts,.009,m.foliage,cucumbers);for(let j=0;j<8;j++){const y=.44+j*.17,side=j%2?1:-1,l=mesh(leafGeo,m.foliage,[x+side*.13,y,-.14],cucumbers);l.scale.set(.31,.38,1);l.rotation.set(.2,side*.3,side*.7);if(j%2===0){const fruit=mesh(new THREE.CapsuleGeometry(.035,.17,6,12),m.cucumber,[x+.04,y-.10,-.08],cucumbers);fruit.rotation.z=.2;}}}
  return context.register(g,'kitchen-garden');
 }
 return {tree,roof,flagstone,groundCover,kitchenGarden,shrub};
}
