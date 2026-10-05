// A statement of approach requested by the user, not a product diagram.
export const architectureNotes={
 title:'Architecture & Design System',
 motto:'Clear structure. Consistent experience. Room to evolve.',
 principles:[
  {title:'Give every part a purpose',summary:'Keep responsibilities clear and boundaries easy to follow.',details:[
   ['Clear ownership','Put behaviour and decisions where they belong, so a change has an understandable place to start.'],
   ['Simple contracts','Make the connections between parts explicit. Prefer the simplest structure that serves the problem.'],
  ]},
  {title:'Speak one visual language',summary:'Make shared patterns feel familiar across the whole experience.',details:[
   ['Shared foundations','Use consistent decisions for typography, colour, spacing and interaction.'],
   ['Reuse with intention','Build reusable components around recurring needs, while leaving room for the content that makes each experience distinct.'],
   ['Design every state','Give loading, empty, error and success states the same care as the ideal path.'],
  ]},
  {title:'Build for people and change',summary:'Start simple, make the experience usable, and let the structure evolve.',details:[
   ['Accessible by design','Treat readable contrast, keyboard focus, clear labels and reduced motion as part of the foundation.'],
   ['Iterate with evidence','Check the real experience, learn from feedback, and improve the shared source when a problem repeats.'],
  ]},
 ],
};
export const architectureBoardContent={
 eyebrow:'HOW WE BUILD',titleLines:['Architecture &','Design System'],
 sections:[
  {heading:'CLEAR STRUCTURE',lines:['Give every part a purpose.','Keep boundaries easy to follow.']},
  {heading:'ONE VISUAL LANGUAGE',lines:['Reuse patterns with intention.','Make every state feel consistent.']},
  {heading:'ROOM TO EVOLVE',lines:['Start simple. Build with care.']},
 ],footer:'READ OUR APPROACH',
};
export const projectFolioPages=[
 {eyebrow:'01 / STRUCTURE',titleLines:['Architecture'],sections:[{heading:'MAKE IT UNDERSTANDABLE',lines:['Clear responsibilities','Explicit boundaries','Simple contracts']}],footer:'BUILD WITH INTENTION'},
 {eyebrow:'02 / EXPERIENCE',titleLines:['Design System'],sections:[{heading:'MAKE IT FEEL COHERENT',lines:['Shared foundations','Meaningful reuse','Every state considered']}],footer:'DESIGN WITH CARE'},
];
