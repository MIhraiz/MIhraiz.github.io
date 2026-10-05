// Small engraved nameplates, attached to shelf fronts rather than floating signs.
export function nameplate({box,board},text,width,pos,parent,detail,clickable){
 const [x,y,z]=pos;
 const back=box([width,.19,.024],'#aa8c52',[x,y,z],parent);
 const face=board(text,width-.065,.135,[x,y,z+.013],parent,{bg:'#c6ad74',fg:'#3a392c',font:64,border:false});
 if(detail&&clickable){clickable(back,detail);clickable(face,detail);}
 return face;
}

export function buildPrototypeShelf(h){
 const {box,group,board,add,clickable,THREE}=h;
 // The widened room's east wall pier immediately beside the interior door. Its z footprint
 // is .16..1.84; the open doorway begins at z=1.95.
 const rack=group([1.04,0,1]);rack.rotation.y=-Math.PI/2;rack.name='prototype-wall-shelf';
 box([1.68,1.87,.07],'#735b3d',[0,1.97,-.04],rack);
 for(const x of [-.8,.8])box([.065,1.97,.38],'#93744b',[x,1.97,.06],rack);
 for(const y of [1.26,2.02]){
  box([1.68,.075,.46],'#ab8a56',[0,y,.11],rack);
  for(const x of [-.6,.6]){const bracket=box([.045,.24,.25],'#6b563a',[x,y-.14,.035],rack);}
 }
 board('TAKING SHAPE',1.22,.16,[0,2.82,.005],rack,{bg:'#735b3d',fg:'#ead7ac',font:86,border:false});
 ['Omailo','Onfinity'].forEach((name,i)=>{
  const x=i?.38:-.38;
  const model=group([x,2.30,.15],rack);
  add(new THREE.BoxGeometry(.26,.45,.055),'#ddc896',[0,0,0],model,{wireframe:true});
  board(i?'LINKS':'MAIL',.20,.25,[0,0,.03],model,{bg:'#6b765b',fg:'#efe0b8',font:120,border:false});
  clickable(model,'yard');
  nameplate(h,name,.66,[x,2.0,.353],rack,'yard',clickable);
 });
 const laptop=group([0,1.52,.10],rack);
 add(new THREE.BoxGeometry(.59,.34,.035),'#dfca98',[0,0,0],laptop,{wireframe:true});
 board('SHOP',.49,.26,[0,0,.023],laptop,{bg:'#6b765b',fg:'#efe0b8',font:125,border:false});
 box([.65,.027,.24],'#bb9e6c',[0,-.185,.10],laptop);clickable(laptop,'yard');
 nameplate(h,'M&B',.69,[0,1.24,.353],rack,'yard',clickable);
 return rack;
}

