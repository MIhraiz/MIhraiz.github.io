import './tour.css';
import {rooms,products,createSceneOverlays} from './rooms.js';
import sourceHtml from '../index.html?raw';
import cvUrl from '../Mohammad Ihraiz CV.pdf?url';

const $=s=>document.querySelector(s);
const source=new DOMParser().parseFromString(sourceHtml,'text/html');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const caseIds=['mobile','freelance','backend','games'];
const cache=new Map();
let current=-1,desired=0,busy=false,live=null,motion=!reduced.matches,manualTarget=null,playing=false,playStart=0,playFrom=0,returnFocus,time=0,last=performance.now();
const pointer={x:0,y:0,tx:0,ty:0};
const clamp=v=>Math.max(0,Math.min(1,v));
const maxScroll=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);

for(const room of rooms){
 const b=document.createElement('button');b.dataset.room=room.id;b.innerHTML=`<span>${String(room.index+1).padStart(2,'0')}</span>${room.nav}`;b.addEventListener('click',()=>goTo(room.index));$('#room-nav').append(b);
}
function imageURL(room){return innerWidth>=900?room.image:room.preview;}
async function loadImage(url){
 if(cache.has(url))return cache.get(url);
 const promise=(async()=>{const img=new Image();img.decoding='async';img.src=url;await img.decode();return img;})();
 cache.set(url,promise);try{return await promise;}catch(error){cache.delete(url);throw error;}
}
function layout(layer){
 if(!layer)return;
 const portrait=innerWidth<700&&innerHeight>innerWidth;
 const overview=portrait&&layer.room.id==='backend';
 const w=Math.max(innerWidth,innerHeight*(overview ? .60 : 1)*16/9)*1.025,h=w*9/16;
 const focal=portrait&&layer.room.id==='products' ? .80 : overview ? .85 : layer.room.focal;
 const left=(innerWidth-w)*focal,top=overview?70:(innerHeight-h)*.49;
 layer.frame.classList.toggle('room-overview',overview);
 Object.assign(layer.plane.style,{width:`${w}px`,height:`${h}px`,left:`${left}px`,top:`${top}px`});
 layer.plane.style.setProperty('--art-scale',w/1672);
}
async function makeLayer(room){
 let img;
 try{img=await loadImage(imageURL(room));}catch(error){img=await loadImage(room.preview);}
 const frame=document.createElement('div');frame.className='shot-frame';frame.inert=true;
 const plane=document.createElement('div');plane.className='art-plane';
 img.className='room-image';img.alt=room.description;
 plane.append(img,createSceneOverlays(room,openDetails));frame.append(plane);
 const layer={frame,plane,img,room};layout(layer);return layer;
}
function updateCopy(room){
 document.body.dataset.room=room.id;document.body.dataset.sceneIndex=String(room.index);
 $('#room-kicker').textContent=`${String(room.index+1).padStart(2,'0')} / ${room.floor}`;
 $('#room-title').innerHTML=room.title;$('#room-description').textContent=room.text;
 $('#room-action').innerHTML=`${room.action} <span>↗</span>`;
 $('#floor-label').textContent=room.floor;$('#position-label').textContent=`${String(room.index+1).padStart(2,'0')} / ${String(rooms.length).padStart(2,'0')}`;
 $('#previous').disabled=room.index===0;$('#next').textContent=room.index===rooms.length-1?'↺':'→';$('#next').setAttribute('aria-label',room.index===rooms.length-1?'Return outside':'Next room');
 $('#room-nav').querySelectorAll('button[data-room]').forEach(b=>{if(b.dataset.room===room.id)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 const active=$(`#room-nav button[data-room="${room.id}"]`),nav=$('#room-nav');
 if(active)nav.scrollTo({left:active.offsetLeft-nav.offsetLeft-(nav.clientWidth-active.clientWidth)/2,behavior:motion?'smooth':'instant'});
}
async function requestRoom(index){
 desired=Math.max(0,Math.min(rooms.length-1,index));
 if(busy||desired===current)return;
 busy=true;const target=desired;$('#load-status').hidden=false;$('#load-status').textContent=current<0?'Opening the cabin…':`Opening ${rooms[target].nav.toLowerCase()}…`;
 let next;
 try{next=await makeLayer(rooms[target]);}
 catch(error){busy=false;console.error('Room artwork could not load',error);$('#load-status').textContent='This room could not load. Select another room to retry.';return;}
 if(target!==desired){busy=false;if(desired===current)$('#load-status').hidden=true;else requestRoom(desired);return;}
 const old=live;next.frame.style.zIndex='1';$('#stage').append(next.frame);
 $('#load-status').hidden=true;$('#room-copy').classList.add('changing');$('#room-action').disabled=true;document.body.dataset.transitioning='true';
 if(old){
  old.frame.inert=true;old.frame.style.zIndex='2';
  if(motion){
   // Full-room focus transition. The incoming frame is opaque underneath, so
   // there is no black flash, cut-out architecture, or perspective stretching.
   const outgoing=old.frame.animate([{opacity:1,filter:'blur(0px)'},{opacity:.48,filter:'blur(14px)',offset:.48},{opacity:0,filter:'blur(16px)'}],{duration:680,easing:'cubic-bezier(.25,.6,.2,1)',fill:'forwards'});
   const incoming=next.frame.animate([{filter:'blur(14px)'},{filter:'blur(0px)'}],{duration:680,easing:'cubic-bezier(.25,.6,.2,1)',fill:'forwards'});
   await Promise.allSettled([outgoing.finished,incoming.finished]);incoming.cancel();outgoing.cancel();
  }
  old.frame.remove();
 }
 live=next;current=target;next.frame.style.zIndex='2';next.frame.inert=false;
 updateCopy(rooms[current]);$('#room-copy').classList.remove('changing');$('#room-action').disabled=false;
 $('#poster').hidden=true;document.body.dataset.ready='true';document.body.dataset.transitioning='false';document.body.dataset.imageWidth=String(next.img.naturalWidth);
 busy=false;
 const nearby=new Set(rooms.filter(r=>Math.abs(r.index-current)<=1).map(imageURL));for(const key of cache.keys())if(!nearby.has(key))cache.delete(key);
 const nextRoom=rooms[current+1];if(nextRoom)loadImage(imageURL(nextRoom)).catch(()=>{});
 if(desired!==current)requestRoom(desired);
}
function stopPlayback(){playing=false;$('#play-icon').textContent='▷';$('#play-label').textContent='Play tour';$('#play').setAttribute('aria-label','Play the room tour');}
function goTo(index){
 stopPlayback();manualTarget=index;requestRoom(index);
 // The room animation supplies the visual transition. Native page movement
 // happens immediately so it cannot compete with it or visit intermediate rooms.
 window.scrollTo({top:index/(rooms.length-1)*maxScroll(),behavior:'instant'});
}
function readScroll(){
 const progress=clamp(scrollY/maxScroll());$('#progress').style.width=`${progress*100}%`;document.body.dataset.progress=progress.toFixed(4);
 if(manualTarget!==null){if(Math.abs(progress-manualTarget/(rooms.length-1))<.003)manualTarget=null;else return;}
 requestRoom(Math.round(progress*(rooms.length-1)));
}
addEventListener('scroll',readScroll,{passive:true});
addEventListener('resize',()=>{layout(live);readScroll();});
addEventListener('wheel',()=>{stopPlayback();manualTarget=null;},{passive:true});
addEventListener('touchstart',()=>{stopPlayback();manualTarget=null;},{passive:true});
addEventListener('keydown',e=>{
 if($('#details').open)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goTo(Math.max(0,Math.min(rooms.length-1,current+(e.key==='ArrowRight'?1:-1))));}
 else if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)){stopPlayback();manualTarget=null;}
});
$('#home').addEventListener('click',()=>goTo(0));
$('#previous').addEventListener('click',()=>goTo(Math.max(0,current-1)));
$('#next').addEventListener('click',()=>goTo(current===rooms.length-1?0:current+1));
$('#room-action').addEventListener('click',()=>{const room=rooms[current];if(room.next)goTo(rooms.findIndex(r=>r.id===room.next));else openDetails(room.detail);});
$('#play').addEventListener('click',()=>{
 if(playing){stopPlayback();return;}if(!motion)return;
 if(current===rooms.length-1){manualTarget=null;scrollTo({top:0,behavior:'instant'});requestRoom(0);}
 playFrom=clamp(scrollY/maxScroll());playStart=performance.now();playing=true;$('#play-icon').textContent='Ⅱ';$('#play-label').textContent='Pause tour';$('#play').setAttribute('aria-label','Pause the room tour');
});
function updateMotion(){document.body.classList.toggle('motion-off',!motion);$('#motion').textContent=motion?'Motion on':'Motion off';$('#motion').setAttribute('aria-pressed',String(motion));$('#play').disabled=!motion;if(!motion){stopPlayback();pointer.tx=pointer.ty=0;}}
$('#motion').addEventListener('click',()=>{motion=!motion;updateMotion();});reduced.addEventListener('change',e=>{motion=!e.matches;updateMotion();});updateMotion();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&motion){pointer.tx=e.clientX/innerWidth-.5;pointer.ty=e.clientY/innerHeight-.5;}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayback();});

