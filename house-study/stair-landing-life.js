import {posters} from './poster-artwork.js';
import {finishFaces} from './interior-finishes.js';
import * as THREE from 'three';
/** Domestic landing objects, kept outside the measured walking corridor. */
export function buildStairLandingLife(kit,parent,m,F,B){
 const {group,box}=kit.geometry,root=group('welcoming-cellar-landings',[0,0,0],parent);
 const library=kit.cupboard({position:[-.92,F,-4.42],width:2.10,height:.83,depth:.48,parent:root});library.root.name='landing-library-console';
 let top=library.surface.topY;for(let i=0;i<3;i++){const book=kit.book({position:[-.35,0,.02],size:[.055,.34,.22],lying:true,color:['#697252','#937347','#6e513e'][i],parent:library.root});top=kit.placeOnSurface(book,{surfaceY:top}).max.y;}
 kit.lamp({position:[.72,library.surface.topY,-.04],scale:.58,parent:library.root});kit.plant({position:[-.78,library.surface.topY,0],scale:.43,parent:library.root});
 const seat=kit.stool({position:[-1.50,F,-3.73],scale:.78,parent:root});seat.name='landing-library-stool';
 kit.artPrint({...posters.git,position:[-.92,F+1.94,finishFaces.north+.0258],width:.95,height:.95*394/616,parent:root});
 const ledge=kit.cupboard({position:[2.77,F,-4.46],width:2.55,height:.84,depth:.45,parent:root});ledge.root.name='cellar-upper-ledge-sideboard';
 for(let i=0;i<5;i++){const book=kit.book({position:[-.8+i*.16,0,0],size:[.10,.27+(i%2)*.04,.18],color:i%2?'#697252':'#a57b50',parent:ledge.root});kit.placeOnSurface(book,{surfaceY:ledge.surface.topY});}
 kit.jug({position:[.48,ledge.surface.topY,0],scale:.46,parent:ledge.root});kit.plant({position:[.99,ledge.surface.topY,0],scale:.46,parent:ledge.root});
 const topShelf=kit.wallShelf({position:[2.77,F+2.08,-4.62],width:2.25,depth:.21,levels:[0],thickness:.075,parent:root});
 for(let i=0;i<4;i++){const book=kit.book({position:[-.68+i*.17,0,0],size:[.10,.24+(i%2)*.03,.15],color:i%2?'#6b7255':'#a2855a',parent:topShelf.root});kit.placeOnSurface(book,{surfaceY:topShelf.shelves[0].topY});}kit.jug({position:[.67,topShelf.shelves[0].topY,0],scale:.34,parent:topShelf.root});
 kit.artPrint({...posters.github,position:[2.15,F+1.55,finishFaces.north+.0258],width:.60,height:.60,parent:root});
 kit.sconce({position:[finishFaces.east-.0008,F+1.98,-3.65],rotationY:-Math.PI/2,scale:.85,intensity:5,parent:root});
 // Mid-turn light sits above head height; artwork has no landing footprint.
 kit.sconce({position:[finishFaces.east-.0008,F+.64,-2.08],rotationY:-Math.PI/2,scale:.78,intensity:6,parent:root});
 kit.artPrint({...posters.witcherLandscape,position:[finishFaces.east-.0258,F-.49,-2.08],rotationY:-Math.PI/2,width:.95,height:.95*9/16,parent:root});
 const lower=kit.cupboard({position:[.22,B,-2.38],rotationY:Math.PI/2,width:.72,height:.82,depth:.25,parent:root});lower.root.name='cellar-bottom-library';
 kit.placeOnSurface(kit.book({position:[-.12,0,0],size:[.05,.28,.18],lying:true,parent:lower.root}),{surfaceY:lower.surface.topY});kit.jug({position:[.20,lower.surface.topY,0],scale:.30,parent:lower.root});
 kit.sconce({position:[finishFaces.west+.0008,B+2.17,-2.38],rotationY:Math.PI/2,scale:.72,intensity:4.5,parent:root});
 // Wall-hung prints follow the second flight's descent, clear of its handrail.
 for(const [x,art] of [[2.10,posters.naruto],[3.08,posters.counterStrike]]){const stepY=B+(x-1.35)/2.30*1.60;kit.artPrint({...art,position:[x,stepY+1.55,finishFaces.south-.0258],rotationY:Math.PI,width:.45,height:.675,parent:root});}
 const fill=new THREE.PointLight('#ffe5be',4.0,6,2);fill.position.set(2.55,B+2.20,-2.04);root.add(fill);
 const bounce=new THREE.RectAreaLight('#f8e4c5',2.0,2.1,1.4);bounce.position.set(4.44,-.15,-2.1);bounce.lookAt(2.5,-1.5,-2.1);root.add(bounce);
 root.userData.purpose='development, gaming and personal interests';return root;
}
