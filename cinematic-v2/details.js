import * as THREE from 'three';
export function decorateHouse(h,models){
 const {box,cyl,group,add,pipe,scene,light}=h;
 // Heavy carved timber gives the architecture thickness and joins the rooms.
 for(const floor of [0,3.5])for(const x of [-6,0,6])for(const z of [-6,0,6])box([.24,3.25,.24],'#735537',[x,floor+1.77,z]);
 for(const z of [-5.8,-3,0,3,5.8])box([11.7,.18,.21],'#735537',[0,3.22,z]);
 for(const x of [-5.8,-3,0,3,5.8])box([.18,.14,11.7],'#80613f',[x,3.28,0]);
 for(const floor of [0,3.5]){
  for(const x of [-5.82,5.82])box([.1,.17,11.6],'#785735',[x,floor+.29,0]);
  for(const z of [-5.82,5.82])box([11.6,.17,.1],'#785735',[0,floor+.29,z]);
 }
 // Window mullions are real geometry. The openings stay transparent to the forest.
 for(const side of [-1,1])for(const z of [-3,3]){if(side<0&&z>0)continue;
  for(const y of [1.23,1.9,2.55])box([.25,.035,1.95],'#735537',[side*5.97,y,z]);
  for(const dz of [-.5,.5])box([.25,1.9,.035],'#735537',[side*5.97,1.85,z+dz]);
  box([.5,.13,2.36],'#977345',[side*5.85,.90,z]);
 }
 // Decorative wall panelling and a small console beneath the welcome certificate.
 const console=group([-5.49,0,3.5]);console.rotation.y=Math.PI/2;
 box([2,.11,.61],'#9f754c',[0,.93,0],console);box([1.87,.30,.50],'#735537',[0,.71,0],console);
 for(const x of [-.83,.83])for(const z of [-.18,.18]){cyl(.055,.09,.54,'#735537',[x,.43,z],console);}
 for(const x of [-.48,.48]){box([.82,.20,.03],'#9f754c',[x,.72,.264],console);add(new THREE.TorusGeometry(.036,.009,8,18),'#bb9860',[x,.72,.287],console);}
 models.place('vintage_oil_lamp',[-.55,1,0],.60,console);
 models.place('book_encyclopedia_set_01',[.43,1,0],.32,console);
 models.place('potted_plant_01',[-5.25,.18,1.12],1.15);
 models.place('potted_plant_01',[5.2,.97,4.5],.58);
 models.place('book_encyclopedia_set_01',[4.76,.94,1.78],.28,scene,Math.PI/2);
 models.place('vintage_oil_lamp',[4.1,.99,-4.8],.48);
 models.place('potted_plant_01',[5.3,3.7,-5.1],.85);
 // Wall-side bookshelves, not objects in the walking path.
 for(const [x,y,z,turn] of [[-5.60,.18,-.9,Math.PI/2],[5.6,3.68,-.9,-Math.PI/2]]){
  const shelf=group([x,y,z]);shelf.rotation.y=turn;
  for(const xx of [-.63,.63])box([.075,2.0,.32],'#735537',[xx,1,0],shelf);
  for(const yy of [.12,.68,1.24,1.8]){box([1.38,.07,.4],'#9f754c',[0,yy,0],shelf);models.place('book_encyclopedia_set_01',[0,yy+.04,0],.39,shelf);}
 }
 for(const [x,z,s] of [[-6.8,7.2,.9],[-5.8,9.3,.75],[-4.8,10.8,.8],[-.8,9.2,1],[1.1,7.5,.9],[6.8,5,1.25],[-7.1,-2,1.4],[7,0,1.2],[-6.8,4,1.1],[4.8,9,1],[-1.5,13,.85]])models.place('fern_02',[x,-.03,z],s,scene,x);
 // Three-dimensional arched trim on shared-wall openings.
 for(const floor of [0,3.5])for(const [x,z,turn] of [[1.2,3,Math.PI/2],[0,-3,Math.PI/2],[-3,0,0],[3,0,0]]){
  const g=group([floor&&x===1.2?0:x,floor+.15,z]);g.rotation.y=turn;
  const shape=new THREE.Shape();shape.moveTo(-1.055,2.09);shape.absarc(0,2.09,1.055,Math.PI,0,true);shape.lineTo(1.055,3.10);shape.lineTo(-1.055,3.10);shape.closePath();
  add(new THREE.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:false}),'#b59d76',[0,0,-.08],g);
 }
 return models.pending;
}