export function buildMobileStudio(h){
 const {THREE,box,group,add,cyl,ball,board,clickable,pipe}=h;
 const desk=group([5.08,0,3.25]);desk.rotation.y=-Math.PI/2;desk.name='mobile-workbench';
 box([4.2,.12,1.5],'#a58759',[0,.87,0],desk);
 for(const x of [-1.9,1.9])for(const z of [-.54,.54])box([.12,.70,.12],'#735537',[x,.48,z],desk);
 // Android: a small rounded robot, complete with antennae and articulated limbs.
 const robot=group([-1.02,.95,.02],desk);robot.name='android-figure';
 const green='#9cbe72';
 cyl(.27,.27,.46,green,[0,.5,0],robot);
 add(new THREE.SphereGeometry(.285,24,12,0,Math.PI*2,0,Math.PI/2),green,[0,.78,0],robot);
 for(const side of [-1,1]){
  cyl(.077,.077,.35,green,[side*.355,.5,0],robot);ball(.078,green,[side*.355,.68,0],robot);
  cyl(.078,.078,.23,green,[side*.14,.16,0],robot);ball(.078,green,[side*.14,.06,0],robot);
  pipe([[side*.14,.95,0],[side*.24,1.13,0]],green,.018,robot);
  ball(.029,'#273a2b',[side*.115,.9,.225],robot);
 }
 clickable(robot,'mobile');
 // A freestanding iOS device with a soft gradient display, at the same scale.
 const ios=group([1.02,1.5,.04],desk);ios.name='ios-device';
 box([.60,1.10,.09],'#e5e5d8',[0,0,0],ios);
 const screen=board('',.52,.96,[0,0,.05],ios,{bg:'#ced4df',border:false});
 const c=screen.material.map.image.getContext('2d'),cv=screen.material.map.image;
 const gradient=c.createLinearGradient(0,0,cv.width,cv.height);gradient.addColorStop(0,'#becddc');gradient.addColorStop(.5,'#ded2df');gradient.addColorStop(1,'#a7c4cf');c.fillStyle=gradient;c.fillRect(0,0,cv.width,cv.height);
 c.fillStyle='#384d66';c.textAlign='center';c.textBaseline='middle';c.font='170px sans-serif';c.fillText('iOS',512,cv.height*.35);
 for(let row=0;row<2;row++)for(let col=0;col<3;col++){c.fillStyle=['#fbfaf3','#bccdb9','#a1b9ce','#d2b7c4','#aec8ca','#d7d0bc'][row*3+col];c.beginPath();c.roundRect(150+col*255,cv.height*.58+row*240,190,190,42);c.fill();}
 screen.material.map.needsUpdate=true;
 box([.18,.025,.01],'#333d42',[0,.44,.06],ios);
 box([.2,.014,.01],'#faf9f3',[0,-.44,.06],ios);
 box([.3,.18,.22],'#b1b6af',[0,-.63,-.02],ios);clickable(ios,'mobile');
 // One shared core connects both platforms: Kotlin Multiplatform, not separate stacks.
 const core=group([0,1.09,.32],desk);
 box([.66,.21,.5],'#74618c',[0,0,0],core);
 board('KMP',.54,.17,[0,0,.257],core,{bg:'#74618c',fg:'#f1e5cf',font:120,border:false});clickable(core,'mobile');
 pipe([[-1.02,.955,.15],[-1.02,.955,.53],[0,.955,.53]],'#c7b27e',.02,desk);
 pipe([[1.02,.955,.15],[1.02,.955,.53],[0,.955,.53]],'#c7b27e',.02,desk);
 nameplate(h,'Android',1.03,[-1.02,.855,.773],desk,'mobile',clickable);
 nameplate(h,'iOS',1.03,[1.02,.855,.773],desk,'mobile',clickable);
 // A small notebook replaces the lantern; the room uses its ceiling/window light.
 box([.46,.055,.32],'#ddd1ad',[-1.55,.97,.4],desk);box([.018,.058,.32],'#927855',[-1.56,.97,.4],desk);
 return desk;
}

