import * as THREE from 'three';

/** Small display models; caller owns theme, placement and caption text. */
export function createCollectibles(context){
 const {group,box,mesh,cylinder,rod,tube}=context.geometry,m=context.materials;
 const material=(color,extra={})=>{const mat=new THREE.MeshStandardMaterial({color,roughness:.4,...extra});context.ownedMaterials.add(mat);return mat;};
 function raceCar({position=[0,0,0],rotationY=0,color='#b82521',accent='#e7d7a9',scale=1,parent=context.root}){
  const g=group('open-wheel-scale-car',position,parent);g.rotation.y=rotationY;g.scale.setScalar(scale);
  const paint=material(color,{metalness:.25}),trim=material(accent,{metalness:.3}),rubber=material('#141615',{roughness:.86});
  box([.24,.023,.49],m.black,[0,.072,0],g,.008);
  box([.13,.075,.28],paint,[0,.115,-.045],g,.025);
  const noseGeometry=new THREE.CylinderGeometry(.022,.063,.30,4);noseGeometry.rotateY(Math.PI/4);const nose=mesh(noseGeometry,paint,[0,.106,.15],g);nose.rotation.x=Math.PI/2;nose.scale.z=.65;
  for(const side of [-1,1]){box([.063,.056,.20],paint,[side*.095,.105,-.025],g,.022);box([.018,.006,.17],trim,[side*.098,.136,-.035],g,.002);}
  box([.077,.011,.096],m.black,[0,.156,-.033],g,.025);
  tube([[-.046,.16,-.07],[-.049,.196,-.025],[0,.207,.04],[.049,.196,-.025],[.046,.16,-.07]],.006,m.iron,g);rod([0,.154,.067],[0,.202,.04],.006,m.iron,g);
  box([.035,.093,.065],paint,[0,.182,-.123],g,.010);
  for(const z of [-.195,.205])for(const side of [-1,1]){
   const wheel=group('exposed-wheel',[side*.164,.065,z],g);cylinder(.064,.064,.049,rubber,[0,0,0],wheel).rotation.z=Math.PI/2;
   for(const face of [-1,1]){const ring=mesh(new THREE.TorusGeometry(.046,.0028,8,32),trim,[face*.025,0,0],wheel);ring.rotation.y=Math.PI/2;cylinder(.024,.024,.002,m.iron,[face*.026,0,0],wheel).rotation.z=Math.PI/2;}
   for(const yy of [.085,.118])rod([side*.065,yy,z-.023],[side*.145,.065,z],.004,m.iron,g);
  }
  for(const z of [.298,.328])box([.35,.012,.037],paint,[0,.055,z],g,.003);
  for(const side of [-1,1])box([.013,.052,.073],paint,[side*.172,.072,.313],g,.003);
  for(const side of [-1,1])rod([side*.056,.11,-.22],[side*.056,.206,-.268],.005,m.iron,g);
  for(const y of [.184,.21])box([.29,.014,.055],paint,[0,y,-.274],g,.003);
  for(const side of [-1,1])box([.012,.064,.08],trim,[side*.142,.199,-.27],g,.002);
  return context.register(g,'race-car');
 }
 function displayRifle({position=[0,0,0],kind='rifle',bodyColor='#202322',accentColor='#b52c2d',secondaryColor='#343b38',scale=1,parent=context.root}){
  const g=group(kind==='sniper'?'sniper-skin-model':'rifle-skin-model',position,parent);g.scale.setScalar(scale);
  const body=material(bodyColor,{metalness:.2}),accent=material(accentColor),secondary=material(secondaryColor,{metalness:.15});
  // Silhouette-only collectible: no mechanical internals or functional geometry.
  box([.38,.075,.06],body,[0,0,0],g,.010);
  box([.24,.058,.053],secondary,[-.29,-.015,0],g,.008);box([.027,.12,.07],body,[-.425,-.034,0],g,.008);
  rod([.16,.019,0],[.47,.019,0],kind==='sniper'?.012:.009,m.iron,g);
  box([.20,.065,.067],kind==='sniper'?body:secondary,[.12,-.003,0],g,.009);
  const grip=box([.057,.11,.045],body,[-.10,-.079,0],g,.005);grip.rotation.z=-.27;
  if(kind==='sniper'){
   box([.08,.057,.055],secondary,[.027,-.059,0],g,.004);
   rod([-.10,.072,0],[.17,.072,0],.025,m.black,g);for(const x of [-.065,.105])rod([x,.032,0],[x,.062,0],.008,m.iron,g);
   rod([.17,.072,0],[.215,.072,0],.036,secondary,g);rod([-.105,.072,0],[-.14,.072,0],.028,secondary,g);
   for(const [x,z] of [[-.32,.028],[.075,.036]]){const stripe=box([.068,.059,.003],accent,[x,-.007,z],g,.001);stripe.rotation.z=-.35;}
   box([.12,.015,.068],accent,[.12,.036,0],g,.002);
  }else{
   const shape=new THREE.Shape();shape.moveTo(-.025,-.045);shape.lineTo(.04,-.045);shape.quadraticCurveTo(.05,-.135,.09,-.19);shape.lineTo(.028,-.20);shape.quadraticCurveTo(-.025,-.14,-.025,-.045);
   mesh(new THREE.ExtrudeGeometry(shape,{depth:.038,bevelEnabled:true,bevelSize:.003,bevelThickness:.002,bevelSegments:2}),body,[0,0,-.019],g);
   tube([[-.40,.018,.031],[-.18,.021,.033],[-.07,.044,.034],[.18,.044,.036]],.003,accent,g);
   box([.15,.006,.070],accent,[.12,.032,0],g,.001);rod([.20,.053,0],[.37,.045,0],.007,m.iron,g);
  }
  for(const x of [-.23,.23])rod([x,-.06,-.085],[x,-.025,0],.009,m.brass,g);
  return context.register(g,'display-rifle');
 }
 function gamepad({position=[0,0,0],scale=1,parent=context.root}){
  const g=group('collectible-gamepad',position,parent);g.scale.setScalar(scale);box([.24,.06,.12],m.linen,[0,.049,0],g,.03);
  for(const side of [-1,1]){const grip=box([.075,.065,.14],m.linen,[side*.092,.042,.046],g,.026);grip.rotation.y=side*-.24;}
  for(const x of [-.043,.043]){cylinder(.018,.018,.012,m.black,[x,.085,.028],g);}
  box([.041,.008,.012],m.black,[-.075,.083,-.025],g,.002);box([.012,.008,.041],m.black,[-.075,.083,-.025],g,.002);
  for(const [x,z,c] of [[.075,-.038,'#75b278'],[.058,-.021,'#789cc5'],[.092,-.021,'#c07875'],[.075,-.004,'#d3be74']])cylinder(.006,.006,.006,material(c),[x,.085,z],g);
  return context.register(g,'gamepad');
 }
 function terminalFigure({position=[0,0,0],scale=1,parent=context.root}){
  const g=group('terminal-robot-figure',position,parent);g.scale.setScalar(scale);
  for(const x of [-.045,.045])box([.066,.04,.08],m.iron,[x,.02,.012],g,.008);
  box([.11,.11,.08],m.brass,[0,.091,0],g,.014);box([.19,.14,.105],m.darkWood,[0,.213,0],g,.015);
  const c=document.createElement('canvas');c.width=256;c.height=192;const ctx=c.getContext('2d');ctx.fillStyle='#1b2925';ctx.fillRect(0,0,256,192);ctx.fillStyle='#bddd9b';ctx.font='bold 104px monospace';ctx.fillText('>_',28,130);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;context.ownedTextures.add(t);const face=new THREE.MeshBasicMaterial({map:t});context.ownedMaterials.add(face);const screen=box([.153,.10,.005],m.black,[0,.213,.056],g,.002);screen.material=[m.black,m.black,m.black,m.black,face,m.black];
  for(const side of [-1,1])rod([side*.065,.132,0],[side*.097,.069,.015],.015,m.iron,g);
  return context.register(g,'terminal-figure');
 }
 return {raceCar,displayRifle,gamepad,terminalFigure};
}
