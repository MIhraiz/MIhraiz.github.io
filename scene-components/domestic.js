import * as THREE from 'three';
/** Room-independent domestic furniture. All surfaces use local coordinates. */
export function createDomestic(context){
 const {group,box,mesh,rod,cylinder,tube}=context.geometry,m=context.materials;
 const own=color=>{const v=new THREE.MeshStandardMaterial({color,roughness:.68});context.ownedMaterials.add(v);return v;};
 function roundTable({position=[0,0,0],radius=.48,height=.58,parent=context.root}={}){
  const root=group('round-house-table',position,parent);cylinder(radius,radius*.98,.075,m.crown,[0,height-.0375,0],root);
  const profile=[[.16,0],[.20,.045],[.12,.10],[.065,.20],[.085,height-.12],[.20,height-.075]].map(([r,y])=>new THREE.Vector2(r,y));mesh(new THREE.LatheGeometry(profile,32),m.oak,[0,0,0],root);
  for(let i=0;i<3;i++){const a=i*Math.PI*2/3;rod([0,.12,0],[Math.cos(a)*radius*.72,.045,Math.sin(a)*radius*.72],.05,m.darkWood,root);}
  context.register(root,'round-table');return {root,surface:{topY:height,radius}};
 }
 function fruitBowl({position=[0,0,0],scale=1,parent=context.root}={}){
  const root=group('ceramic-fruit-bowl',position,parent);root.scale.setScalar(scale);
  const profile=[[.08,0],[.12,.01],[.21,.075],[.23,.13],[.216,.14],[.198,.075],[.105,.025],[.075,.018]].map(([r,y])=>new THREE.Vector2(r,y));mesh(new THREE.LatheGeometry(profile,40),m.ceramic,[0,0,0],root);
  const red=own('#963e2d'),green=own('#99a14e'),gold=own('#c5a654');
  for(const [x,y,z,mat,pear] of [[-.08,.105,.02,red,false],[.08,.105,.04,green,false],[.02,.12,-.075,gold,true],[0,.19,.035,red,false]]){const fruit=mesh(new THREE.SphereGeometry(.07,24,18),mat,[x,y,z],root);fruit.scale.set(1,pear?1.35:.92,1);rod([x,y+.055,z],[x+.009,y+.09,z],.006,m.darkWood,root);const leaf=mesh(new THREE.SphereGeometry(1,12,8),m.leaf,[x+.025,y+.073,z],root);leaf.scale.set(.026,.005,.011);leaf.rotation.z=.4;}
  return context.register(root,'fruit-bowl');
 }
 function cupboard({position=[0,0,0],rotationY=0,width=1.65,height=1.05,depth=.46,parent=context.root}={}){
  const root=group('carved-house-cupboard',position,parent);root.rotation.y=rotationY;
  box([width-.10,height-.15,depth-.07],m.darkWood,[0,(height+.05)/2,-.035],root,.016);
  box([width+.06,.085,depth+.08],m.crown,[0,height-.0425,0],root,.010);
  box([width+.025,.09,depth+.035],m.oak,[0,.115,0],root,.008);
  for(const x of [-width*.41,width*.41])for(const z of [-depth*.3,depth*.3])cylinder(.045,.058,.12,m.darkWood,[x,.06,z],root);
  for(const side of [-1,1]){const w=(width-.15)/2,cx=side*(w/2+.016),bottom=.18,top=height-.13;
   box([w,top-bottom,.045],m.panel,[cx,(top+bottom)/2,depth/2+.005],root,.014);
   for(const x of [-w/2+.035,w/2-.035])box([.045,top-bottom-.025,.026],m.oak,[cx+x,(top+bottom)/2,depth/2+.041],root,.004);
   for(const y of [bottom+.035,top-.035])box([w-.10,.045,.026],m.oak,[cx,y,depth/2+.041],root,.004);
   mesh(new THREE.TorusGeometry(.025,.007,8,22),m.brass,[side*.09,height*.53,depth/2+.071],root);
   const stem=[];for(let i=0;i<=12;i++)stem.push([cx+.025*Math.sin(i/12*4),bottom+.12+i/12*(top-bottom-.23),depth/2+.032]);tube(stem,.006,m.brass,root);
   for(let i=0;i<4;i++){const leaf=mesh(new THREE.SphereGeometry(1,12,8),m.oak,[cx+(i%2?-.042:.042),bottom+.20+i*.11,depth/2+.036],root);leaf.scale.set(.048,.019,.009);leaf.rotation.z=i%2?-.55:.55;}
  }
  context.register(root,'cupboard');return {root,surface:{topY:height,width:width+.06,depth:depth+.08}};
 }
 function basket({position=[0,0,0],radius=.23,height=.28,parent=context.root}={}){
  const root=group('woven-house-basket',position,parent),wicker=own('#8f724e');
  for(let i=0;i<12;i++)mesh(new THREE.TorusGeometry(radius*(.78+.22*i/11),.008,6,40),wicker,[0,.015+i*(height-.03)/11,0],root).rotation.x=Math.PI/2;
  for(let i=0;i<28;i++){const a=i*Math.PI*2/28;rod([Math.cos(a)*radius*.78,0,Math.sin(a)*radius*.78],[Math.cos(a)*radius,height,Math.sin(a)*radius],.007,wicker,root);}
  cylinder(radius*.78,radius*.78,.02,m.darkWood,[0,.01,0],root);return context.register(root,'basket');
 }
 function hearthTools({position=[0,0,0],parent=context.root}={}){
  const root=group('hearth-tools',position,parent);box([.28,.035,.23],m.iron,[0,.0175,0],root,.01);rod([0,.02,0],[0,.72,0],.016,m.iron,root);rod([-.13,.69,0],[.13,.69,0],.014,m.iron,root);
  for(const x of [-.09,.09]){rod([x,.16,.02],[x,.67,.02],.011,m.iron,root);mesh(new THREE.TorusGeometry(.025,.007,8,18),m.brass,[x,.68,.02],root);}box([.07,.11,.014],m.iron,[-.09,.12,.02],root,.01);return context.register(root,'hearth-tools');
 }
 return {roundTable,fruitBowl,cupboard,basket,hearthTools};
}
