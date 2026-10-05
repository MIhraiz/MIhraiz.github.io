import { startRuntime } from './runtime.js';
import * as THREE from 'three';
import { buildProductDisplays, products } from './products.js';
import { buildPrototypeShelf, buildMobileStudio, buildFullStackStudio, buildGamingStudio } from '../3d/display-details.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMaterials,metricUV } from './materials.js';
import { createFurnishings } from './furnishings.js';
import { decorateHouse } from './details.js';

import { buildHouse } from './house.js';
import { chapters, route } from './journey.js';
export { chapters, route };

export function createWorld(container, onChapter, onDetail) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#6b7960');
  scene.fog = new THREE.FogExp2('#6b7960', .025);
  const manager=new THREE.LoadingManager();
  const materialsSet=createMaterials(manager),models=createFurnishings(scene,manager);
  const assetFailures=[];manager.onError=url=>assetFailures.push(url);
  const renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.append(renderer.domElement);
  const camera = new THREE.PerspectiveCamera( sixtyFov(), 1, .045, 140);
  function sixtyFov(){return innerWidth<700?78:60;}
  const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.22;
  if(new URLSearchParams(location.search).has('audit'))globalThis.__portfolioDisableShadows=()=>{renderer.shadowMap.enabled=false;scene.traverse(o=>{if(o.isMesh)o.material.needsUpdate=true;});};
  const hemi = new THREE.HemisphereLight('#d8e5d1','#55402a',.55);scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffdeb0',3.2);sun.position.set(-16,26,16);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:16,bottom:-16,near:.5,far:75});sun.shadow.normalBias=.03;sun.shadow.bias=-.00008;scene.add(sun);
  const materials = new Map(), geometries = new Map();
  const pickables=[], animated=[], lights=[], ambientActions=[];
  function mat(color,extra={}) {return materialsSet.material(color,extra);}
  function add(geometry,color,pos,parent=scene,extra={}) {const m=new THREE.Mesh(geometry,mat(color,extra));m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
  const unitBox=new THREE.BoxGeometry(1,1,1),roundedBox=new RoundedBoxGeometry(1,1,1,2,.025);
  function box(size,color,pos,parent=scene,extra={}) {const surface=mat(color,extra).userData.surface;const geo=metricUV(Math.min(...size)<.06?unitBox:roundedBox,size,surface);const m=add(geo,color,pos,parent,extra);m.scale.set(...size);m.userData.solid=true;return m;}
  function cyl(rt,rb,h,color,pos,parent=scene,extra={}){const key=`${rt},${rb},${h}`;if(!geometries.has(key))geometries.set(key,new THREE.CylinderGeometry(rt,rb,h,24));const m=add(geometries.get(key),color,pos,parent,extra);m.userData.solid=true;return m;}
  function ball(r,color,pos,parent=scene,extra={}){return add(new THREE.SphereGeometry(r,20,12),color,pos,parent,extra);}
  function group(pos,parent=scene){const g=new THREE.Group();g.position.set(...pos);parent.add(g);return g;}
  function glow(color,intensity=1){return {emissive:color,emissiveIntensity:intensity};}
  function light(pos,color='#ffd593',intensity=18,distance=10){const l=new THREE.PointLight(color,intensity*1.7,distance,2);l.position.set(...pos);scene.add(l);lights.push(l);return l;}
  function clickable(obj,id){obj.traverse(child=>{if(child.isMesh){child.userData.detail=id;pickables.push(child);}});return obj;}
  function board(text,w,h,pos,parent=scene,{bg='#263b31',fg='#e9d3a1',font=52,border=true}={}) {
    if(w>=2.4) return group(pos,parent); // Let objects carry the story; avoid exhibition billboards.
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.round(1024*h/w);
    const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);
    if(border){ctx.strokeStyle='#b29c6870';ctx.lineWidth=4;ctx.strokeRect(18,18,canvas.width-36,canvas.height-36);}
    ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`${font}px Georgia`;
    const lines=text.split('\n');const gap=font*1.5;lines.forEach((line,i)=>ctx.fillText(line,512,canvas.height/2+(i-(lines.length-1)/2)*gap,940));
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    const obj=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));obj.position.set(...pos);parent.add(obj);return obj;
  }
  function pipe(points,color='#bca071',r=.025,parent=scene){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));return add(new THREE.TubeGeometry(curve,30,r,6,false),color,[0,0,0],parent);}
  let seed=1529;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};

  const helpers={THREE,scene,box,cyl,ball,group,add,light,glow,pipe,board,clickable};
  const {door}=buildHouse(helpers);
  door.name='hinged-front-door';door.userData.dynamic=true;
  // Reuse the crafted props in a compact, genuinely two-storey floor plan.
  function moveRoom(start, oldZ, newZ, floor=0, rotation=0, newX=0, scale=.58, sourceX=0) {
    const children=scene.children.slice(start), room=group([newX,floor,newZ]);
    room.rotation.y=rotation;room.scale.setScalar(scale);
    for(const child of children){child.position.x-=sourceX;child.position.z-=oldZ;room.add(child);}
    return room;
  }

  // Reusable physical furnishings, never flat room illustrations.
  function table(x,z,w=3,d=1.3){const g=group([x,0,z]);box([w,.15,d],'#9f754c',[0,1.05,0],g);for(const sx of [-1,1])for(const sz of [-1,1])box([.13,.85,.13],'#59432f',[sx*(w/2-.2),.6,sz*(d/2-.15)],g);return g;}
  function pot(x,z,s=1){return models.place('potted_plant_01',[x,.18,z],s);}
  function lantern(x,y,z,s=1){const g=group([x,y,z]);g.scale.setScalar(s);cyl(.24,.24,.07,'#493c29',[0,0,0],g);cyl(.17,.2,.47,'#ffda87',[0,.25,0],g,glow('#ffc665',1.25));cyl(.25,.22,.08,'#493c29',[0,.52,0],g);for(let i=0;i<4;i++){const a=i*Math.PI/2;box([.035,.5,.035],'#483c2a',[Math.cos(a)*.19,.27,Math.sin(a)*.19],g);}const ring=add(new THREE.TorusGeometry(.1,.02,6,16),'#493c29',[0,.67,0],g);return g;}
  function books(x,y,z,count=6,parent=scene){for(let i=0;i<count;i++){const h=.3+(i%3)*.09;box([.1,h,.3],['#73856c','#b79968','#7a6362','#c5b082'][i%4],[x+i*.13,y+h/2,z],parent);}}
  function shelf(x,z){const g=group([x,0,z]);box([2.3,3.3,.17],'#554431',[0,1.9,-.35],g);[-1.12,1.12].forEach(sx=>box([.12,3.3,.65],'#795b3d',[sx,1.9,0],g));for(let j=0;j<4;j++){box([2.35,.1,.7],'#866342',[0,.45+j*.85,0],g);books(-.85,.5+j*.85,0,8,g);}return g;}
  function phone(x,y,z,scale=1){const g=group([x,y,z]);g.scale.setScalar(scale);box([.83,1.55,.1],'#243531',[0,0,0],g);
    const screen=board('',.71,1.3,[0,0,.056],g,{bg:'#dce4ce',border:false});
    const cv=screen.material.map.image,ctx=cv.getContext('2d');ctx.textAlign='left';ctx.fillStyle='#234e41';ctx.font='bold 105px sans-serif';ctx.fillText(scale===1?'Omailo':'Onfinity',70,145);ctx.font='42px sans-serif';ctx.fillText('Built with Kotlin Multiplatform',70,235);ctx.fillStyle='#aec8a7';ctx.fillRect(65,330,890,140);ctx.fillStyle='#315745';ctx.font='58px sans-serif';ctx.fillText(scale===1?'Your inbox, everywhere.':'Your links. Your world.',100,415);
    for(let i=0;i<5;i++){ctx.fillStyle=['#9db699','#a8c0b5','#cabd9b'][i%3];ctx.beginPath();ctx.arc(135,610+i*215,58,0,Math.PI*2);ctx.fill();ctx.fillStyle='#45624d';ctx.fillRect(245,565+i*215,590-i%2*140,22);ctx.fillStyle='#a3b19a';ctx.fillRect(245,620+i*215,535,18);ctx.fillRect(245,657+i*215,355,15);}screen.material.map.needsUpdate=true;
    box([.23,.035,.02],'#182821',[0,.67,.07],g);clickable(g,'mobile');return g;}

  // The collection room: finished objects in lit cabinets, prototypes on a bench.
  const collectionStart=scene.children.length;
  const productDisplays=buildProductDisplays({scene,box,cyl,group,board,clickable});
  productDisplays.ready.then(()=>container.dataset.assetsReady='true');
  pot(4.9,5.5,1.2);pot(-5,5.5,1.1);
  moveRoom(collectionStart,4,3,0,0,-2.5,.73,3.1);
  const furnishingHelpers={THREE,scene,box,cyl,ball,group,board,add,pipe,clickable};
  buildPrototypeShelf(furnishingHelpers);
  buildMobileStudio(furnishingHelpers);

  const backendStart=scene.children.length;
  // A working architectural model: clients -> auth -> services -> events / data.
  table(3,-12.4,5,2.25);
  const architecture=group([3,1.14,-12.4]);
  const nodes=[
    ['CLIENT',[-1.8,.48,.45],'#759e95'],
    ['AUTH / RBAC',[-.65,.48,.45],'#c8a969'],
    ['SHOP SERVICE',[.65,.48,.45],'#8ba779'],
    ['EVENTS / SQS',[1.7,1,-.6],'#ad9383'],
    ['POSTGRESQL',[.05,1,-.85],'#83a5b5'],
  ];
  for(const [name,pos,color] of nodes){
    if(pos[1]>.5)box([.65,.72,.6],'#8f7957',[pos[0],.36,pos[2]],architecture);
    const node=group(pos,architecture);
    if(name==='CLIENT'){box([.42,.69,.12],'#31463f',[0,0,0],node);board('APP',.34,.49,[0,0,.07],node,{bg:'#acbca0',fg:'#263c34',font:110});}
    else if(name==='POSTGRESQL'){for(let i=0;i<3;i++)cyl(.25,.25,.15,color,[0,-.18+i*.16,0],node);}
    else {box([.57,.55,.45],color,[0,0,0],node);for(let i=0;i<3;i++)box([.36,.03,.015],'#d1d9ae',[0,-.14+i*.13,.24],node);}
    board(name,.87,.19,[0,-.4,.4],node,{font:90});clickable(node,'backend');
  }
  const connections=[
    [[-1.8,.3,.55],[-.65,.3,.55]],
    [[-.65,.3,.55],[.65,.3,.55]],
    [[.65,.3,.45],[1.7,.84,-.6]],
    [[.65,.3,.45],[.05,.84,-.85]],
  ];
  connections.forEach((points,i)=>{
    pipe(points,'#c4ad75',.027,architecture);
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    const pulse=ball(.065,'#eddfa0',[...points[0]],architecture,glow('#e8da8d',1));pulse.userData.dynamic=true;
    ambientActions.push(t=>pulse.position.copy(curve.getPoint((t*.32+i*.23)%1)));
  });
  const security=group([-.65,.48,.76],architecture);
  add(new THREE.TorusGeometry(.11,.025,6,20,Math.PI),'#ead18e',[0,.11,0],security);box([.25,.2,.05],'#ebd496',[0,-.03,0],security);
  const consoleDisplay=productDisplays.device({id:'baraka',name:'Baraka PoS',icon:products.find(p=>p.id==='baraka').icon,type:'terminal',accent:'#fa752b',caption:'Authentication & shop management'},[-2.4,1.65,-12.4],.72);
  table(-2.4,-12.4,2.2,1.5);shelf(-2.7,-13.4);lantern(5.2,1.14,-12.5,.75);
  box([2.2,.34,.05],'#8f764d',[3,2.95,-14.98]);
  board('A REQUEST’S JOURNEY',2.1,.3,[3,2.95,-14.95],scene,{font:72,bg:'#aa9060',fg:'#3e4737',border:false});
  moveRoom(backendStart,-10,-3,3.5,0,2.65,.58);
  buildFullStackStudio(furnishingHelpers,productDisplays.device,products.find(p=>p.id==='flashstore'));

  buildGamingStudio(furnishingHelpers);

  const hearthStart=scene.children.length;
  // THE HEARTH: real stone fireplace, logs, flame, chairs and a coffee table.
  box([3.9,3.1,.7],'#777467',[2.8,1.76,-37.6]);box([2.3,1.85,.12],'#252922',[2.8,1.18,-37.17]);
  for(let side=-1;side<=1;side+=2)for(let i=0;i<5;i++)box([.75,.47,.9],i%2?'#a09a80':'#908a77',[2.8+side*1.56,.45+i*.55,-37.35]);
  box([4.3,.2,1.05],'#72553b',[2.8,3.3,-37.3]);
  box([4.2,.18,1.7],'#827e6b',[2.8,.3,-36.95]);
  for(let i=0;i<3;i++){const log=cyl(.14,.16,1.35,'#795330',[2.5+i*.25,.52,-36.95+i*.13]);log.rotation.z=Math.PI/2;}
  const flames=[];for(let i=0;i<7;i++){const f=add(new THREE.ConeGeometry(.15+i%2*.07,.55+(i%3)*.2,7),'#ffb958',[2.1+i*.23,.88,-36.98+(i%2)*.1],scene,glow('#ff972c',2));flames.push(f);}
  const firelight=light([2.8,1.35,-35.9],'#ffb25e',25,9);
  board('LET’S BUILD SOMETHING.',3.5,.6,[2.8,3.96,-37.8],scene,{font:77});
  function chair(x,z,rotation){return models.place('ArmChair_01',[x,.18,z],1.8,scene,rotation);}
  chair(-2.8,-35.8,.5);chair(3.65,-34.1,-.55);models.place('gothic_coffee_table',[.8,.18,-35.4],.94);lantern(.8,1.14,-35.4,.65);pot(-4,-37,1.6);
  cyl(.105,.085,.2,'#b9aa80',[1.3,1.32,-35.15]);add(new THREE.TorusGeometry(.085,.025,7,16),'#b9aa80',[1.42,1.33,-35.15]);
  for(let i=0;i<3;i++){const steam=ball(.055,'#e0dec7',[1.3,1.55+i*.12,-35.15],scene,{transparent:true,opacity:.13,depthWrite:false});steam.castShadow=false;steam.userData.dynamic=true;ambientActions.push(t=>{steam.position.y=1.5+(t*.15+i*.12)%.5;steam.position.x=1.3+Math.sin(t+i)*.04;});}
  clickable(board('SAY HELLO',2,.42,[2.8,2.68,-37.1],scene,{font:100}),'contact');

  moveRoom(hearthStart,-34,3.6,3.5,Math.PI,-3);
  decorateHouse(helpers,models);
  scene.updateMatrixWorld(true);
  
  // Fireflies stay outside; a little drifting dust catches the light inside.
  const particles=new Float32Array(160*3);for(let i=0;i<160;i++){particles[i*3]=(random()-.5)*35;particles[i*3+1]=.5+random()*7;particles[i*3+2]=random()*40-5;}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(particles,3));
  const flies=new THREE.Points(pg,new THREE.PointsMaterial({color:'#e9d194',size:.04,transparent:true,opacity:.65,depthWrite:false}));scene.add(flies);
  return startRuntime({scene,renderer,camera,door,lights,flames,firelight,flies,ambientActions,animated,models,manager,assetFailures,container,onChapter,onDetail});
}

