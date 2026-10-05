import * as THREE from 'three';
export function createWorkshop(context){
 const {group,box,mesh,cylinder,rod,lathe}=context.geometry,m=context.materials;
 function workbench({position=[0,0,0],rotationY=0,width=3.15,depth=.72,height=.94,parent=context.root}){
  const g=group('joiners-workbench',position,parent);g.rotation.y=rotationY;
  box([width,.11,depth],m.crown,[0,height-.055,0],g,.018);
  for(const x of [-width/2+.15,width/2-.15])for(const z of [-depth/2+.12,depth/2-.12])lathe([[.06,0],[.065,.035],[.04,.10],[.05,.20],[.035,.35],[.055,.48],[.045,height-.11]],m.darkWood,[x,0,z],g);
  const drawerWidth=width*.245;for(const x of [-width*.32,width*.32]){box([drawerWidth,.20,depth-.15],m.oak,[x,height-.215,-.015],g,.009);box([drawerWidth-.035,.16,.030],m.panel,[x,height-.215,depth/2-.065],g,.008);mesh(new THREE.TorusGeometry(.031,.008,8,20,Math.PI),m.iron,[x,height-.22,depth/2-.04],g);}
  box([width-.29,.075,depth-.19],m.oak,[0,.23,0],g,.010);
  context.register(g,'workbench');g.userData.mounts={topY:height,centerY:height-.055,frontZ:depth/2,backZ:-depth/2};return {root:g,surface:g.userData.mounts};
 }
 function androidFigure({position=[0,0,0],scale=1,material,parent=context.root}){
  const g=group('android-figure',position,parent);g.scale.setScalar(scale);
  const skin=material||new THREE.MeshStandardMaterial({color:'#95b842',roughness:.37,metalness:.1});if(!material)context.ownedMaterials.add(skin);
  cylinder(.108,.108,.20,skin,[0,.21,0],g);
  cylinder(.048,.048,.026,skin,[0,.319,0],g);
  mesh(new THREE.SphereGeometry(.115,32,18,0,Math.PI*2,0,Math.PI/2),skin,[0,.328,0],g);
  for(const side of [-1,1]){mesh(new THREE.CapsuleGeometry(.030,.08,8,16),skin,[side*.054,.065,0],g);mesh(new THREE.CapsuleGeometry(.028,.12,8,16),skin,[side*.148,.22,0],g);rod([side*.10,.24,0],[side*.148,.24,0],.018,skin,g);rod([side*.064,.414,0],[side*.101,.480,0],.006,skin,g);mesh(new THREE.SphereGeometry(.010,14,10),m.black,[side*.046,.375,.101],g);}
  return context.register(g,'android-figure');
 }
 function moduleBlock({position=[0,0,0],color='#625184',parent=context.root}){
  const g=group('shared-module',position,parent),body=new THREE.MeshStandardMaterial({color,roughness:.38,metalness:.18});context.ownedMaterials.add(body);
  box([.26,.23,.23],body,[0,.115,0],g,.022);for(const side of [-1,1]){const port=cylinder(.026,.026,.033,m.brass,[side*.145,.115,0],g);port.rotation.z=Math.PI/2;}
  for(const x of [-.093,.093])for(const y of [.045,.185])mesh(new THREE.SphereGeometry(.007,10,8),m.brass,[x,y,.116],g);
  return context.register(g,'module-block');
 }
 return {workbench,androidFigure,moduleBlock};
}
