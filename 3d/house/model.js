import {buildInteriorFinishes} from './interior-finishes.js';
import * as THREE from 'three';
import {buildCollection} from '../rooms/collection.js';
import {createSceneComponents} from '../../scene-components/index.js';
import {makeExteriorMaterials} from './materials.js';
import {plan,journey} from './layout.js';
import {createArrivalPose} from './camera-path.js';
import {woodlandInfill,mobileWindowUnderstory} from './woodland-layout.js';
import {buildMobileRoom} from './mobile-room.js';
import {buildRearrangedRooms} from './rearranged-rooms.js';
import {buildInteriorStairwell} from './interior-stairwell.js';
import {cutTerrainOpening} from '../../scene-components/terrain-opening.js';

import {buildExteriorStair} from './exterior-stair.js';
import {treeRadiusAt} from './tree-profile.js';
import {exteriorStairCurve} from './exterior-route.js';
import {streamLayout,streamCenter,streamBankX} from './stream-layout.js';
export function buildHouse(scene,manager){
 const collectionRoot=new THREE.Group();collectionRoot.name='collection-wing';collectionRoot.position.y=4;scene.add(collectionRoot);
 const collection=buildCollection(collectionRoot,manager,{rightDoor:plan.upperDoor,ceilingBounds:plan.upper.ceilingBounds});
 const mobile=buildMobileRoom(scene,manager,collection.materials);
 const root=new THREE.Group();root.name='arrival-and-entrance';scene.add(root);
 const m={...collection.materials,...makeExteriorMaterials(manager)},kit=createSceneComponents({root,materials:m,manager,seed:1301});
 const upper=buildRearrangedRooms(scene,manager,m),stairs=buildInteriorStairwell(scene,manager,m),ascent=buildExteriorStair(scene,manager,m),finishes=buildInteriorFinishes(scene,manager,m);
 const {group,mesh,box,rod,cylinder,tube}=kit.geometry,random=kit.random,F=plan.floorY,G=plan.groundY;
 const entry=group('original-ground-entrance',[0,0,0]);
 const walls=group('connected-house-envelope',[0,0,0],entry);
 // All architectural openings use the same measured plan as the camera route.
 kit.portalWall({position:[.3,F,6],width:7.7,height:3.85,openingWidth:1.96,springHeight:2.28,openingX:-.3,windows:[{x:-2.7,y:2.0,width:.88,height:1.4},{x:2.6,y:2.0,width:1.0,height:1.4}],material:m.exteriorPlaster,parent:walls});
 kit.arch({position:[0,F,6.12],radius:1.02,springHeight:2.28,parent:walls});
 for(const x of [-2.4,2.9]){kit.window({position:[x,F+2,6.15],width:x<0?.88:1,height:1.4,parent:walls});for(const side of [-1,1]){const shutter=box([.30,1.54,.065],m.exteriorWood,[x+side*.70,F+2,6.24],walls,.012);for(const y of [-.5,.5])box([.30,.075,.03],m.exteriorWood,[x+side*.70,F+2+y,6.292],walls);}}
 for(const x of [-3.43,1.4,4.02])box([.17,3.81,.16],m.exteriorWood,[x,F+1.905,6.16],walls,.03);
 box([7.7,.22,.18],m.exteriorWood,[.3,F+3.75,6.16],walls,.03);
 // A narrow eave covers the old lower wing; the upper room envelope is continuous.

 // The entrance sits in the living trunk; interior clearances stay unchanged.
 kit.portalWall({position:[0,F,8.58],width:3.9,height:3.15,openingWidth:1.62,springHeight:1.85,windows:[{x:-1.34,y:1.90,width:.43,height:.86}],material:m.bark,parent:walls});
 kit.window({position:[-1.34,F+1.9,8.71],width:.43,height:.86,parent:walls});
 kit.wall({position:[-1.85,F,7.29],width:2.38,height:3.15,depth:.20,rotationY:Math.PI/2,openings:[{x:0,y:2.18,width:1.15,height:1.10}],material:m.exteriorPlaster,parent:walls});
 kit.window({position:[-1.73,F+2.18,7.29],width:1.15,height:1.10,rotationY:Math.PI/2,parent:walls});
 box([.20,3.15,2.38],m.exteriorPlaster,[1.85,F+1.575,7.29],walls);
 box([3.5,.13,2.38],m.darkWood,[0,F+3.15,7.29],walls);
 box([1.96,.065,.20],m.oak,[0,.003,6.0],walls,.003);
 for(let i=0;i<7;i++){const stride=2.4/7,z=6.10+(i+.5)*stride;box([3.5,.065,stride-.004],m.oak,[0,.003,z],walls,.003);}
 for(const x of [-1.72,1.72])box([.14,3.12,.15],m.exteriorWood,[x,F+1.56,8.43],walls,.022);
 for(const z of [6.32,7.40,8.42])box([3.5,.16,.16],m.exteriorWood,[0,F+3.0,z],walls,.022);
 // Continuous backing closes the plinth joints; decorative stones sit against it.
 for(const side of [-1,1])box([.22,F-G,2.38],m.stone,[side*1.85,(F+G)/2,7.29],walls,.001);
 for(const side of [-1,1])box([.90,F-G,.22],m.stone,[side*1.50,(F+G)/2,8.58],walls,.001);
 for(const [x,w] of [[-2.77,1.56],[3.07,2.14]])box([w,F-G,.22],m.stone,[x,(F+G)/2,6.0],walls,.001);
 for(const x of [-3.55,4.14])box([.22,F-G-.04,6.9],m.stone,[x,(F+G-.04)/2,2.65],walls,.001);
 const cx=.3,cz=2.7;
 const radiusAt=treeRadiusAt;
 const shellOmit=(angle,y)=>{const Y=G+y,r=radiusAt(angle,y),x=cx+Math.sin(angle)*r,z=cz+Math.cos(angle)*r,U=plan.upper.floorY;
  if(x< -3.30&&z<6.35&&Y<F+7.90)return true;
  if(z>8.40&&Math.abs(x)<1.02&&Y>F&&Y<F+2.82)return true;
  if(z>8.30&&Math.abs(x+1.34)<.28&&Y>F+1.42&&Y<F+2.42)return true;
  if(z>5.80&&z<7.0&&((Y>F+1.2&&Y<F+2.9)||(Y>plan.upper.floorY+1.2&&Y<plan.upper.floorY+2.9))&&((Math.abs(x+2.4)<.52)||(Math.abs(x-2.9)<.6)))return true;
  if(x>4.05&&Math.abs(z-plan.upperDoor.z)<.90&&Y>U&&Y<U+2.90)return true;
  return false;};
 const hollow=kit.treeHome({position:[cx,G,cz],height:18,radiusAt,thickness:.13,openings:[{angle:.55,halfAngle:.14,bottom:10.15,top:11.10}],omit:shellOmit});
 for(const [angle,y,w,h] of [[.55,10.625,.70,.95]]){const p=hollow.surfaceAt(angle,y).add(new THREE.Vector3(cx,G,cz)),g=group('inset-tree-window',p.toArray());g.rotation.y=angle;kit.window({width:w,height:h,position:[0,0,.16],parent:g});}
 kit.tree({position:[cx,G+12,cz],height:11,radius:1.75,canopyCount:7500,hero:true});
 for(const [a,len] of [[.40,4.0],[.82,4.9],[1.35,4.1],[2.10,3.5],[-2.90,3.8]]){const start=hollow.surfaceAt(a,.85).add(new THREE.Vector3(cx,G,cz)),dx=Math.sin(a),dz=Math.cos(a);kit.branch({points:[start.toArray(),[start.x+dx*.7,G+.40,start.z+dz*.7],[start.x+dx*len,G+.02,start.z+dz*len]],radius:.78,tip:.09});}
 for(const [a,y,len] of [[-.8,11,7],[.8,12,5],[2.4,13,5]]){const p=hollow.surfaceAt(a,y).add(new THREE.Vector3(cx,G,cz));kit.branch({points:[p.toArray(),[p.x+Math.sin(a)*len*.5,p.y+.8,p.z+Math.cos(a)*len*.5],[p.x+Math.sin(a)*len,p.y+1.1,p.z+Math.cos(a)*len]],radius:.75,tip:.12});}
 for(const [a,y,l] of [[.18,5.4,2.6],[.5,6.4,3.1],[-.25,5.9,1.5],[.68,8.5,3.5]]){const p=hollow.surfaceAt(a,y).add(new THREE.Vector3(cx,G,cz));const lowest=p.z>6&&Math.abs(p.x)<1.96?F+3.18:p.z<=6&&p.x>-3.65&&p.x<4.28?F+3.9:G;const safeLength=Math.min(l,p.y-lowest);if(safeLength>.1)kit.ivy({position:p.toArray(),length:safeLength});}

 // Stone surround consists of individual voussoirs, with real mortar gaps.
 for(const x of [-.96,.96])for(let i=0;i<6;i++)box([.29,.29,.35],m.stone,[x,F+(i+.5)*1.85/6,8.73],walls,.04);
 for(let i=0;i<13;i++){const start=i*Math.PI/13+.009,end=(i+1)*Math.PI/13-.009,s=new THREE.Shape();s.absarc(0,0,1.115,start,end,false);s.absarc(0,0,.815,end,start,true);s.closePath();mesh(new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),m.stone,[0,F+1.85,8.57],walls);}
 const door=kit.hingedDoor({position:[0,F+.012,8.58],width:1.57,springHeight:1.835,material:m.exteriorWood,parent:entry});
 kit.lantern({position:[1.37,F+2.08,8.91],scale:1.12,parent:entry});
 // Low masonry plinth connects the floor level to the garden soil.
 for(const side of [-1,1])for(let i=0;i<4;i++)box([.25,.52,.55],m.stone,[side*1.87,G+.26,6.35+i*.62],walls,.05);
 for(const x of [-3.1,-2.52,2.40,3.0,3.60])box([.56,.51,.30],m.stone,[x,G+.255,6.02],walls,.05);
 for(const x of [-1.45,1.45])box([.76,.51,.30],m.stone,[x,G+.255,8.58],walls,.05);
 const certificate=ascent.certificate;door.root.name='original-main-door';
 const consoleTable=group('welcome-console',[1.52,F,7.22],entry);consoleTable.rotation.y=-Math.PI/2;
 box([1.40,.08,.43],m.crown,[0,.78,0],consoleTable,.015);box([1.20,.19,.33],m.oak,[0,.65,0],consoleTable,.012);
 for(const x of [-.57,.57])for(const z of [-.135,.135]){cylinder(.032,.05,.55,m.darkWood,[x,.285,z],consoleTable);}
 box([1.20,.055,.34],m.oak,[0,.18,0],consoleTable);mesh(new THREE.SphereGeometry(.025,14,10),m.brass,[0,.65,.18],consoleTable);
 kit.lamp({position:[-.48,.82,0],scale:.68,parent:consoleTable});kit.plant({position:[.43,.82,0],scale:.48,parent:consoleTable});
 let top=.82;for(let i=0;i<3;i++){const b=kit.book({position:[.02,0,.02],size:[.042,.28,.19],color:['#5b5031','#84613e','#453f2a'][i],lying:true,parent:consoleTable});top=kit.placeOnSurface(b,{surfaceY:top}).max.y;}
 kit.jug({position:[.35,.21,0],scale:.44,parent:consoleTable});
 const bench=group('entry-bench',[-1.50,F,7.23],entry);bench.rotation.y=Math.PI/2;
 box([1.45,.09,.48],m.crown,[0,.45,0],bench,.02);for(const x of [-.58,.58])for(const z of [-.15,.15])box([.055,.40,.055],m.darkWood,[x,.2,z],bench,.01);
 box([1.38,.16,.10],m.exteriorWood,[0,1.40,-.20],bench);for(const x of [-.43,0,.43]){mesh(new THREE.TorusGeometry(.032,.009,8,16,Math.PI*1.5),m.iron,[x,1.36,-.115],bench);}
 // Folded woven throw: a shaped cloth surface with a hanging hem.
 const cloth=new THREE.PlaneGeometry(.60,.76,18,18),cp=cloth.attributes.position;for(let i=0;i<cp.count;i++){const x=cp.getX(i),v=cp.getY(i),edge=Math.max(0,-v-.06);cp.setXYZ(i,x,.51-edge*.88+.006*Math.cos(x*50),v+.02);}cloth.computeVertexNormals();const throwMat=m.linen.clone();throwMat.side=THREE.DoubleSide;mesh(cloth,throwMat,[.27,0,.05],bench);
 kit.plant({position:[-.48,.50,-.02],scale:.48,parent:bench});kit.jug({position:[-.35,.05,0],scale:.56,parent:bench});
 const runner=box([1.65,.025,2.28],m.rug,[0,F+.025,7.32],entry,.004);runner.name='welcome-runner';
 kit.lantern({position:[0,F+2.65,6.62],scale:.83,parent:entry});
 const vestibuleLight=new THREE.PointLight('#ffe4b6',12,5,2);vestibuleLight.position.set(.2,2.80,7.35);entry.add(vestibuleLight);
 // Ivy drapes from masonry and eaves without crossing the door or certificate.
 for(const [x,y,z,l] of [[-1.74,3.05,8.84,1.25],[1.76,3.05,8.80,.91],[-3.38,3.7,6.3,1.5],[3.70,3.8,6.3,1.4]]){const vine=kit.ivy({position:[x,y,z],length:l,parent:entry});vine.scale.set(.95,1,.7);}
 // Upper front is now an enclosed wall with windows, not a second front entrance.
 const upperFront=kit.wall({position:[.3,plan.upper.floorY,6.0],width:7.7,height:3.76,depth:.22,openings:[{x:-2.7,y:2.0,width:.88,height:1.4},{x:2.6,y:2.0,width:1.0,height:1.4}],material:m.exteriorPlaster});
 for(const x of [-2.4,2.9])kit.window({position:[x,plan.upper.floorY+2,6.15],width:x<0?.88:1,height:1.4});
 kit.roof({position:[0,F+3.43,7.33],halfWidth:2.04,rise:.45,length:2.90});
 for(let i=0;i<4;i++){const top=F-i*.13,z=8.69+i*.35;kit.flagstone({position:[0,top-.12,z],width:plan.stepWidth,depth:.36,height:.12});const h=top-.12-G;if(h>0)box([plan.stepWidth-.025,h,.35],m.stone,[0,G+h/2,z],walls,0);}
 kit.stoneWalk({from:[0,15],to:[0,9.92],width:plan.stepWidth,startTop:G+.09,endTop:G+.13,groundY:G});
 const chimney=kit.chimney({points:[[-1.7,plan.basement.floorY+.90,-.68],[-1.7,plan.basement.floorY+1.34,-1.20],[-1.7,-.7,-1.20],[-4.40,-.7,-1.20],[-4.40,-.7,5.85],[-4.40,9.20,5.85]],width:.62,smokeCount:7});
 const forest=group('surrounding-woodland');
 const pathCorridor=(x,z,r=0)=>x>plan.bridge.leftPathStart-r&&x<plan.bridge.rightPathEnd+r&&Math.abs(z-plan.bridge.z)<plan.bridge.width/2+.20+r;
 const dryTerrain=(x,z)=>{const trail=x>plan.bridge.leftPathStart-.4&&x<plan.bridge.rightPathEnd+.4?1-THREE.MathUtils.smoothstep(Math.abs(z-plan.bridge.z),plan.bridge.width/2,plan.bridge.width/2+.65):0;return (1-trail)*Math.min(1,Math.max(0,(Math.abs(x)-6)/8)+Math.max(0,(-z-3)/9))*(1.7+Math.sin(x*.34)*.55+Math.cos(z*.25)*.40);};
 const terrainHeight=(x,z)=>{const d=Math.abs(x-streamCenter(z)),channel=1-THREE.MathUtils.smoothstep(d,streamLayout.bankInner,streamLayout.bankOuter);return dryTerrain(x,z)*(1-channel)-.60*channel;};
 const stream=kit.stream({...streamLayout,centerAt:streamCenter,waterY:G-.23,parent:forest});
 const overlapsMobile=(x,z,r=0)=>(x>-3.65-r&&x<1.45+r&&z>-5.0-r&&z<-.50+r)||(x>plan.basement.stair.left-r&&x<plan.basement.stair.right+r&&z>plan.basement.stair.enclosureBack-r&&z<plan.basement.stair.front+r);
 const stairPoints=Array.from({length:53},(_,i)=>exteriorStairCurve.getPoint(i/52));
 const nearStair=(x,z,r=0)=>stairPoints.some(p=>Math.hypot(x-p.x,z-p.z)<r+1.0);
 const clearApproach=(x,z,r=0)=>Math.abs(x-streamCenter(z))<1.45+r||pathCorridor(x,z,r)||nearStair(x,z,r);
 const bridgeZ=plan.bridge.z,bridgeX=streamCenter(bridgeZ),bridgeHalf=plan.bridge.length/2;
 kit.footbridge({position:[bridgeX,G,bridgeZ],length:plan.bridge.length,width:plan.bridge.width,rise:.20,parent:forest});
 const bridgeTop=G+.20,pathTop=G+.09;
 kit.stoneWalk({from:[plan.bridge.leftPathStart,bridgeZ],to:[bridgeX-bridgeHalf,bridgeZ],width:plan.bridge.width,startTop:pathTop,endTop:bridgeTop,groundY:G,parent:forest}).root.name='bridge-west-approach';
 kit.stoneWalk({from:[bridgeX+bridgeHalf,bridgeZ],to:[plan.bridge.rightPathEnd,bridgeZ],width:plan.bridge.width,startTop:bridgeTop,endTop:pathTop,groundY:G,parent:forest}).root.name='bridge-east-approach';
 for(let i=0;i<46;i++){const z=-3+i*.58,x=streamCenter(z);for(const side of [-1,1]){const rock=mesh(new THREE.IcosahedronGeometry(.24+random()*.20,2),i%3?m.stone:m.moss,[x+side*(1.08+random()*.22),G-.04,z],forest);rock.scale.set(1.2,.62,1);rock.rotation.set(random(),random()*4,random());}}

 const terrain=new THREE.PlaneGeometry(70,100,160,230);terrain.rotateX(-Math.PI/2);const tp=terrain.attributes.position;for(let i=0;i<tp.count;i++)tp.setY(i,terrainHeight(tp.getX(i),tp.getZ(i)+5));terrain.computeVertexNormals();const terrainCut=cutTerrainOpening(terrain,{left:-3.65,right:4.8,back:-4.95-5,front:6.3-5});terrain.dispose();mesh(terrainCut,m.earth,[0,G,5],forest).name='carved-stream-terrain';

 for(const [x,z,h,r] of [[-7,1,13,.46],[-9,8,14,.5],[-12,16,13,.6],[9,14,15,.6],[12,4,14,.5],[-7,-7,16,.7],[2,-9,17,.7],[9,-9,16,.6],[-15,-4,14,.4],[17,-3,16,.55],[-18,10,17,.6],[16,18,16,.5]])kit.tree({position:[x,G,z],height:h,radius:r,canopyCount:1900,parent:forest});
 for(let i=0;i<17;i++){const z=-13-(i%3)*3.4,x=streamBankX(-25+i*3.1,z);kit.tree({position:[x,G+terrainHeight(x,z),z],height:7.5+random()*3,radius:.22+random()*.17,canopyCount:1100,parent:forest});}
 for(const side of [-1,1])for(let i=0;i<6;i++){const x=side*(15+random()*5),z=2+i*3.3;kit.tree({position:[x,G+terrainHeight(x,z),z],height:8+random()*3,radius:.28,canopyCount:1000,parent:forest});}
 kit.groundCover({groundY:G,heightAt:terrainHeight,bounds:[-18,18,-10,25],count:16000,exclude:(x,z)=>overlapsMobile(x,z,.15)||clearApproach(x,z,.12)||(x>-3.65&&x<4.4&&z>-4&&z<6.3)||(Math.abs(x)<2.05&&z>=6&&z<9.2)||(Math.abs(x)<1.20&&z>=9.2),parent:forest});
 for(let i=0;i<33;i++){const x=-21+i*1.3,z=-8-Math.sin(i*1.7)*2,h=2.8+random()*1.6;if(clearApproach(x,z,2.3)||overlapsMobile(x,z,3.1))continue;kit.shrub({position:[x,G+terrainHeight(x,z),z],radius:2.3,height:h,count:1600,parent:forest});}
 for(const side of [-1,1])for(let i=0;i<14;i++){const x=side*(8+random()*4),z=-3+i*1.8;if(clearApproach(x,z,2.2)||overlapsMobile(x,z,2.9))continue;kit.shrub({position:[x,G+terrainHeight(x,z),z],radius:1.5+random()*.7,height:1.5+random()*1.5,count:1100,parent:forest});}
 for(const [x,z] of [[4.8,6.8],[6.3,9.8],[-5.5,7],[-6,13.5],[4.4,13.7],[2.5,16]])if(!clearApproach(x,z,.95)&&!overlapsMobile(x,z,1.6))kit.shrub({position:[x,G,z],radius:.95,height:1.1,count:800,parent:forest});
 kit.kitchenGarden({position:[-3.4,G,9.4],parent:forest});
 const fernUrl=new URL('../models/fern/model.gltf',document.baseURI).href;
 for(const [x,z,s] of [[-1.55,10.1,.63],[1.52,9.6,.68],[-2,12.2,.82],[1.5,12,.60],[-3,14,.68],[.8,15,.82],[4.6,8.0,.87],[6.3,8.6,1.08],[3.4,10.1,.91],[-5.4,6.3,.90],[-6.0,12,.86],[5.8,12.8,.93],[-1.8,17.0,.8]])if(!clearApproach(x,z,.50))kit.modelAsset({url:fernUrl,height:s,position:[x,G,z],rotation:[0,random()*6,0],name:'woodland-fern',parent:forest});
 for(let i=0;i<40;i++){const x=(random()>.5?1:-1)*(2.0+random()*8),z=6.5+random()*16;if((x<0&&x>-4.7&&z<12.8)||clearApproach(x,z,.55)||(Math.abs(x)<1.4&&z>9.2))continue;const rock=mesh(new THREE.IcosahedronGeometry(.3+random()*.32,2),m.stone,[x,G+.10,z],forest);rock.scale.set(1.3,.56,.85);rock.rotation.set(random(),random()*6,random());}
 for(const [x,z] of [[-1.35,8.88],[1.4,8.91]]){kit.flagstone({position:[x,G,z],width:.62,depth:.62,height:.30});kit.plant({position:[x,G+.30,z],scale:.68});}
 // A low rustic fence frames the garden without screening the entrance.
 for(let i=0;i<6;i++){const x=-4.7+i*.45;rod([x,G,12.85],[x+.04,G+.75+(i%2)*.08,12.86],.038,m.exteriorWood,forest);if(i<5)for(const y of [.27,.60])rod([x,G+y,12.86],[x+.45,G+y+.03,12.86],.026,m.exteriorWood,forest);}
 const infill=group('woodland-infill',[0,0,0],forest);
 for(const {zone,position:[originalX,z],height,radius} of woodlandInfill){
  let x=streamBankX(originalX,z,radius);if(nearStair(x,z,radius+.35))x+=2.0;
  const tree=kit.tree({position:[x,G+terrainHeight(x,z),z],height,radius,canopyCount:height<10?1500:1900,parent:infill});
  tree.name=`${zone}-woodland-tree`;tree.userData.plantingZone=zone;
 }
 for(const {position:[x,z],radius,height} of mobileWindowUnderstory){
  if(overlapsMobile(x,z,radius*1.15+.35)||clearApproach(x,z,radius))continue;
  const shrub=kit.shrub({position:[x,G+terrainHeight(x,z),z],radius,height,count:1050,parent:infill});shrub.name='mobile-window-undergrowth';
 }
 infill.userData.planting=Object.fromEntries(['behind','left','right','mobile-window'].map(zone=>[zone,woodlandInfill.filter(t=>t.zone===zone).length]));
 // Continue both banks beyond the original short reach. Add these last so the
 // established garden and woodland keep their seeded appearance.
 const upstream=group('extended-stream-banks',[0,0,0],forest);
 for(let i=0;i<39;i++){const z=-3.75-i*.82,x=streamCenter(z);for(const side of [-1,1]){const bx=x+side*(1.08+random()*.22),rock=mesh(new THREE.IcosahedronGeometry(.22+random()*.15,2),i%3?m.moss:m.stone,[bx,G+terrainHeight(bx,z)+.10,z],upstream);rock.scale.set(1.1,.65,.88);rock.rotation.set(random(),random()*4,random());}}
 for(const z of [-9,-15,-21,-27])for(const side of [-1,1]){const x=streamCenter(z)+side*2.55;kit.shrub({position:[x,G+terrainHeight(x,z),z],radius:.85,height:.85,count:520,parent:upstream});}
 // The right foreground tree must clear the complete opening approach, not just its first pose.
 for(const [x,z,h] of [[6.5,18,10],[-1.5,24.2,9],[-4.5,25,12]])kit.tree({position:[x,G+terrainHeight(x,z),z],height:h,radius:.28,canopyCount:1700,parent:forest});
 kit.forestBackdrop({position:[0,G,5],parent:forest});
 // Keep the exterior eye corridor clear while retaining foliage beyond it.
 scene.updateMatrixWorld(true);const eyeSamples=stairPoints.map(p=>p.clone().add(new THREE.Vector3(0,1.60,0))),instance=new THREE.Matrix4(),worldPoint=new THREE.Vector3();let pruned=0;
 scene.traverse(o=>{if(!o.isInstancedMesh)return;let outdoor=false;for(let a=o;a;a=a.parent)if(a.name==='surrounding-woodland'||a.userData.component==='tree')outdoor=true;let changed=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,instance);worldPoint.setFromMatrixPosition(instance).applyMatrix4(o.matrixWorld);if((outdoor&&worldPoint.y>G&&worldPoint.y<8.1&&worldPoint.x> -5.15&&worldPoint.x<4.5&&worldPoint.z> -5.1&&worldPoint.z<6.5)||eyeSamples.some(p=>p.distanceToSquared(worldPoint)<4)||(worldPoint.x>chimney.outlet.x-1.2&&worldPoint.x<chimney.outlet.x+2&&worldPoint.y>chimney.outlet.y-.25&&worldPoint.y<chimney.outlet.y+3.5&&Math.abs(worldPoint.z-chimney.outlet.z)<1.5)){instance.makeScale(0,0,0);o.setMatrixAt(i,instance);changed=true;pruned++;}}if(changed)o.instanceMatrix.needsUpdate=true;});ascent.root.userData.prunedLeaves=pruned;
 const motion=createArrivalPose(journey),doorwayEyes=Array.from({length:113},(_,i)=>motion(.1+i*.005).position),vines=[];scene.traverse(o=>{if(o.userData.component==='ivy'&&doorwayEyes.some(p=>new THREE.Box3().setFromObject(o).expandByScalar(.25).containsPoint(p)))vines.push(o);});const bayBounds=new THREE.Box3(new THREE.Vector3(-4.95,.04,-1.9),new THREE.Vector3(-2.65,7.85,5.45));for(const o of kit.components)if(o.userData.component==='ivy'&&bayBounds.intersectsBox(new THREE.Box3().setFromObject(o)))vines.push(o);vines.forEach(o=>o.removeFromParent());ascent.root.userData.prunedVines=vines.length;
 // Floors that cannot be seen from the current part of the route are not drawn.
 // Structural shells, stairs and wall finishes stay, so no opening reveals a gap.
 const named=name=>scene.getObjectByName(name),regions=[
  {from:-Infinity,to:2.24,objects:[collectionRoot]},
  {from:-Infinity,to:2.64,objects:[named('mobile-workshop'),named('ground-workshop')]},
  {from:2.18,to:Infinity,objects:[named('gaming-room'),named('hearth-room'),named('basement-collections'),named('basement-lounge-envelope')]},
  {from:-Infinity,to:2.64,objects:[forest]},
 ];
 const indoors=[collectionRoot,named('mobile-workshop'),named('ground-and-basement-rooms'),named('separate-interior-stairs'),named('house-wall-finishes'),...forest.children.filter(o=>o.userData.component==='ground-cover')];
 // Toggle drawable meshes only. Hiding a group would also remove its lamps, and a
 // changed light count recompiles every shader (measured as a six-second freeze).
 const drawables=roots=>{const list=[];for(const r of roots)r.traverse(o=>{if((o.isMesh||o.isPoints||o.isSprite)&&o.visible)list.push(o);});return list;};
 let prepared=false;
 function cull(progress,showAll=false){
  if(!prepared){prepared=true;for(const r of regions){r.meshes=drawables(r.objects);r.shown=true;}stream.excludeFromReflection(drawables(indoors));}
  for(const r of regions){const shown=showAll||(progress>=r.from&&progress<=r.to);if(shown!==r.shown){r.shown=shown;for(const o of r.meshes)o.visible=shown;}}
  stream.setReflecting(showAll||progress<.52);
 }
 return {room:root,materials:m,objects:new Map([...collection.objects,...mobile.objects,...upper.objects,['about',certificate]]),components:[...collection.components,...mobile.components,...upper.components,...stairs.components,...ascent.components,...finishes.components,...kit.components],door:door.root,upperDoor:ascent.door,chimney:chimney.root,plan,route:journey,pose:createArrivalPose(journey),treeHome:hollow.root,stream:stream.root,
  get ready(){return Promise.all([collection.ready,mobile.ready,upper.ready,stairs.ready,ascent.ready,finishes.ready,kit.ready]);},
  optimize(){collection.optimize();mobile.optimize();upper.optimize();stairs.optimize();ascent.optimize();finishes.optimize();kit.optimize();},
  cull,
  update(progress,time=0){stream.setTime(time);upper.update(time);chimney.update(time);return ascent.update(progress);},
  dispose(){collection.dispose();mobile.dispose();upper.dispose();stairs.dispose();ascent.dispose();finishes.dispose();kit.dispose();},
 };
}
