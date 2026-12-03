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
   box([.31,.025,.23],m.black,[x,.85,-.10],g,.005);rod([x,.86,-.195],[x,1.34,-.195],.020,m.iron,g);box([.86,.51,.048],m.black,[x,1.34,-.15],g,.008);
   const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=600;const c=canvas.getContext('2d');c.fillStyle='#162329';c.fillRect(0,0,1024,600);c.fillStyle='#90a898';c.font='22px monospace';c.fillText(i?'C# / GAMEPLAY STUDIES':'UNITY / LEARNING SCENE',36,45);
   if(i){c.font='27px monospace';['void Update()','{','    ReadInput();','    UpdateState();','    RenderFrame();','}'].forEach((line,j)=>{c.fillStyle=j===0?'#e4be81':'#b2c7bb';c.fillText(line,65,135+j*62);});}else{c.fillStyle='#304d43';c.fillRect(30,85,964,440);c.fillStyle='#adba91';for(const [x,y,w] of [[100,420,260],[390,330,160],[620,240,270]])c.fillRect(x,y,w,35);c.fillStyle='#d6a660';c.fillRect(230,330,45,85);c.fillStyle='#1c3028';c.fillRect(0,550,1024,50);c.fillStyle='#afc0b4';c.fillText('Study scene · not a released game',36,582);}
   const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;context.ownedTextures.add(t);const mat=new THREE.MeshBasicMaterial({map:t,toneMapped:false});context.ownedMaterials.add(mat);const screen=box([.812,.457,.005],m.black,[x,1.34,-.122],g,.002);screen.material=[m.black,m.black,m.black,m.black,mat,m.black];screens.push(screen);
  }
  box([.64,.025,.20],m.black,[0,.856,.17],g,.006);for(let r=0;r<4;r++)for(let k=0;k<13;k++)box([.038,.006,.03],m.iron,[-.282+k*.047,.874,.10+r*.039],g,.002);
  const mouse=mesh(new THREE.SphereGeometry(1,24,14),m.black,[.46,.868,.18],g);mouse.scale.set(.038,.018,.063);
  const pc=group('desktop-pc',[.84,.04,-.09],g);box([.27,.55,.47],m.iron,[0,.275,0],pc,.012);box([.236,.48,.008],m.black,[0,.285,.240],pc,.005);for(const y of [.15,.39]){mesh(new THREE.TorusGeometry(.068,.006,8,32),own('#72b5ac',{emissive:'#3b756f',emissiveIntensity:.35}),[0,y,.249],pc);cylinder(.017,.017,.01,m.black,[0,y,.25],pc).rotation.x=Math.PI/2;}
  return context.register(g,'workstation');
 }
 function fireplace({position=[0,0,0],width=1.70,parent=context.root}){
  const g=group('stone-fireplace',position,parent),stone=m.stone||m.plaster;
  box([width+.25,.12,.85],stone,[0,.06,.11],g,.015);box([width,.16,.55],m.beam,[0,1.38,0],g,.015);
  for(const side of [-1,1])box([.25,1.17,.45],stone,[side*(width/2-.125),.705,0],g,.020);
  const soot=own('#171611',{roughness:1,metalness:0});box([width-.5,1.08,.06],soot,[0,.67,-.16],g,0);box([width-.5,.18,.42],stone,[0,1.22,0],g,.010);
  for(let row=0;row<4;row++)for(const side of [-1,1])box([.24,.255,.014],stone,[side*(width/2-.125),.26+row*.28,.233],g,.008);
  // Crossed logs on a bed of coals; flames are layered in depth, not one cut-out.
  const coal=own('#1d1410',{roughness:1,emissive:'#ff4a0c',emissiveIntensity:1.1}),ash=own('#4b443a',{roughness:1,metalness:0});
  box([width-.62,.03,.36],ash,[0,.135,.05],g,.004);
  let seed=417;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  for(let i=0;i<34;i++){const r=.022+rnd()*.03,ember=mesh(new THREE.IcosahedronGeometry(r,0),i%3?coal:ash,[(rnd()-.5)*.80,.15+rnd()*.03,.05+(rnd()-.5)*.28],g);ember.rotation.set(rnd()*3,rnd()*3,rnd()*3);ember.castShadow=false;}
  rod([-.40,.20,.17],[.40,.22,.14],.062,m.darkWood,g);rod([-.36,.20,-.03],[.38,.21,-.05],.058,m.darkWood,g);rod([-.28,.27,.15],[.20,.33,-.06],.052,m.darkWood,g);rod([.30,.27,.14],[-.14,.35,-.06],.048,m.darkWood,g);
  const vertexShader='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const fragmentShader=`varying vec2 vUv;uniform float time,phase;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
   float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}
   void main(){float x=vUv.x-.5,y=vUv.y;
    vec2 q=vec2(vUv.x*3.4+phase,y*2.1-time*1.15+phase*3.);
    float lick=fbm(q),fine=fbm(q*2.6+vec2(0.,-time*.9));
    x+=(lick-.5)*.34*y;
    float tongues=.34+.30*fbm(vec2(vUv.x*5.+phase*2.,time*.45+phase));
    float body=1.-abs(x)/(.46*pow(max(0.,1.-y*.80),.75)+.001);
    float heat=body*1.15+tongues-y*1.28+(lick-.5)*.85+(fine-.5)*.35;
    float a=smoothstep(.18,.62,heat)*smoothstep(0.,.05,y)*(1.-smoothstep(.86,1.,y))*smoothstep(.5,.40,abs(vUv.x-.5));
    vec3 col=mix(vec3(.72,.07,.01),vec3(1.,.36,.03),smoothstep(.25,.70,heat));
    col=mix(col,vec3(1.,.74,.22),smoothstep(.65,1.15,heat));col=mix(col,vec3(1.,.95,.72),smoothstep(1.05,1.6,heat));
    gl_FragColor=vec4(col,a*.80);}`;
  const flames=[[0,.04,.84,.86,0,.0],[-.16,.13,.60,.62,.22,3.7],[.17,.11,.58,.66,-.20,8.1],[.02,.20,.46,.46,0,13.3]].map(([x,z,w,h,yaw,phase],i)=>{
   const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:i?THREE.AdditiveBlending:THREE.NormalBlending,uniforms:{time:{value:0},phase:{value:phase}},vertexShader,fragmentShader});context.ownedMaterials.add(material);
   const flame=mesh(new THREE.PlaneGeometry(w,h),material,[x,.19+h/2,z],g);flame.rotation.y=yaw;flame.castShadow=false;flame.renderOrder=2+i;flame.userData.dynamic=true;return material;});
  const sparkGeo=new THREE.BufferGeometry(),count=16,base=Array.from({length:count},()=>[rnd(),rnd(),rnd()]);sparkGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(count*3),3));context.ownedGeometry.add(sparkGeo);
  const sparkMaterial=new THREE.PointsMaterial({color:'#ffb347',size:.011,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending});context.ownedMaterials.add(sparkMaterial);
  const sparks=new THREE.Points(sparkGeo,sparkMaterial);sparks.frustumCulled=false;sparks.name='hearth-sparks';g.add(sparks);
  const light=new THREE.PointLight('#ffa858',7,6,2);light.position.set(0,.60,.50);g.add(light);
  function animate(t){for(const f of flames)f.uniforms.time.value=t;
   const p=sparkGeo.attributes.position;base.forEach(([a,b,d],i)=>{const life=(b+t*(.16+d*.16))%1;p.setXYZ(i,(a-.5)*.55+Math.sin(life*9+a*20)*.045,.28+life*.75,.06+(d-.5)*.2);});p.needsUpdate=true;
   const flicker=Math.sin(t*7.3)*.5+Math.sin(t*12.7+1.3)*.3+Math.sin(t*3.1+.4)*.6;light.intensity=7+flicker*.75;light.position.x=Math.sin(t*5.1)*.03;coal.emissiveIntensity=1.1+.22*Math.sin(t*1.7);}
  animate(0);
  context.register(g,'fireplace');return {root:g,update:animate};
 }
 return {gamingChair,workstation,fireplace};
}
