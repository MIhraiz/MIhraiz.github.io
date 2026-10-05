import manifest from './production/room-manifest.json';
import harri from '../3d/assets/harri-live.png';
import team from '../3d/assets/teamlive.png';
import hub from '../3d/assets/teamhub.png';
import flash from '../3d/assets/flashstore.png';
import baraka from '../3d/assets/baraka.svg';

const assets=import.meta.glob('./assets/production/*.webp',{eager:true,query:'?url',import:'default'});
const roomCopy={
 exterior:{nav:'Outside',title:'A little place<br>for <em>big ideas.</em>',text:'I’m Mohammad. Software engineer. Curious by nature.',action:'Step inside',next:'welcome',focal:.60},
 welcome:{nav:'Welcome',title:'A generalist.<br><em>On purpose.</em>',text:'The way I think is the thread connecting every room.',action:'Read my story',focal:.65},
 products:{nav:'Products',title:'Out in <em>the world.</em>',text:'Real products, real people, and the work behind them.',action:'Explore the products',focal:.74},
 mobile:{nav:'Mobile',title:'Shared <em>foundations.</em>',text:'Android, Kotlin Multiplatform, and native experiences.',action:'Read the mobile story',focal:.64},
 freelance:{nav:'Full-stack',title:'The whole thing.<br><em>Built here.</em>',text:'From the storefront to the services behind it.',action:'Read the full-stack story',focal:.65},
 stairs:{nav:'Upstairs',title:'A different <em>perspective.</em>',text:'There’s a little more to discover upstairs.',action:'Continue upstairs',next:'backend',focal:.53},
 backend:{nav:'Systems',title:'Everything <em>connected.</em>',text:'Small services, clear contracts, dependable systems.',action:'Read the backend story',focal:.68},
 games:{nav:'Games',title:'Never stop <em>playing.</em>',text:'Unity, C#, and the joy of learning something new.',action:'Read the games story',focal:.61},
 hearth:{nav:'Hearth',title:'Let’s build <em>something.</em>',text:'Pull up a chair. Every good project starts with a conversation.',action:'Get in touch',focal:.66},
};
export const rooms=manifest.rooms.map((room,index)=>({
 ...room,...roomCopy[room.id],index,
 image:assets[`./assets/production/${room.id}-4k.webp`],
 preview:assets[`./assets/production/${room.id}-preview.webp`],
}));
export const products=[
 {id:'harri-live',name:'Harri Live',icon:harri,card:0,x:1057,y:300,size:23},
 {id:'teamlive',name:'TeamLive',icon:team,card:1,x:1185,y:286,size:25},
 {id:'teamhub',name:'TeamHub',icon:hub,card:2,x:1332,y:275,size:33},
 {id:'flashstore',name:'FlashStore.ps',icon:flash,card:3,x:1092,y:459,size:37},
 {id:'baraka',name:'Baraka PoS',icon:baraka,card:4,x:1299,y:460,size:37},
];

