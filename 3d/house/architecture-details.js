import {architectureNotes as notes} from './workshop-content.js';

export function createArchitectureDetails(){
 const el=(tag,text,className)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(className)node.className=className;return node;};
 const root=el('div',null,'architecture-notes'),eyebrow=el('p','HOW WE BUILD','eyebrow'),title=el('h2',notes.title);title.id='detail-title';
 root.append(eyebrow,title,el('p',notes.motto,'architecture-motto'));
 for(const principle of notes.principles){const section=el('section',null,'project-decisions');section.append(el('h3',principle.title),el('p',principle.summary));const list=el('dl');for(const [label,description] of principle.details)list.append(el('dt',label),el('dd',description));section.append(list);root.append(section);}
 return root;
}
