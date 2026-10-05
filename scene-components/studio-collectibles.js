import * as THREE from 'three';
import {placeOnSurface} from './placement.js';

export function createStudioCollectibles(context){
 const {group,box,mesh,cylinder,rod,tube}=context.geometry,m=context.materials;
 const own=(color,extra={})=>{const a=new THREE.MeshStandardMaterial({color,roughness:.38,...extra});context.ownedMaterials.add(a);return a;};
 function headset({position=[0,0,0],color='#62755f',scale=1,parent=context.root}){
  const g=group('headset-on-stand',position,parent);g.scale.setScalar(scale);const shell=own(color,{metalness:.25});
  cylinder(.066,.080,.022,m.iron,[0,.011,0],g);rod([0,.022,0],[0,.281,0],.009,m.brass,g);box([.068,.018,.032],m.darkWood,[0,.29,0],g,.008);
  const arc=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;arc.push([-.111*Math.cos(a),.158+.136*Math.sin(a),0]);}tube(arc,.012,shell,g);
  for(const side of [-1,1]){const ear=group('ear-cup',[side*.109,.13,0],g);ear.rotation.z=side*.12;cylinder(.049,.049,.030,shell,[0,0,0],ear).rotation.z=Math.PI/2;cylinder(.043,.043,.012,m.black,[-side*.021,0,0],ear).rotation.z=Math.PI/2;rod([0,.051,0],[0,.012,0],.006,m.brass,ear);}
  tube([[.12,.111,.01],[.137,.072,.028],[.092,.063,.07]],.004,m.iron,g);
  return context.register(g,'headset');
 }
 function computerMouse({position=[0,0,0],color='#708a80',scale=1,displayAngle=0,parent=context.root}){
  const g=group('display-computer-mouse',position,parent);g.scale.setScalar(scale);const shell=own(color),bodyRoot=group('mouse-body',[0,0,0],g);
  const body=mesh(new THREE.SphereGeometry(1,32,20),shell,[0,.026,0],bodyRoot);body.scale.set(.052,.026,.081);
  for(const side of [-1,1]){const click=box([.041,.005,.050],shell,[side*.023,.047,-.029],bodyRoot,.005);click.rotation.x=.12;}
  cylinder(.009,.009,.011,m.iron,[0,.052,-.017],bodyRoot).rotation.z=Math.PI/2;
  if(displayAngle){box([.12,.025,.15],m.darkWood,[0,.0125,0],g,.004);bodyRoot.rotation.x=displayAngle;placeOnSurface(bodyRoot,{surfaceY:.025});rod([0,.025,-.04],[0,.155,-.04],.007,m.brass,g);}
  return context.register(g,'computer-mouse');
 }
 function desktopMini({position=[0,0,0],scale=1,parent=context.root}){
  const g=group('miniature-retro-computer',position,parent);g.scale.setScalar(scale);const shell=own('#ccc4a7');
  box([.28,.060,.24],shell,[0,.030,0],g,.009);box([.25,.22,.18],shell,[0,.168,-.035],g,.012);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=384;const c=canvas.getContext('2d');c.fillStyle='#182b25';c.fillRect(0,0,512,384);c.fillStyle='#b2d5a1';c.font='42px monospace';c.fillText('HELLO, WORLD.',30,118);c.fillText('> build',30,205);c.fillText('> _',30,275);
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;context.ownedTextures.add(t);const screen=new THREE.MeshBasicMaterial({map:t});context.ownedMaterials.add(screen);const face=box([.207,.155,.005],m.black,[0,.175,.058],g,.006);face.material=[m.black,m.black,m.black,m.black,screen,m.black];
  box([.29,.025,.115],shell,[0,.013,.183],g,.004);for(let r=0;r<3;r++)for(let k=0;k<10;k++)box([.020,.006,.017],m.iron,[-.115+k*.025,.029,.15+r*.023],g,.001);
  return context.register(g,'desktop-mini');
 }
 function knifeDisplay({position=[0,0,0],kind='butterfly',scale=1,parent=context.root}){
  const g=group(kind+'-display-miniature',position,parent);g.scale.setScalar(scale);const steel=own('#b8c8c4',{metalness:.82,roughness:.27}),handle=own('#303d38',{metalness:.35});
  const shape=new THREE.Shape();
  if(kind==='karambit'){
   shape.moveTo(-.025,.04);shape.bezierCurveTo(-.13,.105,-.14,.25,-.025,.29);shape.bezierCurveTo(-.078,.20,-.012,.13,.022,.10);shape.lineTo(.028,.04);shape.closePath();
   const grip=box([.054,.17,.027],handle,[.020,-.035,0],g,.015);grip.rotation.z=.22;
   mesh(new THREE.TorusGeometry(.038,.010,10,32),m.brass,[.052,-.145,0],g);
  }else{
   shape.moveTo(-.024,.014);shape.lineTo(-.025,.18);shape.quadraticCurveTo(-.012,.252,.018,.286);shape.lineTo(.025,.025);shape.closePath();
   for(const side of [-1,1]){const grip=group('display-handle',[side*.012,.015,0],g);grip.rotation.z=side*.34;box([.026,.20,.029],handle,[0,-.10,0],grip,.004);for(const y of [-.045,-.082,-.119,-.156])box([.011,.018,.004],m.brass,[0,y,.016],grip,.002);}
  }
  mesh(new THREE.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),steel,[0,0,-.006],g);
  for(const y of [-.10,.10])rod([.09,y,-.055],[0,y,0],.006,m.brass,g);
  return context.register(g,'display-knife');
 }
 return {headset,computerMouse,desktopMini,knifeDisplay};
}
