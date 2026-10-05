import './style.css';
import {Vector2} from 'three';
import {createFilm} from './film.js';
import exterior from './assets/forest-arrival.webp';
import threshold from './assets/open-threshold.webp';
import closedDoor from './assets/closed-door-texture.webp';
import interior from './assets/entry-hall.webp';
import original from '../index.html?raw';

const $=s=>document.querySelector(s);
const images=[exterior,threshold,interior],stops=[0,.54,1];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const story=$('.story'),dialog=$('#details');
let progress=0,target=0,time=0,last=performance.now(),lastRender=0,motion=!reduce.matches,playing=false,playStart=0,playFrom=0,film=null,failed=false,returnFocus,copyState=-1;
const pointer=new Vector2(),pointerTarget=new Vector2();
const clamp=v=>Math.max(0,Math.min(1,v));
function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
function readScroll(){target=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));}
addEventListener('scroll',readScroll,{passive:true});addEventListener('resize',readScroll);
function stopPlayback(){playing=false;$('#play-icon').textContent='▷';$('#play-label').textContent='Play the sequence';$('#play').setAttribute('aria-label','Play the cinematic sequence');}
function goTo(p){stopPlayback();window.scrollTo({top:p*(document.documentElement.scrollHeight-innerHeight),behavior:motion?'smooth':'instant'});}
document.querySelectorAll('button[data-shot]').forEach(b=>b.addEventListener('click',()=>goTo(stops[Number(b.dataset.shot)])));
$('.brand').addEventListener('click',e=>{e.preventDefault();goTo(0);});
$('#replay').addEventListener('click',()=>goTo(0));
function startPlayback(){
 if(!motion||failed)return;
 if(progress>.98){scrollTo({top:0,behavior:'instant'});progress=target=0;}
 playStart=performance.now();playFrom=progress;playing=true;
 $('#play-icon').textContent='Ⅱ';$('#play-label').textContent='Pause';$('#play').setAttribute('aria-label','Pause the cinematic sequence');
}
$('#play').addEventListener('click',()=>{
 if(playing){stopPlayback();return;}
 startPlayback();
});
function updateMotion(){
 document.body.classList.toggle('motion-off',!motion);
 $('#motion').setAttribute('aria-pressed',String(motion));$('#motion').textContent=motion?'Motion on':'Motion off';
 $('#motion').title=motion?'Turn ambient motion off':'Turn ambient motion on';$('#play').disabled=!motion||failed;
 if(!motion){stopPlayback();pointerTarget.set(0,0);}
}
$('#motion').addEventListener('click',()=>{motion=!motion;updateMotion();});
reduce.addEventListener('change',e=>{motion=!e.matches;updateMotion();});updateMotion();
addEventListener('wheel',stopPlayback,{passive:true});addEventListener('touchstart',stopPlayback,{passive:true});
addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)||e.code==='Space'&&!['BUTTON','A'].includes(e.target.tagName))stopPlayback();});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&motion)pointerTarget.set(e.clientX/innerWidth-.5,.5-e.clientY/innerHeight);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayback();});
function showDialog(content){stopPlayback();returnFocus=document.activeElement;$('#detail-content').replaceChildren(content);dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true});}
$('#study-info').addEventListener('click',()=>{
 const content=document.createElement('div');
  content.innerHTML='<div class="eyebrow">A LOOK & MOTION STUDY</div><h2 id="detail-title">A quieter kind of arrival.</h2><p>This preview explores the atmosphere of a small woodland home: filtered sunlight, tactile materials, a warm threshold, and an intimate foyer.</p><p>It combines three art-directed images with a perspective camera and a hinged door. The wood panel rotates inward to reveal the recessed interior; the camera then passes through the doorway without a blackout or a scene cut.</p><p>This is an image-projection study with an animated door, not a rendered video or a fully modeled house. Scroll at your own pace, or play the short sequence.</p><p><a href="../3d/">Compare the previous 3D direction →</a></p>';
 showDialog(content);
});
function openAbout(){
 const doc=new DOMParser().parseFromString(original,'text/html'),content=doc.querySelector('#about .content').cloneNode(true);
 content.querySelector('h2').id='detail-title';showDialog(content);
}
$('.skip').addEventListener('click',e=>{e.preventDefault();openAbout();});
$('#story-action').addEventListener('click',()=>{
 if(progress<.90){if(motion&&!failed)startPlayback();else goTo(.54);return;}
 openAbout();
});
$('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function updateUI(p){
 const state=p<.34?0:p<.91?1:2;
 const copy=p>.91?2:0;
 if(copyState!==copy){
  copyState=copy;
  $('#eyebrow').textContent=copy===0?'SOMEWHERE BETWEEN CURIOSITY & CRAFT':'THE BEGINNING OF A HOUSE FULL OF STORIES';
  $('#story-title').innerHTML=copy===0?'A little place<br>for <em>big ideas.</em>':'Make yourself<br><em>at home.</em>';
  $('#story-description').textContent=copy===0?'I’m Mohammad. Come a little closer.':'A generalist, on purpose. A maker, at heart.';
  $('#story-action').innerHTML=copy===0?'Begin the journey <span>↓</span>':'Meet the maker <span>↗</span>';
 }
 const opacity=copy===0?1-smooth(.10,.25,p):smooth(.92,.98,p);
 story.style.opacity=String(opacity);story.style.transform=`translateY(${(1-opacity)*12}px)`;story.inert=opacity<.1;
 $('#scene-caption').textContent='The door opens. Come inside.';$('#scene-caption').style.opacity=String(smooth(.42,.47,p)*(1-smooth(.65,.72,p)));
 document.querySelectorAll('button[data-shot]').forEach((b,i)=>{if(i===state)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 $('#poster').alt=['A small cottage nestled into an ancient tree, with warm windows, ferns, a vegetable garden and a stone path.','An open arched oak doorway, framed by mossy stone and a glowing brass lantern, reveals a warm foyer.','Inside the cottage: a timber archway, patterned rug, books, plants, and a softly lit console table.'][state];
 $('#progress').style.width=`${p*100}%`;$('#percent').textContent=`${String(Math.round(p*100)).padStart(2,'0')} / 100`;
 $('#instruction').textContent=p>.96?'SCROLL BACK TO RETURN TO THE FOREST':'SCROLL SLOWLY TO STEP INSIDE';
 document.body.dataset.shot=String(state);document.body.dataset.progress=p.toFixed(4);
 if(failed&&$('#poster').dataset.shot!==String(state)){$('#poster').src=images[state];$('#poster').dataset.shot=String(state);}
}
function fail(error){
 console.error('Cinematic rendering unavailable:',error);failed=true;stopPlayback();updateMotion();$('#film').hidden=true;$('#loading').hidden=true;$('#render-fallback').hidden=false;
 document.body.dataset.ready='fallback';
}
try{film=await createFilm($('#film'),[exterior,closedDoor,interior]);document.body.classList.add('ready');$('#loading').hidden=true;document.body.dataset.ready='true';}
catch(error){fail(error);document.body.dataset.ready='fallback';}
$('#film').addEventListener('webglcontextlost',e=>{e.preventDefault();fail(new Error('WebGL context lost'));});
readScroll();updateUI(target);
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.06);last=now;
 if(document.hidden)return;
 if(playing&&!dialog.open){const p=Math.min(1,playFrom+(now-playStart)/22000);scrollTo({top:p*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'});target=p;if(p===1)stopPlayback();}
 if(!dialog.open)progress=motion?progress+(target-progress)*(1-Math.exp(-dt*13)):target;
 if(Math.abs(target-progress)<.00005)progress=target;
 if(motion&&!dialog.open)time+=dt;
 pointer.lerp(pointerTarget,1-Math.exp(-dt*5));updateUI(progress);
 if(film&&!failed&&now-lastRender>22){document.body.dataset.transitioning=String(film.render(progress,time,pointer,motion));lastRender=now;}
}
requestAnimationFrame(animate);