function positioned(node,x,y,w,h){Object.assign(node.style,{left:`${x/1672*100}%`,top:`${y/941*100}%`,width:`${w/1672*100}%`,height:`${h/941*100}%`});return node;}
function screen(markup,x,y,w,h,label,open){
 const button=document.createElement('button');button.className='screen-overlay';button.innerHTML=markup;button.setAttribute('aria-label',label);button.addEventListener('click',open);return positioned(button,x,y,w,h);
}
const admin=`<svg viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" fill="#182b32"/><rect x="67" width="253" height="190" fill="#e8e9de"/><text x="12" y="26" fill="#d5bd78" font-size="12" font-family="sans-serif">ADMIN</text><g fill="#758f8c"><rect x="13" y="47" width="38" height="5"/><rect x="13" y="67" width="30" height="5"/><rect x="13" y="87" width="35" height="5"/></g><text x="85" y="27" fill="#37564e" font-size="11" font-family="sans-serif">Orders &amp; inventory</text><g fill="#c9d2c2"><rect x="85" y="48" width="218" height="23"/><rect x="85" y="80" width="218" height="23"/><rect x="85" y="112" width="218" height="23"/><rect x="85" y="144" width="218" height="23"/></g></svg>`;
const game=`<svg viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" fill="#355766"/><path d="M0 150 85 63 153 139 236 43 320 146V190H0Z" fill="#233f36"/><path d="M0 158H320V190H0Z" fill="#6e9274"/><g fill="#c7b98b"><rect x="62" y="135" width="55" height="7"/><rect x="177" y="115" width="55" height="7"/></g><rect class="pixel-player" x="145" y="142" width="10" height="16" fill="#edddb2"/><text x="14" y="23" font-family="monospace" font-size="10" fill="#eee6c9">PLAY MODE</text></svg>`;
const code=`<svg viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" fill="#172830"/><g fill="#7d9b9c"><rect x="12" y="40" width="45" height="4"/><rect x="12" y="54" width="38" height="4"/><rect x="12" y="68" width="41" height="4"/></g><g font-family="monospace" font-size="12"><text x="76" y="24" fill="#d2c799">C# / GAMEPLAY</text><text x="76" y="53" fill="#b7adcb">void Update() {</text><text x="90" y="77" fill="#a4c6c5">ReadInput();</text><text x="90" y="101" fill="#a4c6c5">MovePlayer();</text><text x="90" y="125" fill="#a4c6c5">UpdateCamera();</text><text x="76" y="149" fill="#b7adcb">}</text></g></svg>`;

export function createSceneOverlays(room,onDetail){
 const holder=document.createElement('div');holder.className='scene-overlays';
 if(room.id==='products'){
  for(const p of products){const b=document.createElement('button');b.className='screen-brand';b.setAttribute('aria-label',`Read about ${p.name}`);b.title=p.name;const img=document.createElement('img');img.src=p.icon;img.alt='';b.append(img);b.addEventListener('click',()=>onDetail('product:'+p.id));positioned(b,p.x-p.size/2,p.y-p.size/2,p.size,p.size);holder.append(b);}
 }
 if(room.id==='mobile')holder.append(screen('<span class="ios-mark">iOS</span>',1137,378,35,59,'Read about mobile engineering',()=>onDetail('mobile')));
 if(room.id==='freelance'){
  holder.append(screen(`<img class="screen-logo" src="${flash}" alt="">`,824,353,125,84,'Read about FlashStore',()=>onDetail('product:flashstore')));
  holder.append(screen(admin,1120,291,202,116,'Read the full-stack case study',()=>onDetail('freelance')));
 }
 if(room.id==='games'){
  holder.append(screen(game,801,281,184,110,'Read about game development',()=>onDetail('games')));
  holder.append(screen(code,997,277,179,115,'Read about game development',()=>onDetail('games')));
 }
 if(room.id==='welcome'){
  const certificate=`<svg viewBox="0 0 230 300" aria-hidden="true"><rect width="230" height="300" fill="#e4d2a7"/><rect x="11" y="11" width="208" height="278" fill="none" stroke="#a0844b"/><rect x="17" y="17" width="196" height="266" fill="none" stroke="#b1985b" stroke-width=".6"/><g text-anchor="middle" font-family="Georgia,serif" fill="#485137"><text x="115" y="67" font-size="17">MI</text><text x="115" y="112" font-size="11">A PERSONAL PHILOSOPHY</text><text x="115" y="158" font-size="25">A generalist,</text><text x="115" y="192" font-size="25" font-style="italic">on purpose.</text><text x="115" y="242" font-size="12" font-style="italic">Mohammad Ihraiz</text></g><circle cx="177" cy="262" r="11" fill="#925d45"/></svg>`;
  holder.append(screen(certificate,1040,195,119,137,'Read A generalist, on purpose',()=>onDetail('about')));
 }
 return holder;
}