export function buildFullStackStudio(h,device,flashProduct){
 const {group,box,cyl,board,pipe,clickable}=h;
 const desk=group([3,0,-4.65]);desk.name='full-stack-workbench';
 box([4.2,.12,1.5],'#a58759',[0,.87,0],desk);
 for(const x of [-1.9,1.9])for(const z of [-.54,.54])box([.12,.70,.12],'#735537',[x,.48,z],desk);
 device(flashProduct,[-1.02,1.36,.02],.70,desk);
 const admin=group([1.02,1.46,0],desk);
 box([1.21,.82,.10],'#394942',[0,0,0],admin);
 const screen=board('',1.10,.70,[0,0,.056],admin,{bg:'#f1efe6',border:false});
 const cv=screen.material.map.image,c=cv.getContext('2d');
 c.fillStyle='#1b3a4b';c.fillRect(0,0,205,cv.height);c.fillStyle='#ecd067';c.font='bold 45px sans-serif';c.fillText('ADMIN',100,64);
 for(let i=0;i<4;i++){c.fillStyle=i===0?'#f1d36e':'#6b8994';c.fillRect(34,135+i*75,135,13);}
 c.fillStyle='#3c584f';c.textAlign='left';c.font='bold 42px sans-serif';c.fillText('Orders & inventory',249,75);
 for(let row=0;row<4;row++){const y=150+row*86;c.fillStyle=row%2?'#e6e7db':'#d9e0d4';c.fillRect(243,y,735,63);c.fillStyle='#6b8276';c.fillRect(266,y+24,190,12);c.fillStyle='#abb88d';c.fillRect(725,y+20,160,22);}
 screen.material.map.needsUpdate=true;
 box([.13,.16,.15],'#526358',[0,-.48,-.04],admin);box([.47,.045,.29],'#627369',[0,-.51,.04],admin);clickable(admin,'freelance');
 for(let i=0;i<3;i++)cyl(.16,.16,.10,'#91a996',[0,.98+i*.105,.24],desk);
 pipe([[-1.02,.955,.2],[-1.02,.955,.56],[0,.955,.56],[1.02,.955,.56],[1.02,.955,.18]],'#c7b27e',.02,desk);
 nameplate(h,'Client / FlashStore',1.63,[-1.04,.855,.773],desk,'freelance',clickable);
 nameplate(h,'Admin / operations',1.63,[1.04,.855,.773],desk,'freelance',clickable);
 const draft=group([3,2.3,-5.855]);
 box([1.6,.67,.045],'#937b50',[0,0,0],draft);
 board('M&B\nRetail & wholesale · in development',1.47,.54,[0,0,.026],draft,{bg:'#daceaf',fg:'#4d5c43',font:56,border:true});clickable(draft,'freelance');
 return desk;
}

