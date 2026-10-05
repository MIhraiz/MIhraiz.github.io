import * as THREE from 'three';
export function createLeisure(context){
 const {group,box,mesh,rod,cylinder,tube}=context.geometry,m=context.materials;
 const own=(color,extra={})=>{const mat=new THREE.MeshStandardMaterial({color,roughness:.75,...extra});context.ownedMaterials.add(mat);return mat;};
 function gamingChair({position=[0,0,0],rotationY=0,parent=context.root}){
  const g=group('ergonomic-gaming-chair',position,parent);g.rotation.y=rotationY;const cloth=own('#51485a'),dark=own('#282e2c');
  cylinder(.027,.035,.38,m.iron,[0,.27,0],g);for(let i=0;i<5;i++){const a=i*Math.PI*2/5,x=Math.sin(a)*.30,z=Math.cos(a)*.30;rod([0,.12,0],[x,.06,z],.018,m.iron,g);const wheel=cylinder(.033,.033,.035,m.black,[x,.035,z],g);wheel.rotation.z=Math.PI/2;}
  box([.48,.10,.48],cloth,[0,.48,0],g,.035);const back=group('upholstered-chair-back',[0,.52,-.19],g);back.rotation.x=-.08;box([.47,.68,.11],dark,[0,.33,0],back,.045);box([.31,.54,.025],cloth,[0,.36,.068],back,.025);box([.29,.12,.06],cloth,[0,.61,.10],back,.020);box([.31,.11,.08],cloth,[0,.12,.10],back,.025);
  for(const x of [-.30,.30]){rod([x,.46,-.08],[x,.66,-.08],.018,m.iron,g);box([.075,.05,.28],dark,[x,.67,.015],g,.017);}return context.register(g,'gaming-chair');
 }
 function workstation({position=[0,0,0],rotationY=0,parent=context.root}){
  const g=group('dual-screen-workstation',position,parent);g.rotation.y=rotationY;
  box([2.35,.10,.70],m.crown,[0,.79,0],g,.012);for(const x of [-1.02,1.02])for(const z of [-.25,.25])rod([x,0,z],[x,.74,z],.035,m.darkWood,g);
  const screens=[];for(const [i,x] of [[0,-.46],[1,.46]]){
   box([.31,.025,.23],m.black,[x,.85,-.10],g,.005);rod([x,.86,-.13],[x,1.13,-.13],.020,m.iron,g);box([.86,.51,.048],m.black,[x,1.34,-.15],g,.008);
   const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=600;const c=canvas.getContext('2d');c.fillStyle='#162329';c.fillRect(0,0,1024,600);c.fillStyle='#90a898';c.font='22px monospace';c.fillText(i?'C# / GAMEPLAY STUDIES':'UNITY / LEARNING SCENE',36,45);
   if(i){c.font='27px monospace';['void Update()','{','    ReadInput();','    UpdateState();','    RenderFrame();','}'].forEach((line,j)=>{c.fillStyle=j===0?'#e4be81':'#b2c7bb';c.fillText(line,65,135+j*62);});}else{c.fillStyle='#304d43';c.fillRect(30,85,964,440);c.fillStyle='#adba91';for(const [x,y,w] of [[100,420,260],[390,330,160],[620,240,270]])c.fillRect(x,y,w,35);c.fillStyle='#d6a660';c.fillRect(230,330,45,85);c.fillStyle='#1c3028';c.fillRect(0,550,1024,50);c.fillStyle='#afc0b4';c.fillText('Study scene · not a released game',36,582);}
   const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;context.ownedTextures.add(t);const mat=new THREE.MeshBasicMaterial({map:t,toneMapped:false});context.ownedMaterials.add(mat);const screen=box([.812,.457,.005],m.black,[x,1.34,-.122],g,.002);screen.material=[m.black,m.black,m.black,m.black,mat,m.black];screens.push(screen);
  }
  box([.64,.025,.20],m.black,[-.10,.856,.17],g,.006);for(let r=0;r<4;r++)for(let k=0;k<13;k++)box([.038,.006,.03],m.iron,[-.385+k*.047,.874,.10+r*.039],g,.002);
  const mouse=mesh(new THREE.SphereGeometry(1,24,14),m.black,[.50,.868,.18],g);mouse.scale.set(.038,.018,.063);
  const pc=group('desktop-pc',[.84,.04,-.09],g);box([.27,.55,.47],m.iron,[0,.275,0],pc,.012);box([.236,.48,.008],m.black,[0,.285,.240],pc,.005);for(const y of [.15,.39]){mesh(new THREE.TorusGeometry(.068,.006,8,32),own('#72b5ac',{emissive:'#3b756f',emissiveIntensity:.35}),[0,y,.249],pc);cylinder(.017,.017,.01,m.black,[0,y,.25],pc).rotation.x=Math.PI/2;}
  return context.register(g,'workstation');
 }
 function fireplace({position=[0,0,0],width=1.70,parent=context.root}){
  const g=group('stone-fireplace',position,parent),stone=m.stone||m.plaster;
  box([width+.25,.12,.85],stone,[0,.06,.11],g,.015);box([width,.16,.55],m.beam,[0,1.38,0],g,.015);
  for(const side of [-1,1])box([.25,1.17,.45],stone,[side*(width/2-.125),.705,0],g,.020);
  const soot=own('#171611',{roughness:1,metalness:0});box([width-.5,1.08,.06],soot,[0,.67,-.16],g,0);box([width-.5,.18,.42],stone,[0,1.22,0],g,.010);
  for(let row=0;row<4;row++)for(const side of [-1,1])box([.24,.255,.014],stone,[side*(width/2-.125),.26+row*.28,.233],g,.008);
  for(const z of [.04,.22])rod([-.40,.22,z],[.40,.24,z+.025],.075,m.darkWood,g);
  const fireMaterial=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{time:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 vUv;uniform float time;void main(){float y=vUv.y;float centre=.5+.06*sin(y*12.-time*2.3)+.025*sin(y*29.+time*1.7);float width=.42*pow(1.-y,.72);float tongues=.045*sin(vUv.x*29.+y*12.+time*3.);float a=(1.-smoothstep(width-.08,width+.015,abs(vUv.x-centre)+tongues))*smoothstep(0.,.06,y)*(1.-smoothstep(.78,1.,y));vec3 col=mix(vec3(1.,.67,.12),vec3(.96,.18,.015),smoothstep(.08,.86,y));gl_FragColor=vec4(col,a*.88);}`});context.ownedMaterials.add(fireMaterial);
  const flame=mesh(new THREE.PlaneGeometry(.92,.89),fireMaterial,[0,.64,.16],g);flame.castShadow=false;
  const light=new THREE.PointLight('#ffbc70',5,5,2);light.position.set(0,.65,.5);g.add(light);
  context.register(g,'fireplace');return {root:g,update(t){fireMaterial.uniforms.time.value=t;light.intensity=5+.25*Math.sin(t*2.1);}};
 }
 return {gamingChair,workstation,fireplace};
}
