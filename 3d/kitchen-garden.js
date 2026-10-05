import * as THREE from 'three';

export const ENTRANCE_STEP_WIDTH=2.1;

export function buildFrontPath({add}){
 const colors=['#aaa58a','#969b81','#b0a68a'];
 // The first flagstone reaches z=9.04; the bottom step ends at z=9.05.
 // Bevel-inclusive width is exactly the same 2.1 units as the entrance steps.
 for(let i=0;i<18;i++){
  const width=ENTRANCE_STEP_WIDTH,depth=.64,bevel=.025;
  const x=(width-2*bevel)/2,z=(depth-2*bevel)/2,corner=.11;
  const shape=new THREE.Shape();
  shape.moveTo(-x+corner,-z);shape.lineTo(x-corner,-z);shape.lineTo(x,-z+corner);
  shape.lineTo(x,z-corner);shape.lineTo(x-corner,z);shape.lineTo(-x+corner,z);
  shape.lineTo(-x,z-corner);shape.lineTo(-x,-z+corner);shape.closePath();
  const stone=add(new THREE.ExtrudeGeometry(shape,{depth:.08,bevelEnabled:true,bevelSize:bevel,bevelThickness:.008,bevelSegments:1}),colors[i%3],[-3+(i<3?0:Math.sin((i-2)*.13)*1.15),-.07,9.36+i*.73]);
  stone.rotation.x=-Math.PI/2;stone.name=`front-path-stone-${i}`;
 }
}

export function buildKitchenGarden({box,cyl,ball,group,add,pipe,board}){
 const garden=group([0,0,0]);garden.name='front-kitchen-garden';
 const leafGeometry=new THREE.SphereGeometry(1,8,6);
 function leaf(parent,pos,size,angle,color='#66884a'){
  const l=add(leafGeometry,color,pos,parent);l.scale.set(size*.52,size,size*.14);l.rotation.set(.35,angle,angle*.35);return l;
 }
 function bed(pos,width,depth){
  const g=group(pos,garden);
  box([width,.19,depth],'#4b3f2e',[0,.12,0],g);
  box([width-.12,.09,depth-.12],'#59462e',[0,.245,0],g);
  for(const side of [-1,1]){
   box([width+.1,.34,.075],'#98774a',[0,.15,side*depth/2],g);
   box([.075,.34,depth],'#84653e',[side*width/2,.15,0],g);
   for(const end of [-1,1])box([.09,.43,.09],'#715836',[side*width/2,.18,end*depth/2],g);
  }
  return g;
 }
 function tag(parent,text,x,z){
  box([.024,.29,.024],'#aa8b58',[x,.4,z],parent);
  box([.39,.15,.026],'#ad946a',[x,.58,z],parent);
  board(text,.35,.115,[x,.58,z+.015],parent,{bg:'#ad946a',fg:'#384832',font:105,border:false});
 }
 const tomatoes=bed([.5,0,8.85],2.3,1.65);tomatoes.name='tomato-bed';
 for(const [x,z,s] of [[-.68,-.2,1],[.65,-.25,.91],[0,.36,.8]]){
  const plant=group([x,.29,z],tomatoes);plant.scale.setScalar(s);
  cyl(.016,.022,1.22,'#719052',[0,.61,0],plant);
  cyl(.013,.02,1.46,'#aa8959',[.085,.71,-.065],plant);
  for(let j=0;j<6;j++){
   const side=j%2?1:-1,y=.3+j*.14,dx=side*(.23+(j%3)*.045),dz=Math.sin(j*2)*.17;
   pipe([[0,y,0],[dx*.6,y+.06,dz*.5],[dx,y+.12,dz]],'#6c8843',.012,plant);
   leaf(plant,[dx,y+.15,dz],.18,side*.7,j%3?'#6c914e':'#537c41');
   leaf(plant,[dx*.55,y+.10,dz-.10],.13,-side*.65);
   if(j<4){
    const tx=dx*.75,ty=y-.025,tz=dz+.095;
    ball(.078,j===3?'#c9963f':'#c65839',[tx,ty,tz],plant);
    for(let k=0;k<4;k++){const a=k*Math.PI/2;const sepal=leaf(plant,[tx+Math.sin(a)*.021,ty+.072,tz+Math.cos(a)*.021],.034,a,'#4b7337');sepal.rotation.x=1.3;}
   }
  }
 }
 tag(tomatoes,'Tomatoes',.70,.73);

 const cucumbers=bed([3.6,0,9.15],2.25,1.65);cucumbers.name='cucumber-bed';
 const latticeZ=-.46;
 for(const x of [-.88,.88])cyl(.023,.031,1.94,'#a38554',[x,.95,latticeZ],cucumbers);
 for(let row=0;row<5;row++)box([1.81,.025,.025],'#ac9365',[0,.47+row*.32,latticeZ],cucumbers);
 for(const x of [-.55,0,.55])box([.017,1.46,.017],'#9d855b',[x,1.12,latticeZ],cucumbers);
 for(let i=0;i<3;i++){
  const x=-.6+i*.6,points=[];
  for(let j=0;j<8;j++)points.push([x+Math.sin(j*1.4+i)*.09,.30+j*.20,latticeZ+.04+Math.cos(j*.8)*.025]);
  pipe(points,'#6b9248',.017,cucumbers);
  for(let j=0;j<6;j++){
   const y=.45+j*.23,side=j%2?1:-1,lx=x+side*.15;
   leaf(cucumbers,[lx,y,latticeZ+.11],.19,side*.8,j%2?'#70964e':'#58823e');
   if(j%2===0){
    const fruit=add(new THREE.SphereGeometry(1,10,8),'#42723a',[x+.07,y-.095,latticeZ+.16],cucumbers);fruit.scale.set(.042,.15,.044);fruit.rotation.z=.16;
    for(let k=0;k<3;k++)ball(.008,'#729450',[x+.065+(k%2)*.017,y-.16+k*.045,latticeZ+.205],cucumbers);
   }
  }
 }
 tag(cucumbers,'Cucumbers',.55,.73);

 const herbs=bed([1.08,0,11.05],2.0,1.10);herbs.name='herb-bed';
 for(let i=0;i<6;i++){
  const x=-.7+(i%3)*.70,z=i<3?-.22:.22;
  for(let j=0;j<5;j++){const a=j*2.4;leaf(herbs,[x+Math.sin(a)*.1,.42+(j%2)*.11,z+Math.cos(a)*.1],.15,a,i%2?'#7f9857':'#64894b');}
 }
 tag(herbs,'Herbs',.65,.45);
 return garden;
}
