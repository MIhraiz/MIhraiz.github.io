import * as THREE from 'three';
import { nameplate } from '../3d/display-details.js';
import harriIcon from '../3d/assets/harri-live.png';
import teamIcon from '../3d/assets/teamlive.png';
import hubIcon from '../3d/assets/teamhub.png';
import flashIcon from '../3d/assets/flashstore.png';
import barakaIcon from '../3d/assets/baraka.svg';

export const products=[
  {id:'harri-live',name:'Harri Live',icon:harriIcon,type:'phone',accent:'#048bdb',caption:'Shift scheduling',card:0},
  {id:'teamlive',name:'TeamLive',icon:teamIcon,type:'phone',accent:'#008bdd',caption:'Teams & communication',card:1},
  {id:'teamhub',name:'TeamHub',icon:hubIcon,type:'tablet',accent:'#2079b8',caption:'Time & attendance',card:2},
  {id:'flashstore',name:'FlashStore.ps',icon:flashIcon,type:'laptop',accent:'#e3b600',caption:'Digital products storefront',card:3},
  {id:'baraka',name:'Baraka PoS',icon:barakaIcon,type:'terminal',accent:'#fa752b',caption:'Point of sale',card:4},
];

export function buildProductDisplays(h){
  const {scene,box,cyl,group,board,clickable}=h;
  const loader=new THREE.TextureLoader();
  const readiness=[];
  function logo(product,size,pos,parent){
    const texture=loader.load(product.icon);texture.colorSpace=THREE.SRGBColorSpace;
    readiness.push(new Promise(resolve=>{if(texture.image)resolve();else{const check=setInterval(()=>{if(texture.image){clearInterval(check);resolve();}},100);setTimeout(()=>{clearInterval(check);resolve();},8000);}}));
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshBasicMaterial({map:texture,transparent:true}));plane.position.set(...pos);parent.add(plane);
  }
  function device(product,pos,scale=1,parent=scene){
    const g=group(pos,parent);g.scale.setScalar(scale);
    const mobile=['phone','tablet'].includes(product.type),w=product.type==='phone'?.74:1.42,ht=mobile?1.4:.95;
    box([w+.13,ht+.16,.14],'#27332f',[0,0,0],g);
    const screen=board('',w,ht,[0,0,.081],g,{bg:'#10191e',border:false});
    const cv=screen.material.map.image,ctx=cv.getContext('2d');
    const gradient=ctx.createLinearGradient(0,0,cv.width,cv.height);gradient.addColorStop(0,'#243139');gradient.addColorStop(1,'#090f12');ctx.fillStyle=gradient;ctx.fillRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#d5dedb';ctx.textAlign='center';ctx.font='42px sans-serif';ctx.fillText(product.name,512,cv.height*.76,890);
    ctx.font='27px sans-serif';ctx.fillStyle='#96a9a6';ctx.fillText(product.caption,512,cv.height*.86,890);
    screen.material.map.needsUpdate=true;
    logo(product,mobile?.34:.28,[0,ht*.09,.091],g);
    if(mobile){box([.2,.026,.018],'#0e1a17',[0,ht*.5+.035,.085],g);}
    else{
      box([w+.28,.065,.78],'#47534b',[0,-ht*.5-.11,.28],g);
      for(let j=0;j<4;j++)for(let i=0;i<11;i++)box([.085,.014,.055],'#27342f',[-.5+i*.1,-ht*.5-.073,.12+j*.095],g);
    }
    clickable(g,'product:'+product.id);return g;
  }
  // The lower shelf is deeper so the complete laptop bases remain supported.
  const display=group([3,0,.55]);
  box([4.65,3.6,.17],'#594631',[0,2,-.3],display);
  [-2.3,2.3].forEach(x=>box([.12,3.8,.85],'#95774e',[x,2,0],display));
  box([4.8,.16,1.72],'#a28557',[0,.42,.20],display);
  for(const y of [1.65,3.68])box([4.8,.13,1.05],'#a28557',[0,y,0],display);
  products.slice(0,3).forEach((p,i)=>{
    const x=-1.52+i*1.52;device(p,[x,2.63,.12],p.type==='tablet'?.68:.82,display);
    const bottom=2.63-.78*(p.type==='tablet'?.68:.82);box([.46,.035,.42],'#b59756',[x,1.735,.12],display);box([.07,bottom-1.75,.07],'#b59756',[x,(bottom+1.75)/2,.08],display);
    nameplate(h,p.name,1.25,[x,1.63,.537],display,'product:'+p.id,clickable);
  });
  products.slice(3,5).forEach((p,i)=>{
    const x=-1.17+i*2.3;device(p,[x,1.08,.2],.95,display);
    nameplate(h,p.name,1.64,[x,.40,1.072],display,'product:'+p.id,clickable);
  });
  nameplate(h,'In people’s hands',1.95,[0,3.66,.537],display);
  return {device,ready:Promise.all(readiness)};
}
