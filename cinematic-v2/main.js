import './style.css';
import originalHtml from '../index.html?raw';
import cvUrl from '../Mohammad Ihraiz CV.pdf?url';
import { createWorld, chapters } from './world.js';
import { products } from '../3d/products.js';

const source = new DOMParser().parseFromString(originalHtml, 'text/html');
const rooms = ['mobile', 'backend', 'freelance', 'games'];
const dialog = document.querySelector('#details');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let activeStudy = 'mobile', currentChapter = chapters[0], returnFocus, world;
function openDetails(id) {
  if(id?.startsWith('product:')) {
    const product=products.find(p=>p.id===id.slice(8));
    if(!product)return;
    returnFocus=document.activeElement;
    const card=source.querySelectorAll('#yard .product')[product.card];
    const content=document.createElement('div');
    const logo=document.createElement('img');logo.src=product.icon;logo.alt=product.name+' logo';logo.className='product-detail-logo';
    const title=document.createElement('h2');title.id='detail-title';title.textContent=product.name;
    const summary=document.createElement('p');summary.textContent=card.querySelector('.p-desc').textContent;
    const role=document.createElement('p');role.textContent=card.querySelector('.p-role').textContent;
    const tech=document.createElement('div');tech.className='study-stack';tech.textContent=card.querySelector('.p-tags').textContent;
    const link=document.createElement('a');link.href=card.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=product.type==='phone'||product.type==='tablet'?'View on Google Play ↗':'Visit the website ↗';
    content.append(logo,title,summary,role,tech,link);
    document.querySelector('#detail-content').replaceChildren(content);
    document.querySelector('#detail-category').textContent='SHIPPED / '+product.caption.toUpperCase();
    document.querySelector('.dialog-bottom').hidden=true;
    if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.querySelector('#close').focus({preventScroll:true});return;
  }
  const node = source.querySelector(rooms.includes(id) ? `#study-${id} .study-inner` : `#${id} .content`);
  if (!node) return;
  activeStudy = id;
  if (!dialog.open) returnFocus = document.activeElement;
  const content = node.cloneNode(true);
  if(id === 'yard') {
    content.querySelector('.eyebrow').textContent = 'The collection';
    const label=content.querySelector('.ip-label');
    if(label?.firstChild) label.firstChild.textContent='On the workbench ';
  }
  content.querySelectorAll('.close,.email-toast').forEach(el => el.remove());
  content.querySelector('h2').id = 'detail-title';
  content.querySelectorAll('[id]').forEach(el => { if (el.id !== 'detail-title') el.removeAttribute('id'); });
  content.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href')?.toLowerCase().endsWith('.pdf')) a.href = cvUrl;
    if (a.target === '_blank') a.rel = 'noopener noreferrer';
  });
  document.querySelector('#detail-content').replaceChildren(content);
  document.querySelector('#detail-category').textContent = rooms.includes(id) ? 'A CLOSER LOOK / CASE STUDY' : 'THE PEOPLE & PRODUCTS BEHIND THE HOUSE';
  document.querySelector('.dialog-bottom').hidden = !rooms.includes(id);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('#close').focus({ preventScroll: true });
}
function goTo(id) {
  const chapter = chapters.find(c => c.id === id);
  if (chapter&&world) world.navigate(chapter.progress);
}
function updateChapter(chapter, progress, travelling) {
  document.querySelector('#progress-bar').style.width = `${progress * 100}%`;
  document.querySelector('#chapter-copy').classList.toggle('is-travelling', travelling);
  document.querySelector('#chapter-action').disabled=travelling;
  if (currentChapter.id === chapter.id && document.body.dataset.chapter) return;
  currentChapter = chapter;
  document.body.dataset.chapter = chapter.id;
  document.querySelector('#chapter-kicker').textContent = chapter.kicker;
  document.querySelector('#chapter-title').innerHTML = chapter.title;
  document.querySelector('#chapter-description').textContent = chapter.description;
  document.querySelector('#chapter-action').innerHTML = `${chapter.action} <span>${chapter.next ? '↓' : '↗'}</span>`;
  document.querySelector('#scene-state').textContent = chapter.label.toUpperCase();
  document.querySelectorAll('[data-go]').forEach(b => { if(b.dataset.go === chapter.id) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current'); });
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTo(b.dataset.go)));
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetails(b.dataset.open)));
document.querySelector('#chapter-action').addEventListener('click', () => {
  if(currentChapter.next) goTo(currentChapter.next);
  else openDetails(currentChapter.detail);
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => returnFocus?.focus({ preventScroll: true }));
document.querySelector('#previous').addEventListener('click', () => openDetails(rooms[(rooms.indexOf(activeStudy) + 3) % 4]));
document.querySelector('#next').addEventListener('click', () => openDetails(rooms[(rooms.indexOf(activeStudy) + 1) % 4]));
document.querySelector('#reset').addEventListener('click', () => goTo('outside'));
try {
  world = createWorld(document.querySelector('#viewport'), updateChapter, openDetails);
  document.querySelector('#motion').addEventListener('click', () => world.toggleMotion());
  document.querySelector('#explore').addEventListener('click', () => world.toggleExplore());
  document.querySelector('#quality').addEventListener('click', () => world.toggleQuality());
  document.querySelector('#map-toggle').addEventListener('click',()=>document.querySelector('#floorplan').classList.toggle('expanded'));
} catch (error) {
  document.querySelector('#loading').hidden=true;
  console.error('Unable to start the walkthrough:', error);
  document.querySelector('#fallback').hidden = false;
  document.querySelector('#scene-state').textContent = 'READING MODE';
}
