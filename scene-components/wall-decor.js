import * as THREE from 'three';
/** Surface-mounted finishes; callers supply the wall face and its actual apertures. */
export function createWallDecor(context){
 const {group,box,mesh,rod,cylinder}=context.geometry,m=context.materials,cache=new Map();
 function paperMaterial(base,ink,pattern){
  const key=base+ink+pattern;if(cache.has(key))return cache.get(key);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;const c=canvas.getContext('2d');c.fillStyle=base;c.fillRect(0,0,1024,1024);
  let seed=621;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  for(let i=0;i<18000;i++){c.fillStyle=i%2?'rgba(255,255,245,.025)':'rgba(72,66,44,.018)';c.fillRect(random()*1024,random()*1024,1,2);}
  if(pattern==='stone'){
   // Irregular courses; every row tiles horizontally and the set tiles vertically.
   c.fillStyle=ink;c.fillRect(0,0,1024,1024);const rows=[150,118,172,134,160,122,168];let y=0;
   for(const [r,h] of rows.entries()){const cuts=[],offset=(r%2)*70+random()*40;let x=offset;while(x-offset<900){cuts.push(x);x+=130+random()*150;}cuts.push(offset+1024);
    for(let i=0;i<cuts.length-1;i++){const w=cuts[i+1]-cuts[i],shade=random();if(w<40)continue;for(const shift of [0,-1024]){const X=cuts[i]+shift+5,Y=y+5,k=12+shade*8;c.fillStyle=base;c.beginPath();c.roundRect(X,Y,w-10,h-10,k);c.fill();c.fillStyle=shade<.5?`rgba(60,48,32,${.26-shade*.45})`:`rgba(255,244,214,${(shade-.5)*.30})`;c.fill();c.lineWidth=4;c.strokeStyle='rgba(255,245,220,.16)';c.beginPath();c.moveTo(X+k,Y+3);c.lineTo(X+w-10-k,Y+3);c.stroke();c.strokeStyle='rgba(30,22,12,.28)';c.beginPath();c.moveTo(X+k,Y+h-13);c.lineTo(X+w-10-k,Y+h-13);c.stroke();}}
    y+=h;}
   for(let i=0;i<26000;i++){c.fillStyle=i%2?'rgba(255,248,226,.06)':'rgba(40,30,18,.07)';const n=1+random()*3;c.fillRect(random()*1024,random()*1024,n,n);}
  }else if(pattern)for(const [x,y,mirror] of [[256,256,1],[768,768,-1]]){c.save();c.translate(x,y);c.scale(mirror,1);c.strokeStyle=ink;c.fillStyle=ink;c.globalAlpha=.38;c.lineWidth=2.6;c.beginPath();c.moveTo(-17,135);c.bezierCurveTo(29,50,-20,-37,19,-137);c.stroke();for(let i=0;i<7;i++){const yy=100-i*33,xx=8*Math.sin(i*.8),side=i%2?-1:1;c.beginPath();c.ellipse(xx+side*24,yy-12,31,10,-side*.58,0,Math.PI*2);c.fill();}c.restore();}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=16;context.ownedTextures.add(texture);
  const mat=new THREE.MeshStandardMaterial({map:texture,roughness:1,...(pattern==='stone'?{bumpMap:texture,bumpScale:1.6}:{})});context.ownedMaterials.add(mat);cache.set(key,mat);return mat;
 }
 function wallCovering({position=[0,0,0],rotationY=0,width,height,panelHeight=.90,openings=[],paperColor='#d9d3be',patternColor='#74816b',panelColor='#626a54',pattern=true,parent=context.root}={}){
  if(!(width>0&&height>panelHeight&&panelHeight>.15))throw new Error('Wall covering needs positive dimensions and a lower panel band');
  const root=group('botanical-wall-covering',position,parent);root.rotation.y=rotationY;
  const paper=paperMaterial(paperColor,patternColor,pattern),stone=pattern==='stone',paint=stone?paper:new THREE.MeshStandardMaterial({color:panelColor,roughness:.92,normalMap:m.darkWood.normalMap,normalScale:new THREE.Vector2(.07,.07)});if(!stone)context.ownedMaterials.add(paint);
  const holes=openings.map(({x=0,bottom=0,width:w,height:h,springHeight})=>({x,radius:w/2,l:Math.max(-width/2,x-w/2),r:Math.min(width/2,x+w/2),b:Math.max(0,bottom),t:Math.min(height,bottom+(springHeight===undefined?h:springHeight+w/2)),spring:springHeight===undefined?null:bottom+springHeight})).filter(r=>r.l<r.r&&r.b<r.t);
  const topAt=(r,x)=>r.spring===null?r.t:r.spring+Math.sqrt(Math.max(0,r.radius*r.radius-(x-r.x)*(x-r.x)));
  const arcs=holes.flatMap(r=>r.spring===null?[]:Array.from({length:31},(_,i)=>r.x+r.radius*Math.sin(-Math.PI/2+(i+1)*Math.PI/32))).filter(x=>x>-width/2&&x<width/2);
  const xs=[...new Set([-width/2,width/2,...holes.flatMap(r=>[r.l,r.r]),...arcs])].sort((a,b)=>a-b);
  // Vertical strips follow an arch's curved head as well as rectangular windows.
  // No rectangular bare-plaster corner is left behind an arched timber trim.
  for(let i=1;i<xs.length;i++){
   const l=xs[i-1],r=xs[i],x=(l+r)/2,active=holes.filter(h=>x>h.l&&x<h.r).sort((a,b)=>a.b-b.b);
   for(const layer of [{b:0,t:panelHeight,solid:true},{b:panelHeight,t:height,solid:false}]){
    let lowerL=0,lowerR=0;
    function strip(upper){const top=Math.max(layer.b,Math.min(layer.t,upper));let bl=Math.min(layer.t,Math.max(layer.b,lowerL)),br=Math.min(layer.t,Math.max(layer.b,lowerR));if(top<=Math.min(bl,br)+1e-7)return;bl=Math.min(bl,top);br=Math.min(br,top);
     if(layer.solid){const shape=new THREE.Shape();shape.moveTo(l,bl);shape.lineTo(r,br);shape.lineTo(r,top);shape.lineTo(l,top);shape.closePath();const solid=new THREE.ExtrudeGeometry(shape,{depth:stone?.008:.024,bevelEnabled:false});if(stone){const uv=solid.attributes.uv,at=solid.attributes.position;for(let j=0;j<uv.count;j++)uv.setXY(j,at.getX(j)/1.5,at.getY(j)/1.5);}mesh(solid,paint,[0,0,0],root);}
     else{const geo=new THREE.BufferGeometry(),vertices=[l,bl,.008,r,br,.008,r,top,.008,l,bl,.008,r,top,.008,l,top,.008],uv=[];for(let j=0;j<vertices.length;j+=3)uv.push(vertices[j]/(stone?1.5:.85),vertices[j+1]/(stone?1.5:1.10));geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const sheet=mesh(geo,paper,[0,0,0],root);sheet.name='wallpaper-surface';sheet.castShadow=false;}
    }
    for(const h of active){strip(h.b);lowerL=Math.max(lowerL,topAt(h,l));lowerR=Math.max(lowerR,topAt(h,r));}strip(height);
   }
  }
  function horizontal(y,h,material,depth){for(let i=1;i<xs.length;i++){const x=(xs[i]+xs[i-1])/2;if(holes.some(r=>x>r.l-1e-8&&x<r.r+1e-8&&y+h/2>r.b&&y-h/2<r.t))continue;box([xs[i]-xs[i-1],h,depth],material,[x,y,depth/2+.024],root,.003);}}
  horizontal(.055,.11,m.darkWood,.025);if(!stone)horizontal(panelHeight,.055,m.oak,.032);horizontal(height-.035,.07,m.darkWood,.022);
  const count=stone?-1:Math.max(1,Math.round(width/.58));for(let i=0;i<=count;i++){const x=-width/2+i*width/count;if(holes.some(r=>x+.022>r.l&&x-.022<r.r&&r.b<panelHeight))continue;box([.036,panelHeight-.14,.010],paint,[x,panelHeight/2+.005,.030],root,.002);}
  root.userData.covering={width,height,panelHeight,openings,pattern};return context.register(root,'wall-covering');
 }
 function sconce({position=[0,0,0],rotationY=0,scale=1,intensity=3.5,parent=context.root}={}){
  const root=group('shaded-wall-sconce',position,parent);root.rotation.y=rotationY;root.scale.setScalar(scale);
  box([.13,.34,.035],m.darkWood,[0,0,.0175],root,.018);rod([0,-.09,.04],[0,-.09,.18],.014,m.brass,root);rod([0,-.09,.18],[0,.09,.18],.012,m.brass,root);
  const shade=new THREE.MeshStandardMaterial({color:'#e6d8b8',roughness:1,side:THREE.DoubleSide,emissive:'#ebc996',emissiveIntensity:.30});context.ownedMaterials.add(shade);
  mesh(new THREE.CylinderGeometry(.10,.16,.23,32,1,true),shade,[0,.105,.18],root);
  const glow=new THREE.MeshBasicMaterial({color:'#ffe7bd'});context.ownedMaterials.add(glow);mesh(new THREE.SphereGeometry(.035,16,10),glow,[0,.06,.18],root).castShadow=false;
  const light=new THREE.PointLight('#ffe8c7',intensity,5.5,2);light.position.set(0,.06,.22);root.add(light);root.userData.light=light.id;
  return context.register(root,'wall-sconce');
 }
 return {wallCovering,sconce};
}