function showDialog(content,kicker='THE STORY BEHIND THE ROOM'){
 stopPlayback();returnFocus=document.activeElement;$('#detail-content').replaceChildren(content);$('#detail-kicker').textContent=kicker;
 if(!$('#details').open)$('#details').showModal();$('#details').scrollTop=0;$('#close').focus({preventScroll:true});
}
function openDetails(id){
 if(!id)return;
 if(id.startsWith('product:')){
  const p=products.find(p=>p.id===id.slice(8));if(!p)return;const card=source.querySelectorAll('#yard .product')[p.card];
  const content=document.createElement('div');const logo=document.createElement('img');logo.className='product-logo';logo.src=p.icon;logo.alt=p.name+' logo';
  const title=document.createElement('h2');title.id='detail-title';title.textContent=p.name;
  const description=document.createElement('p');description.textContent=card.querySelector('.p-desc').textContent;
  const role=document.createElement('p');role.textContent=card.querySelector('.p-role').textContent;
  const stack=document.createElement('div');stack.className='study-stack';stack.textContent=card.querySelector('.p-tags').textContent;
  const link=document.createElement('a');link.href=card.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=p.card<3?'View on Google Play ↗':'Visit the website ↗';
  content.append(logo,title,description,role,stack,link);showDialog(content,'SHIPPED / PRODUCT DETAILS');return;
 }
 const node=source.querySelector(caseIds.includes(id)?`#study-${id} .study-inner`:`#${id} .content`);if(!node)return;
 const content=node.cloneNode(true);content.querySelectorAll('.close,.email-toast').forEach(e=>e.remove());
 content.querySelector('h2').id='detail-title';content.querySelectorAll('[id]').forEach(e=>{if(e.id!=='detail-title')e.removeAttribute('id');});
 if(id==='yard'){content.querySelector('.eyebrow').textContent='The collection';const label=content.querySelector('.ip-label');if(label?.firstChild)label.firstChild.textContent='Taking shape ';}
 content.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')?.toLowerCase().endsWith('.pdf'))a.href=cvUrl;if(a.target==='_blank')a.rel='noopener noreferrer';});
 showDialog(content);
}
$('.skip').addEventListener('click',e=>{e.preventDefault();openDetails('about');});
$('#close').addEventListener('click',()=>$('#details').close());
$('#details').addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
$('#details').addEventListener('click',e=>{if(e.target===$('#details')){const r=$('#details').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#details').close();}});
$('#index-open').addEventListener('click',()=>{
 const content=document.createElement('div');content.innerHTML='<h2 id="detail-title">Make yourself at home.</h2><p>Choose a room, or scroll to follow the tour.</p>';
 const grid=document.createElement('div');grid.className='room-grid';
 for(const room of rooms){const b=document.createElement('button');b.className='room-card';b.innerHTML=`<img src="${room.preview}" alt="" loading="lazy"><strong>${String(room.index+1).padStart(2,'0')} / ${room.nav}</strong><small>${room.floor}</small>`;b.addEventListener('click',()=>{$('#details').close();goTo(room.index);});grid.append(b);}content.append(grid);showDialog(content,'THE HOUSE / ROOM INDEX');
});
$('#art-info').addEventListener('click',()=>{
 const room=rooms[Math.max(0,current)],content=document.createElement('div');
 content.innerHTML=`<h2 id="detail-title">The room artwork.</h2><p class="resolution-note">Every master is 3840 × 2160 pixels. These are <strong>upscaled 4K images</strong>, generated at ${room.nativeResolution?.join(' × ')||'1672 × 941'} and enhanced with a neural super-resolution pass. They are not native 4K generations.</p><img class="art-preview" src="${room.preview}" alt="${room.nav}"><p>The complete room is kept intact. Gentle image movement and short focus transitions replace the earlier cut-out doorway projection. This is an illustrated cinematic room tour, not continuous video footage or a fully reconstructed 3D house.</p><p>Logos, readable screen content, and portfolio text are live overlays so they stay accurate.</p><p><a href="${room.image}" target="_blank" rel="noopener">Open this room’s full 4K artwork ↗</a></p><p><a href="../3d/">Open the original 3D prototype ↗</a></p>`;
 showDialog(content,'ARTWORK / RESOLUTION & FORMAT');
});
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.06);last=now;if(document.hidden)return;
 if(playing&&!$('#details').open){const p=Math.min(1,playFrom+(now-playStart)/54000);manualTarget=null;scrollTo({top:p*maxScroll(),behavior:'instant'});readScroll();if(p===1)stopPlayback();}
 const examining=live?.plane.matches(':has(button:hover), :has(button:focus-visible)');
 if(motion&&!$('#details').open&&!examining)time+=dt;
 pointer.x+=(pointer.tx-pointer.x)*(1-Math.exp(-dt*4));pointer.y+=(pointer.ty-pointer.y)*(1-Math.exp(-dt*4));
 if(live&&!examining)live.plane.style.transform=motion?`translate3d(${pointer.x*4+Math.sin(time*.09)*1.8}px,${pointer.y*3+Math.cos(time*.08)*1.2}px,0)`:'none';
}
requestAnimationFrame(animate);readScroll();requestRoom(desired);
