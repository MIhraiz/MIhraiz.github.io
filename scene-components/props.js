import * as THREE from 'three';
export function createProps(context){
 const {group,mesh,box,cylinder,rod,tube,lathe}=context.geometry,m=context.materials,random=context.random;
 const ownMaterial=properties=>{const material=new THREE.MeshStandardMaterial(properties);context.ownedMaterials.add(material);return material;};
 function book(p,size,color,parent=context.root,lying=false){const g=group('leather-bound-book',p,parent);if(lying)g.rotation.z=Math.PI/2;
  const mat=new THREE.MeshStandardMaterial({color,roughness:.86});context.ownedMaterials.add(mat);box([size[0],size[1],size[2]],m.paper,[0,0,0],g,.002);
  for(const side of [-1,1])box([.014,size[1]+.018,size[2]+.017],mat,[side*(size[0]/2+.006),0,0],g,.003);
  box([size[0]+.022,size[1]+.016,.024],mat,[0,0,size[2]/2+.006],g,.004);for(const yy of [-.34,.34])box([size[0]+.025,.008,.027],m.brass,[0,size[1]*yy,size[2]/2+.011],g,.002);return g;
 }
 function jug(p,s=1,parent=context.root){const g=group('glazed-earthenware',p,parent);g.scale.setScalar(s);lathe([[0,0],[.12,.01],[.19,.07],[.22,.23],[.17,.35],[.13,.38],[.13,.43],[.16,.45],[.16,.47],[.12,.48],[.11,.44],[.11,.39]],m.ceramic,[0,0,0],g);tube([[.15,.34,0],[.29,.37,0],[.33,.26,0],[.23,.16,0]],.022,m.ceramic,g);return g;}
 function leafGeometry(){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(-.12,.07,-.18,.18,-.075,.18);s.bezierCurveTo(-.07,.24,0,.30,0,.35);s.bezierCurveTo(0,.30,.07,.24,.075,.18);s.bezierCurveTo(.18,.18,.12,.07,0,0);const geo=new THREE.ShapeGeometry(s,8),a=geo.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.045*Math.sin(a.getY(i)*10));geo.computeVertexNormals();return geo;}
 const leafGeo=leafGeometry();context.ownedGeometry.add(leafGeo);
 function ivy(p,length,parent=context.root){const g=group('trailing-ivy',p,parent);for(let branch=0;branch<5;branch++){const bx=(branch-2)*.055,points=[];for(let i=0;i<=15;i++){const y=-i/15*length,x=bx+Math.sin(i*.68+branch)*.06;points.push([x,y,Math.cos(i*.48+branch)*.06]);if(i<15)for(const side of [-1,1]){const l=mesh(leafGeo,m.leaf,[x+side*.025,y,points.at(-1)[2]+.035],g);l.rotation.set(.2+random()*.4,side*.45,side*(.7+random()*.5)+Math.PI);l.scale.setScalar(.35+random()*.28);}}tube(points,.003,m.darkWood,g);}return g;}
 function plant(p,s=1,parent=context.root){const pot=jug(p,s,parent);for(let j=0;j<9;j++){const angle=j*2.4,stemH=.27+random()*.32;const tip=[Math.cos(angle)*.28,.45+stemH,Math.sin(angle)*.24];rod([0,.43,0],tip,.004,m.leaf,pot);for(let k=0;k<3;k++){const l=mesh(leafGeo,m.leaf,[tip[0]*k/3,.43+stemH*k/3,tip[2]*k/3],pot);l.rotation.set(random(),angle,k%2?.8:-.8);l.scale.setScalar(.6+random()*.2);}}return pot;}
 function stool(p,s=1,parent=context.root){const g=group('carved-stool',p,parent);g.scale.setScalar(s);box([.72,.10,.47],m.crown,[0,.58,0],g,.025);for(const x of [-.27,.27])for(const z of [-.16,.16])rod([x*1.15,.02,z*1.15],[x,.56,z],.037,m.darkWood,g);for(const z of [-.17,.17])rod([-.29,.25,z],[.29,.25,z],.025,m.oak,g);return g;}
 function lamp(p,parent=context.root,scale=1){const g=group('warm-table-lamp',p,parent);g.scale.setScalar(scale);lathe([[0,0],[.17,0],[.19,.035],[.16,.06],[.12,.07],[.17,.15],[.16,.27],[.08,.34],[.05,.36],[.045,.42]],m.brass,[0,0,0],g);cylinder(.018,.018,.16,m.brass,[0,.47,0],g);
  const shade=mesh(new THREE.CylinderGeometry(.15,.25,.37,48,1,true),m.shade,[0,.65,0],g);shade.castShadow=false;for(const yy of [.465,.835])mesh(new THREE.TorusGeometry(yy<.5?.25:.15,.006,6,48),m.brass,[0,yy,0],g).rotation.x=Math.PI/2;
  const bulb=mesh(new THREE.SphereGeometry(.045,16,12),ownMaterial({color:'#fff0ce',emissive:'#ffd297',emissiveIntensity:2}),[0,.54,0],g);bulb.castShadow=false;const l=new THREE.PointLight('#ffc782',3.5,3.0,2);l.position.set(0,.57,0);g.add(l);return g;
 }

 return {
 book:({position=[0,0,0],size=[.06,.30,.20],color='#654832',parent=context.root,lying=false})=>context.register(book(position,size,color,parent,lying),'book'),
 jug:({position=[0,0,0],scale=1,parent=context.root})=>context.register(jug(position,scale,parent),'jug'),
 ivy:({position=[0,0,0],length=1,parent=context.root})=>context.register(ivy(position,length,parent),'ivy'),
 plant:({position=[0,0,0],scale=1,parent=context.root})=>context.register(plant(position,scale,parent),'plant'),
 stool:({position=[0,0,0],scale=1,parent=context.root})=>context.register(stool(position,scale,parent),'stool'),
 lamp:({position=[0,0,0],scale=1,parent=context.root})=>context.register(lamp(position,parent,scale),'lamp'),
 };
}
