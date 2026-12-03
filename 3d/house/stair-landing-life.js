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
 // Hand-drawn branch history on slate, large enough to read from the landing.
 const lane=(c,{x,y,width,height})=>{const u=width/760,main=y+height*.80,feat=y+height*.40,xs=[.04,.22,.44,.66,.86].map(f=>x+f*width),dot=(px,py,color,r=20*u)=>{c.fillStyle='#28332b';c.strokeStyle=color;c.lineWidth=9*u;c.beginPath();c.arc(px,py,r,0,Math.PI*2);c.fill();c.stroke();};
  c.lineCap='round';c.lineWidth=10*u;c.strokeStyle='#e3d8bf';c.beginPath();c.moveTo(xs[0],main);c.lineTo(x+width*.98,main);c.stroke();
  c.strokeStyle='#d6b46f';c.beginPath();c.moveTo(xs[1],main);c.bezierCurveTo(xs[1]+80*u,main,xs[1]+40*u,feat,xs[1]+130*u,feat);c.lineTo(xs[3]-130*u,feat);c.bezierCurveTo(xs[3]-40*u,feat,xs[3]-80*u,main,xs[3],main);c.stroke();
  for(const px of [xs[0],xs[1],xs[3],xs[4]])dot(px,main,'#e3d8bf');for(const px of [xs[2]-60*u,xs[2]+60*u])dot(px,feat,'#d6b46f');dot(xs[3],main,'#d6b46f',27*u);
  c.font=`600 ${Math.round(44*u)}px "DM Sans", sans-serif`;c.fillStyle='#e3d8bf';c.fillText('main',xs[0],main+78*u);c.fillStyle='#d6b46f';c.fillText('feature',xs[2]+100*u,feat+14*u);c.fillText('merge',xs[3]-60*u,main+78*u);};
 kit.documentBoard({position:[-.92,F+1.98,finishFaces.north+.0258],width:1.15,height:.74,canvasWidth:1100,content:{eyebrow:'HOW I SHIP',titleLines:['Branch. Review. Merge.'],sections:[],illustration:lane},parent:root});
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
