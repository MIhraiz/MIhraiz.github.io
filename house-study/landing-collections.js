import {landingPosters} from './landing-artwork.js';

/** Personal collections sit on the upper landings, outside the stair corridor. */
export function buildLandingCollections(kit,parent,materials,floorY,{includeHardware=true}={}){
 const {group,box}=kit.geometry,m=materials,F=floorY;
 const root=group('stair-landing-collections',[0,0,0],parent);
 const tag=(o,id)=>o.traverse(n=>{if(n.isMesh)n.userData.detail=id;});
 const cars=kit.workbench({position:[2.82,F,-4.20],width:2.85,depth:.80,height:.72,parent:root});cars.root.name='f1-collection-console';
 for(const [i,color,accent,label] of [[0,'#bb3024','#f0d4aa','Scarlet'],[1,'#e88024','#222825','Papaya'],[2,'#a8b5b3','#43b4a2','Silver']]){
  const x=(i-1)*.96;box([.74,.035,.66],m.darkWood,[x,cars.surface.topY+.0175,0],cars.root,.007);
  const car=kit.raceCar({position:[x,0,0],rotationY:-.12,color,accent,scale:.90,parent:cars.root});kit.placeOnSurface(car,{surfaceY:cars.surface.topY+.035});
  kit.nameplate({text:label,width:.48,height:.074,position:[x,cars.surface.centerY,cars.surface.frontZ],parent:cars.root,detailId:'f1'});
 }
 tag(cars.root,'f1');kit.nameplate({text:'Formula 1',width:1.35,height:.14,position:[2.82,1.42,-4.745],parent:root,detailId:'f1'});
 for(const [i,content] of landingPosters.entries())kit.documentBoard({position:[1.85+i*.96,2.62,-4.735],width:.64,height:.92,content,detailId:i===0?'f1':'gaming',parent:root});
 const gaming=kit.workbench({position:[2.23,F,-1.13],rotationY:Math.PI,width:1.60,depth:.40,height:.62,parent:root});gaming.root.name='gaming-collection-console';
 const figures=[kit.androidFigure({position:[-.53,0,0],scale:.63,parent:gaming.root}),kit.gamepad({position:[0,0,0],scale:1.04,parent:gaming.root}),kit.terminalFigure({position:[.52,0,0],scale:.93,parent:gaming.root})];
 for(const figure of figures)kit.placeOnSurface(figure,{surfaceY:gaming.surface.topY});tag(gaming.root,'gaming');
 kit.nameplate({text:'Play & create',width:.79,height:.08,position:[0,gaming.surface.centerY,gaming.surface.frontZ],parent:gaming.root,detailId:'gaming'});
 const rack=group('csgo-skin-display',[2.23,1.60,-.965],root);rack.rotation.y=Math.PI;
 box([1.54,1.10,.07],m.darkWood,[0,0,0],rack,.009);
 for(const x of [-.745,.745])box([.026,1.04,.02],m.brass,[x,0,.043],rack,.003);
 const ak=kit.displayRifle({position:[0,.22,.075],bodyColor:'#252a29',accentColor:'#c53236',secondaryColor:'#191d1d',scale:1.12,parent:rack});
 const awp=kit.displayRifle({position:[0,-.25,.075],kind:'sniper',bodyColor:'#e4e2d7',accentColor:'#ea792c',secondaryColor:'#232727',scale:1.12,parent:rack});tag(rack,'gaming');
 for(const [y,text] of [[.445,'AK-47 | Redline'],[-.04,'AWP | Asiimov']])kit.nameplate({text,width:1.02,height:.060,position:[0,y,.044],parent:rack,detailId:'gaming'});
 const blades=group('cs-knife-collection',[2.23,2.96,-.965],root);blades.rotation.y=Math.PI;box([1.54,.72,.07],m.darkWood,[0,0,0],blades,.009);
 for(const [x,kind,label] of [[-.38,'butterfly','Butterfly'],[.38,'karambit','Karambit']]){kit.knifeDisplay({position:[x,-.04,.08],kind,scale:.95,parent:blades});kit.nameplate({text:label,width:.58,height:.060,position:[x,-.28,.044],parent:blades,detailId:'gaming'});}tag(blades,'gaming');
 if(includeHardware){
 const hardware=kit.wallShelf({position:[4.27,2.08,-2.73],width:2.62,depth:.34,levels:[0,.78],thickness:.09,parent:root});hardware.root.rotation.y=-Math.PI/2;hardware.root.name='computer-peripherals-shelves';
 for(const [i,color] of ['#667a61','#b57743','#778f9b'].entries()){const headphones=kit.headset({position:[(i-1)*.82,0,0],color,scale:1.10,parent:hardware.root});kit.placeOnSurface(headphones,{surfaceY:hardware.shelves[0].topY});}
 for(const [i,color] of ['#667a61','#c3b798','#778f9b'].entries()){const x=(i-1)*.82;box([.45,.015,.24],m.linen,[x,hardware.shelves[1].topY+.0075,.035],hardware.root,.007);const mouse=kit.computerMouse({position:[x,0,.045],color,scale:1.35,displayAngle:.95,parent:hardware.root});kit.placeOnSurface(mouse,{surfaceY:hardware.shelves[1].topY+.015});}
 // The retro computer is on its own small wall shelf above the headphones.
 const computerShelf=kit.wallShelf({position:[4.18,3.33,-2.73],width:.65,depth:.48,levels:[0],thickness:.08,parent:root});computerShelf.root.rotation.y=-Math.PI/2;
 const computer=kit.desktopMini({position:[0,0,-.018],scale:1.05,parent:computerShelf.root});kit.placeOnSurface(computer,{surfaceY:computerShelf.shelves[0].topY});
 for(const [i,text] of [[0,'Headsets'],[1,'Mice']])kit.nameplate({text,width:.62,height:.075,position:[0,hardware.shelves[i].centerY,hardware.shelves[i].frontZ],parent:hardware.root,detailId:'gaming'});tag(hardware.root,'gaming');tag(computerShelf.root,'gaming');
 }
 root.userData.collections={cars:3,skins:['AK-47 | Redline','AWP | Asiimov'],figures:3,posters:3,headsets:3,mice:3,knives:['Butterfly','Karambit'],computers:1};
 return {root,objects:new Map([['f1',cars.root],['gaming',rack]])};
}
