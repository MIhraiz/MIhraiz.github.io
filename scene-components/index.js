import {createWallDecor} from './wall-decor.js';
import {createDomestic} from './domestic.js';
import {createChimney} from './chimney.js';
import * as THREE from 'three';
import {createGeometry} from './geometry.js';
import {createNameplate} from './nameplate.js';
import {createModelAssetFactory} from './model-asset.js';
import {createChair} from './chair.js';
import {createDevices} from './devices.js';
import {createProps} from './props.js';
import {createArchitecture} from './architecture.js';
import {createEntrance} from './entrance.js';
import {createLandscape} from './landscape.js';
import {createTreeHome} from './tree-home.js';
import {createStream} from './stream.js';
import {createStoneWalk} from './stone-walk.js';
import {createForestBackdrop} from './forest-backdrop.js';
import {createWorkshop} from './workshop.js';
import {createSystems} from './systems.js';
import {createEditorialDisplays} from './editorial-displays.js';
import {createCollectibles} from './collectibles.js';
import {createStudioCollectibles} from './studio-collectibles.js';
import {createStairFlight} from './stairs.js';
import {createCurvedStaircase} from './curved-staircase.js';
import {createLeisure} from './leisure.js';
import {createDisplayCabinet,createWallShelf} from './displays.js';
import {batchComponent} from './batch.js';
import {createShelfBoard} from './shelf-board.js';
import {boundsInParent,placeOnSurface} from './placement.js';

/** Room-independent factories. URLs, materials, content and placement come from the caller. */
export function createSceneComponents({root=new THREE.Group(),materials,manager=new THREE.LoadingManager(),seed=422}){
 if(!materials)throw new Error('Provide a material palette when creating scene components.');
 const context={root,materials,manager,components:[],keepHierarchy:new Set(),pending:[],ownedGeometry:new Set(),ownedMaterials:new Set(),ownedTextures:new Set(),disposed:false};
 let randomSeed=seed;context.random=()=>{randomSeed=randomSeed*16807%2147483647;return randomSeed/2147483647;};
 context.register=(object,type)=>{object.userData.component=type;context.components.push(object);context.keepHierarchy.add(object);return object;};
 context.geometry=createGeometry(context);context.modelAsset=createModelAssetFactory(context);
 const loader=new THREE.TextureLoader(manager),textures=new Map();
 context.loadTexture=url=>{if(!textures.has(url)){const texture=loader.load(url);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);textures.set(url,texture);}return textures.get(url);};
 const devices=createDevices(context),props=createProps(context),architecture=createArchitecture(context),entrance=createEntrance(context),landscape=createLandscape(context),treeHome=createTreeHome(context),workshop=createWorkshop(context),systems=createSystems(context),editorial=createEditorialDisplays(context),collectibles=createCollectibles(context),studio=createStudioCollectibles(context),leisure=createLeisure(context),domestic=createDomestic(context),wallDecor=createWallDecor(context);
 return {
  root,geometry:context.geometry,random:context.random,components:context.components,boundsInParent,placeOnSurface,
  ...Object.fromEntries(Object.entries({...devices,...props,...architecture,...entrance,...landscape,...treeHome,...workshop,...systems,...editorial,...collectibles,...studio,...leisure,...domestic,...wallDecor}).map(([name,factory])=>[name,(options={})=>factory(options)])),
  curvedStaircase:(options={})=>createCurvedStaircase(context,options),
  chimney:(options={})=>createChimney(context,options),
  stairFlight:(options={})=>createStairFlight(context,options),
  stream:(options={})=>createStream(context,options),
  stoneWalk:(options={})=>createStoneWalk(context,landscape,options),
  forestBackdrop:(options={})=>createForestBackdrop(context,options),
  chair:(options={})=>createChair(context,options),modelAsset:context.modelAsset,
  nameplate:(options={})=>createNameplate(context,options),
  cabinet:(options={})=>createDisplayCabinet(context,options),wallShelf:(options={})=>createWallShelf(context,options),
  shelfBoard:(options={})=>createShelfBoard(context,options),
  get ready(){return Promise.all(context.pending);},
  optimize(){root.updateWorldMatrix(true,true);for(const component of context.components)batchComponent(component,context);batchComponent(root,context);},
  dispose(){if(context.disposed)return;context.disposed=true;for(const component of context.components)component.removeFromParent();for(const resource of [...context.ownedGeometry,...context.ownedTextures,...context.ownedMaterials])resource.dispose();},
 };
}
