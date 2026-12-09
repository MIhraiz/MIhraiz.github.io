import {makeMaterials} from '../materials/interior.js';
import {products} from '../content/products.js';
import {createSceneComponents} from '../../scene-components/index.js';
import {plan} from '../house/layout.js';
const FLOOR_Y=plan.floorY;
// "Out in the world" cabinet: libraries on the base board, laptops/terminals on a
// middle board, phones/tablets on the upper board below the title plaque.
const CABINET_LEVELS=[{name:'lower',y:1.24,depth:.82},{name:'middle',y:1.72,depth:.62},{name:'upper',y:2.31,depth:.62},{name:'top',y:3.30,depth:.68}];
const CABINET_ROWS=[
 {types:['phone','tablet'],shelf:'upper',capacity:6,plaqueWidth:.46},
 {types:['laptop','terminal'],shelf:'middle',capacity:4,plaqueWidth:.62},
 {types:['library'],shelf:'lower',capacity:5,plaqueWidth:.46},
];
// Clear width between the cabinet uprights, and device scale per type.
const CABINET_INNER_WIDTH=3.18,DEVICE_SCALE={phone:.75,tablet:.75,laptop:.75,terminal:.75,library:1};

export function buildCollection(scene,manager,{rightDoor=plan.upperDoor,ceilingBounds=plan.upper.ceilingBounds}={}){
 const m=makeMaterials(manager),objects=new Map();
 const kit=createSceneComponents({root:scene,materials:m,manager,seed:422});
 const {group,box}=kit.geometry;
 const chairAsset=new URL('../models/armchair/model.gltf',document.baseURI).href;
 const phone=(product,position,width,height,parent,draft=false)=>kit.phone({product,position,width,height,parent,draft});
 const laptop=(product,position,parent,draft=false)=>kit.laptop({product,position,parent,draft});
 const book=(position,size,color,parent=scene,lying=false)=>kit.book({position,size,color,parent,lying});
 const jug=(position,scale=1,parent=scene)=>kit.jug({position,scale,parent});
 const ivy=(position,length,parent=scene)=>kit.ivy({position,length,parent});
 const plant=(position,scale=1,parent=scene)=>kit.plant({position,scale,parent});
 const lamp=(position,parent=scene,scale=1)=>kit.lamp({position,parent,scale});
 function clickable(object,id){object.traverse(o=>{if(o.isMesh)o.userData.detail=id;});objects.set(id,object);return object;}

 const room=group('collection-room');
 // The back display wall stops at the open upper stair.
 box([5.32,3.85,.22],m.plaster,[1.44,1.925,-.66],room,0);
 for(const x of [-1.02,4.03])box([.17,3.85,.23],m.beam,[x,1.925,-.47],room,.015);
 box([ceilingBounds?ceilingBounds.right-ceilingBounds.left-.22:7.7,.19,.27],m.beam,[ceilingBounds?(ceilingBounds.left+ceilingBounds.right)/2:.30,3.76,-.39],room,.02);
 if(rightDoor){const wall=kit.portalWall({position:[4.14,0,2.55],width:6.8,height:3.85,depth:.2,openingX:2.55-rightDoor.z,openingWidth:rightDoor.width,springHeight:rightDoor.springHeight,parent:room});wall.rotation.y=Math.PI/2;}else box([.2,3.85,6.8],m.plaster,[4.14,1.925,2.55],room);
 const cap=ceilingBounds||{left:-3.55,right:4.15,back:-.9,front:6};
 box([cap.right-cap.left,.14,cap.front-cap.back],m.darkWood,[(cap.left+cap.right)/2,3.86,(cap.back+cap.front)/2],room,ceilingBounds?0:.008).name='continuous-collection-ceiling';
 for(const z of [.9,3.0,5.25])box([ceilingBounds?cap.right-cap.left-.22:7.6,.18,.19],m.beam,[ceilingBounds?(cap.left+cap.right)/2:.3,3.74,z],room,.014);
 for(let i=0;i<24;i++){const z=-3.8+i*.419;for(let j=0;j<5;j++){const x=-3.35+j*1.62+(i%2)*.12;let width=1.614,depth=.415,px=x,pz=z;{const back=z+depth/2<-.55,left=Math.max(x-width/2,-2.65),right=Math.min(x+width/2,back?-1.06:4.04),near=Math.max(z-depth/2,-.55),far=Math.min(z+depth/2,5.90);width=right-left;depth=far-near;if(width<=.006||depth<=.006)continue;px=(left+right)/2;pz=(near+far)/2;}box([width,.065,depth],m.oak,[px,.003,pz],room,.003);}}
 const display=kit.cabinet({position:[1.96,FLOOR_Y,-.15],levels:CABINET_LEVELS,parent:room}),cabinet=display.root;
 // Shipped products fill the cabinet from products.js: each type maps to one row,
 // slots sit at a fixed pitch derived from the row's capacity, and a row that is
 // not full is centred. Rows report their occupied extent so decoration can avoid it.
 const builders={
  phone:p=>phone(p,[0,0,-.06],...(p.size||[.20,.38]),cabinet),
  tablet:p=>phone(p,[0,0,-.06],...(p.size||[.38,.56]),cabinet),
  laptop:p=>laptop(p,[0,0,-.014],cabinet),
  terminal:p=>laptop(p,[0,0,-.014],cabinet),
  library:p=>kit.swatchFan({position:[0,0,-.02],colors:p.colors,parent:cabinet}),
 };
 const occupied={};
 for(const row of CABINET_ROWS){
  const items=products.filter(p=>row.types.includes(p.type)),mount=display.shelves[row.shelf],pitch=CABINET_INNER_WIDTH/row.capacity;
  if(items.length>row.capacity)throw new Error(`Cabinet row "${row.shelf}" holds ${row.capacity} products, got ${items.length}.`);
  let right=-Infinity;
  items.forEach((p,i)=>{
   const x=(i-(items.length-1)/2)*pitch,device=builders[p.type](p);device.position.x=x;device.scale.setScalar(DEVICE_SCALE[p.type]);
   const bounds=kit.placeOnSurface(device,{surfaceY:mount.topY});clickable(device,'product:'+p.id);
   kit.nameplate({text:p.name,width:row.plaqueWidth,height:.105,position:[x,mount.centerY,mount.frontZ],parent:cabinet,detailId:'product:'+p.id});
   right=Math.max(right,bounds.max.x,x+row.plaqueWidth/2);
  });
  occupied[row.shelf]=right;
 }
 for(const p of products)if(!CABINET_ROWS.some(row=>row.types.includes(p.type)))throw new Error(`No cabinet row for product type "${p.type}" (${p.id}).`);
 // The warm lamp keeps the right end of the phone row while that end is free.
 const LAMP={x:1.27,scale:.75,radius:.26};
 if(occupied.upper+.05<=LAMP.x-LAMP.radius*LAMP.scale)kit.placeOnSurface(lamp([LAMP.x,0,-.07],cabinet,LAMP.scale),{surfaceY:display.shelves.upper.topY});
 kit.placeOnSurface(plant([1.19,0,-.16],.20,cabinet),{surfaceY:display.crown.topY});const hangingIvy=ivy([1.67,3.45,.03],1.15,cabinet);hangingIvy.scale.x=.74;kit.placeOnSurface(jug([.55,0,-.17],.28,cabinet),{surfaceY:display.crown.topY});
 let bookTop=display.crown.topY;for(let j=0;j<3;j++){const item=book([.02,0,-.16],[.055,.44,.24],['#5a3b25','#695134','#4b3528'][j],cabinet,true);bookTop=kit.placeOnSurface(item,{surfaceY:bookTop}).max.y;}

 const rack=kit.wallShelf({position:[-.52,1.73,-.34],parent:room}),prototypes=rack.root;
 // Brass outlines mark unreleased work: three KMP apps and two web drafts. The top shelf keeps a plant and a book.
 for(const [x,text] of [[-.31,'Omailo'],[0,'Onfinity'],[.31,'Flaremap']]){const mount=rack.shelves[1],device=phone(null,[x,0,.025],.15,.30,prototypes,true);kit.placeOnSurface(device,{surfaceY:mount.topY});kit.nameplate({text,width:.28,height:.08,position:[x,mount.centerY,mount.frontZ],parent:prototypes,detailId:'prototypes'});}
 for(const [x,text] of [[-.205,'E-Commerce'],[.205,'Pathfinder']]){const mount=rack.shelves[0],device=laptop(null,[x,0,.01],prototypes,true);device.scale.setScalar(.48);kit.placeOnSurface(device,{surfaceY:mount.topY});kit.nameplate({text,width:.40,height:.08,position:[x,mount.centerY,mount.frontZ],parent:prototypes,detailId:'prototypes'});}
 const top=rack.shelves[2];clickable(prototypes,'prototypes');
 plant([-.14,top.topY+.002,0],.28,prototypes);const protoIvy=ivy([-.48,1.57,.09],.66,prototypes);protoIvy.scale.x=.65;kit.placeOnSurface(book([.24,0,-.03],[.055,.31,.18],'#56422b',prototypes),{surfaceY:top.topY});
 {
  kit.nameplate({text:'Out in the world',width:1.35,height:.16,position:[0,3.07,-.331],parent:cabinet,detailId:'yard'});
  kit.nameplate({text:'Taking shape',width:.92,height:.13,position:[-.52,3.52,-.324],parent:room,detailId:'prototypes'});
  kit.cupboard({position:[-.52,FLOOR_Y,.01],width:.95,height:1.12,depth:.38,parent:room});
  for(const [name,x,yaw] of [['window-reading-chair',-1.45,-.40],['right-reading-chair',1.03,.40]])kit.chair({assetUrl:chairAsset,height:1.12,position:[x,FLOOR_Y,5.12],yaw:Math.PI+yaw,name,parent:room});
  const table=kit.roundTable({position:[-.20,FLOOR_Y,4.87],radius:.46,height:.58,parent:room});const bowl=kit.fruitBowl({position:[0,0,0],scale:.9,parent:table.root});kit.placeOnSurface(bowl,{surfaceY:table.surface.topY});
  const basket=kit.basket({position:[1.72,FLOOR_Y,5.14],parent:room});const blanket=box([.29,.18,.28],m.linen,[0,.22,0],basket,.035);
  const side=kit.cupboard({position:[2.72,FLOOR_Y,5.64],rotationY:Math.PI,width:1.15,height:.91,depth:.45,parent:room});kit.placeOnSurface(kit.lamp({position:[-.25,0,0],scale:.57,parent:side.root}),{surfaceY:side.surface.topY});kit.placeOnSurface(kit.book({position:[.23,0,0],lying:true,size:[.05,.28,.18],parent:side.root}),{surfaceY:side.surface.topY});
  box([3.65,.025,1.72],m.rug,[-.20,FLOOR_Y+.0125,4.9],room,.004);
 }
 return {room,objects,materials:m,components:kit.components,get ready(){return kit.ready;},optimize:()=>kit.optimize(),dispose:()=>kit.dispose()};
}
