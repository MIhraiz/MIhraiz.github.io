import * as THREE from 'three';
export function createArchitecture(context){
 const {group,mesh,box,tube,rod}=context.geometry,m=context.materials;
 function arch(cx,cz,r,spring,parent){for(const side of [-1,1]){const jambHeight=spring-.16;box([.19,jambHeight,.32],m.beam,[cx+side*r,jambHeight/2,cz],parent,.018);box([.24,.16,.38],m.crown,[cx+side*r,spring-.08,cz],parent,.009);}const s=new THREE.Shape();s.absarc(cx,spring,r+.105,0,Math.PI,false);s.absarc(cx,spring,r-.09,Math.PI,0,true);s.closePath();mesh(new THREE.ExtrudeGeometry(s,{depth:.29,bevelEnabled:true,bevelSize:.013,bevelThickness:.013,bevelSegments:2}),m.crown,[0,0,cz-.15],parent);
  for(const rr of [r-.06,r+.06]){const pts=[];for(let i=0;i<=50;i++){const a=i/50*Math.PI;pts.push([cx+Math.cos(a)*rr,spring+Math.sin(a)*rr,cz+.17]);}tube(pts,.013,m.darkWood,parent);}
 }
 function windowFrame(p,width,height,parent,turn=0){const g=group('leaded-window',p,parent);g.rotation.y=turn;
  for(const x of [-width/2,width/2])box([.10,height-.11,.18],m.beam,[x,0,0],g,.006);for(const y of [-height/2,height/2])box([width+.2,.11,.21],m.crown,[0,y,0],g,.008);
  mesh(new THREE.PlaneGeometry(width,height),m.glass,[0,0,.01],g).castShadow=false;
  for(let x=-width/2+.12;x<width/2;x+=.30){const pts=[[x,-height/2,.03],[Math.min(width/2,x+.60),0,.03],[x,height/2,.03]];for(let j=0;j<2;j++)rod(pts[j],pts[j+1],.010,m.iron,g);}
  for(let x=-width/2+.12;x<width/2;x+=.30){rod([x,height/2,.03],[Math.max(-width/2,x-.60),0,.03],.010,m.iron,g);rod([Math.max(-width/2,x-.60),0,.03],[x,-height/2,.03],.010,m.iron,g);}
  rod([-width/2,0,.035],[width/2,0,.035],.015,m.oak,g);box([width+.35,.09,.40],m.crown,[0,-height/2-.055,.08],g);return g;
 }

 // One wall volume with actual apertures, rather than overlapping patches.
 function wall({position=[0,0,0],width,height,depth=.2,openings=[],rotationY=0,material=m.plaster,parent=context.root}){
  if([width,height,depth].some(n=>!Number.isFinite(n)||n<=0))throw new Error('Walls require positive dimensions.');
  const rects=openings.map(({x=0,y,width:w,height:h})=>{
   if([x,y,w,h].some(n=>!Number.isFinite(n))||w<=0||h<=0||x-w/2<=-width/2||x+w/2>=width/2||y-h/2<=0||y+h/2>=height)throw new Error('Wall openings must fit strictly inside the wall.');
   return {left:x-w/2,right:x+w/2,bottom:y-h/2,top:y+h/2};
  });
  rects.forEach((a,i)=>rects.slice(i+1).forEach(b=>{if(a.left<=b.right&&a.right>=b.left&&a.bottom<=b.top&&a.top>=b.bottom)throw new Error('Wall openings must not touch or overlap.');}));
  const shape=new THREE.Shape();shape.moveTo(-width/2,0);shape.lineTo(width/2,0);shape.lineTo(width/2,height);shape.lineTo(-width/2,height);shape.closePath();
  for(const r of rects){const hole=new THREE.Path();hole.moveTo(r.left,r.bottom);hole.lineTo(r.left,r.top);hole.lineTo(r.right,r.top);hole.lineTo(r.right,r.bottom);hole.closePath();shape.holes.push(hole);}
  const g=group('wall-with-openings',position,parent);g.rotation.y=rotationY;
  mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),material,[0,0,-depth/2],g).name='continuous-wall';
  return context.register(g,'wall');
 }
 function doorwayTrim({position=[0,0,0],rotationY=0,width=1.32,springHeight=1.82,depth=.36,border=.12,material=m.oak,parent=context.root}={}){
  const root=group('single-timber-doorway',position,parent);root.rotation.y=rotationY;const inner=width/2-.01,outer=inner+border;
  for(const side of [-1,1])box([border,springHeight,depth],material,[side*(inner+border/2),springHeight/2,0],root,0);
  const shape=new THREE.Shape();shape.absarc(0,springHeight,outer,0,Math.PI,false);shape.absarc(0,springHeight,inner,Math.PI,0,true);shape.closePath();mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),material,[0,0,-depth/2],root);
  root.userData.opening={width:inner*2,springHeight};return context.register(root,'doorway-trim');
 }
 return {wall,doorwayTrim,arch:({position=[0,0,0],radius=.93,springHeight=2.74,parent=context.root})=>{const g=group('timber-arch',position,parent);arch(0,0,radius,springHeight,g);return context.register(g,'arch');},window:({position=[0,0,0],width=1.4,height=2,rotationY=0,parent=context.root})=>context.register(windowFrame(position,width,height,parent,rotationY),'window')};
}
