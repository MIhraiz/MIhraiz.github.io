import * as THREE from 'three';
import {createShelfBoard} from './shelf-board.js';

// Default boards: a deep base, one display shelf and the crown-bearing top.
export const DEFAULT_CABINET_LEVELS=Object.freeze([{name:'lower',y:1.24,depth:.82},{name:'upper',y:2.22,depth:.62},{name:'top',y:3.30,depth:.68}]);
const BOARD=.14;

export function createDisplayCabinet(context,{position=[0,0,0],parent=context.root,width=3.46,height=3.535,depth=.82,levels=DEFAULT_CABINET_LEVELS}){
 if([width,height,depth].some(n=>!Number.isFinite(n)||n<=0))throw new Error('Cabinets require positive dimensions.');
 const ordered=[...levels].sort((a,b)=>a.y-b.y);
 if(ordered.some(l=>!l.name||!Number.isFinite(l.y)||!(l.depth>0))||new Set(ordered.map(l=>l.name)).size!==ordered.length)throw new Error('Cabinet levels need unique names, heights and positive depths.');
 if(ordered.at(-1)?.name!=='top'||ordered[0].y<1.24)throw new Error('Cabinet levels must end with the crown-bearing "top" board and start at or above the base (1.24).');
 for(let i=1;i<ordered.length;i++)if(ordered[i].y-ordered[i-1].y<=BOARD)throw new Error('Cabinet levels must leave space between boards.');
 const {group,box,mesh,cylinder}=context.geometry,m=context.materials,w=3.46,joinery=m.beam||m.oak;
 const root=group('display-cabinet',position,parent);root.scale.set(width/w,height/3.535,depth/.82);
 box([w,.16,.76],m.crown,[0,.08,-.18],root,.010);box([w-.28,1.01,.54],m.darkWood,[0,.665,-.24],root,.014);
 for(let i=0;i<7;i++)box([.466,2.30,.065],m.back,[-1.401+i*.467,2.23,-.37],root,.003);
 for(const x of [-w/2+.07,w/2-.07]){box([.14,3.215,.68],joinery,[x,1.7675,-.19],root,.006);}
 const shelves={};
 for(const {name,y,depth:shelfDepth} of ordered){
  const shelf=createShelfBoard(context,{width:w+.10,depth:shelfDepth,thickness:BOARD,position:[0,y,-.11],parent:root,material:m.rail});
  shelves[name]=shelf.surface;
 }
 let capBottom=shelves.top.topY;
 for(const [ww,dd] of [[w+.08,.74],[w+.18,.80],[w+.24,.83]]){const cap=box([ww,.055,dd],m.crown,[0,capBottom+.0275,-.16],root,.004);cap.name='continuous-crown';capBottom+=.055;}
 for(const x of [-.81,.81]){const panel=group('inset-cabinet-door',[x,.70,.077],root);box([1.56,.96,.075],m.panel,[0,0,0],panel,.006);for(const sx of [-.70,.70])box([.08,.89,.075],joinery,[sx,0,.039],panel,.005);for(const sy of [-.40,.40])box([1.32,.07,.075],joinery,[0,sy,.039],panel,.005);mesh(new THREE.TorusGeometry(.027,.008,8,24),m.iron,[x<0?.61:-.61,-.015,.10],panel);cylinder(.018,.018,.035,m.iron,[x<0?.61:-.61,.035,.080],panel).rotation.x=Math.PI/2;}
 const crown={topY:capBottom,frontZ:.255,width:w+.24};context.register(root,'display-cabinet');root.userData.mounts={...shelves,crown};
 return {root,shelves,crown};
}

export function createWallShelf(context,{
 position=[0,0,0],parent=context.root,width=.98,depth=.38,levels=[0,.58,1.21],thickness=.12,
}){
 if(levels.length<1||width<=0||depth<=0||thickness<=0||levels.some(y=>!Number.isFinite(y)))throw new Error('Wall shelves require valid dimensions and levels.');
 const {group,box}=context.geometry,m=context.materials,joinery=m.beam||m.oak,root=group('wall-shelf',position,parent);
 const ordered=[...levels].sort((a,b)=>a-b);
 // Uprights fit between boards: no coincident top/bottom caps or buried rails.
 for(let i=1;i<ordered.length;i++){
  const gap=ordered[i]-ordered[i-1]-thickness;if(gap<=0)throw new Error('Wall shelf levels must leave space between boards.');
  for(const x of [-width/2+.05,width/2-.05])box([.055,gap,.27],joinery,[x,(ordered[i-1]+ordered[i])/2,-.03],root,.006);
 }
 const shelves=levels.map(y=>{
  const board=createShelfBoard(context,{width,depth,thickness,position:[0,y,.02],parent:root,material:m.rail});for(const x of [-width*.36,width*.36])box([.04,.14,.19],m.darkWood,[x,y-.10,-.065],root,.004);
  return board.surface;
 });
 context.register(root,'wall-shelf');root.userData.mounts=shelves;return {root,shelves};
}
