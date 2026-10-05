import * as THREE from 'three';
import {roundedRectangle} from './geometry.js';
export function createDevices(context){
 const {group,mesh,box,rod,cylinder}=context.geometry,m=context.materials,roundedRect=roundedRectangle;
 function logo(p,size,pos,parent){const t=context.loadTexture(p.icon);const material=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});context.ownedMaterials.add(material);const o=mesh(new THREE.PlaneGeometry(size,size),material,pos,parent);o.castShadow=false;}
 function phone(product,p,w,h,parent,draft=false,display=null,caseMaterial=m.black){const g=group(product?.name||'draft-device',p,parent),body=group('tilted-phone-body',[0,.014,.008],g);body.rotation.x=-.055;
  const shell=roundedRect(w,h,.02);if(draft)shell.holes.push(new THREE.Path(roundedRect(w-.022,h-.022,.014).getPoints()));
  mesh(new THREE.ExtrudeGeometry(shell,{depth:.024,bevelEnabled:true,bevelSize:.003,bevelThickness:.002,bevelSegments:2}),draft?m.brass:caseMaterial,[0,h/2,0],body);
  if(!draft){let material=m.screen;const geometry=new THREE.ShapeGeometry(roundedRect(w-.013,h-.016,.015));if(display){const c=document.createElement('canvas');c.width=512;c.height=1024;const ctx=c.getContext('2d');ctx.fillStyle=display.background||'#202a31';ctx.fillRect(0,0,512,1024);ctx.fillStyle=display.foreground||'#f2e9d7';ctx.textAlign='center';ctx.font='168px Georgia';ctx.fillText(display.title||'',256,480);ctx.font='24px sans-serif';ctx.fillText(display.subtitle||'',256,555);const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=16;context.ownedTextures.add(texture);material=new THREE.MeshBasicMaterial({map:texture,toneMapped:false});context.ownedMaterials.add(material);const uv=geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/(w-.013)+.5,uv.getY(i)/(h-.016)+.5);}const screen=mesh(geometry,material,[0,h/2,.029],body);screen.castShadow=false;}
  if(product)logo(product,w*.40,[0,h/2,.033],body);
  box([w*.28,.006,.006],m.black,[0,h-.012,.029],body,.002);const foot=box([w*.7,.012,.12],m.brass,[0,.006,-.014],g,.002);foot.name='level-device-foot';rod([0,.012,-.046],[0,.014+h*.35,-.018],.009,m.brass,g);return g;
 }
 function laptop(product,p,parent,draft=false){const g=group(product?.name||'prototype-laptop',p,parent);const w=.79,h=.48;
  box([w+.025,.025,.43],draft?m.brass:m.black,[0,.0125,.03],g,.008);const hinge=group('screen-hinge',[0,.0375,-.166],g);hinge.rotation.x=-.08;
  const hingeBar=cylinder(.010,.010,w*.86,draft?m.brass:m.iron,[0,.032,-.166],g);hingeBar.rotation.z=Math.PI/2;hingeBar.name='supported-laptop-hinge';
  const shell=roundedRect(w,h,.018);if(draft)shell.holes.push(new THREE.Path(roundedRect(w-.025,h-.025,.012).getPoints()));
  mesh(new THREE.ExtrudeGeometry(shell,{depth:.022,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),draft?m.brass:m.black,[0,h/2,0],hinge);
  if(!draft)mesh(new THREE.ShapeGeometry(roundedRect(w-.03,h-.04,.012)),m.screen,[0,h/2,.029],hinge);
  if(product)logo(product,.13,[0,h/2,.032],hinge);
  if(!draft){for(let row=0;row<4;row++)for(let col=0;col<12;col++)box([.049,.004,.033],m.iron,[-.327+col*.059,.0285,-.09+row*.043],g,.002);box([.18,.002,.105],m.iron,[0,.0265,.15],g,.004);}return g;
 }

 return {phone:({product=null,position=[0,0,0],width=.20,height=.38,parent=context.root,draft=false,display=null,caseMaterial=m.black})=>context.register(phone(product,position,width,height,parent,draft,display,caseMaterial),'phone'),laptop:({product=null,position=[0,0,0],parent=context.root,draft=false})=>context.register(laptop(product,position,parent,draft),'laptop')};
}