export function buildGamingStudio(h){
 const {THREE,group,box,cyl,add,board,pipe,clickable}=h;
 const setup=group([5.05,3.5,3.1]);setup.rotation.y=-Math.PI/2;setup.name='gaming-setup';
 box([4.2,.12,1.35],'#6f6050',[0,.86,0],setup);
 for(const x of [-1.86,1.86])for(const z of [-.46,.46])box([.075,.69,.075],'#37403d',[x,.47,z],setup);
 // Two screens: a game viewport and a coding/editor view, both modeled on stands.
 for(let i=0;i<2;i++){
  const monitor=group([i?.77:-.77,1.37,-.1],setup);
  box([1.44,.83,.09],'#2b3336',[0,0,0],monitor);
  const screen=board('',1.32,.72,[0,0,.051],monitor,{bg:i?'#25323b':'#344d58',border:false});
  const cv=screen.material.map.image,c=cv.getContext('2d');
  if(i===0){
   const sky=c.createLinearGradient(0,0,0,cv.height);sky.addColorStop(0,'#3d5a74');sky.addColorStop(1,'#718983');c.fillStyle=sky;c.fillRect(0,0,cv.width,cv.height);
   c.fillStyle='#334e43';c.beginPath();c.moveTo(0,cv.height*.72);c.lineTo(220,170);c.lineTo(420,cv.height*.69);c.lineTo(695,120);c.lineTo(1024,cv.height*.75);c.lineTo(1024,cv.height);c.lineTo(0,cv.height);c.fill();
   c.fillStyle='#90b893';c.fillRect(0,cv.height*.83,1024,cv.height*.17);c.fillStyle='#efd3a0';c.fillRect(470,cv.height*.65,45,70);
   c.font='34px monospace';c.fillStyle='#f5eed6';c.textAlign='left';c.fillText('PLAY MODE',38,55);
   c.fillStyle='#c9bcec';[200,540,795].forEach((x,j)=>c.fillRect(x,cv.height*.66-j%2*55,100,18));
  }else{
   c.fillStyle='#18252d';c.fillRect(0,0,220,cv.height);c.fillStyle='#acb8c9';c.font='28px monospace';c.textAlign='left';c.fillText('C# / GAMEPLAY',256,55);
   const lines=['void Update() {','  ReadInput();','  MovePlayer();','  UpdateCamera();','}', '', ' // one frame at a time'];
   c.font='30px monospace';lines.forEach((line,j)=>{c.fillStyle=j===6?'#799b7b':j%2?'#c3b4db':'#92bfc5';c.fillText(line,258,118+j*47);});
   c.fillStyle='#6c8492';for(let j=0;j<6;j++)c.fillRect(25,90+j*51,145-j%3*20,13);
  }
  screen.material.map.needsUpdate=true;box([.09,.13,.08],'#3c4748',[0,-.36,-.01],monitor);box([.40,.035,.27],'#4a5451',[0,-.43,.06],monitor);clickable(monitor,'games');
 }
 box([1.66,.018,.40],'#34483f',[-.2,.933,.37],setup);
 box([1.05,.042,.31],'#293436',[-.33,.96,.37],setup);
 for(let r=0;r<4;r++)for(let col=0;col<13;col++)box([.057,.012,.046],r===0?'#92a7b9':'#697875',[-.79+col*.076,.987,.255+r*.071],setup);
 const mouse=add(new THREE.SphereGeometry(.095,12,8),'#778d92',[.57,.981,.37],setup);mouse.scale.set(.7,.4,1.2);
 // Tower under the desk, with three illuminated fan rings behind its front panel.
 const tower=group([1.58,.42,.02],setup);box([.55,.76,.83],'#293439',[0,0,0],tower);
 box([.45,.68,.012],'#394b52',[0,0,.424],tower);
 for(let i=0;i<3;i++){
  add(new THREE.TorusGeometry(.085,.014,7,24),i%2?'#ab9fcf':'#8bbabd',[0,-.22+i*.22,.44],tower,{emissive:i%2?'#8b79b0':'#72a9ab',emissiveIntensity:.55});
  cyl(.035,.035,.015,'#748b93',[0,-.22+i*.22,.45],tower).rotation.x=Math.PI/2;
 }
 clickable(tower,'games');
 // Chair sits pulled away to one side, leaving the monitor view and route clear.
 const chair=group([-1.10,0,1.42],setup);chair.rotation.y=-.25;chair.name='gaming-chair';
 cyl(.07,.10,.42,'#687875',[0,.38,0],chair);
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;pipe([[0,.2,0],[Math.sin(a)*.40,.16,Math.cos(a)*.40]],'#475550',.035,chair);const wheel=cyl(.065,.065,.06,'#303c39',[Math.sin(a)*.41,.14,Math.cos(a)*.41],chair);wheel.rotation.z=Math.PI/2;}
 box([.68,.14,.68],'#454456',[0,.67,0],chair);
 const back=box([.64,.96,.16],'#4c4a60',[0,1.20,.32],chair);back.rotation.x=-.08;
 for(const x of [-.27,.27]){box([.09,.91,.045],'#90839f',[x,1.2,.218],chair);box([.065,.86,.018],'#81758f',[x,1.2,.415],chair);box([.08,.08,.43],'#586369',[x*1.36,.9,-.02],chair);box([.045,.22,.045],'#606d6d',[x*1.36,.78,.02],chair);}
 box([.34,.16,.12],'#9b8cab',[0,1.5,.22],chair);
 box([.32,.13,.03],'#9b8cab',[0,1.5,.425],chair);
 clickable(chair,'games');
 // A small controller on the desk keeps the setup playful without dominating it.
 box([.32,.07,.16],'#a497b6',[-1.48,.97,.35],setup);for(const x of [-1.57,-1.39])cyl(.032,.032,.018,'#4c4961',[x,1.01,.35],setup);
 nameplate(h,'Play / build / repeat',1.43,[0,.85,.70],setup,'games',clickable);
 return setup;
}
