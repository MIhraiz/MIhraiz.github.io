import * as THREE from 'three';

/** Quiet distant background: sky and rolling hills, with no added trees. */
export function createForestBackdrop(context,{position=[0,0,5],parent=context.root}={}){
 const root=context.geometry.group('distant-forest-background',position,parent);
 const own=material=>{context.ownedMaterials.add(material);return material;};
 const skyMaterial=own(new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{horizon:{value:new THREE.Color('#90b4d0')},zenith:{value:new THREE.Color('#3e6d98')}},vertexShader:'varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:`
  uniform vec3 horizon;uniform vec3 zenith;varying vec3 direction;
  void main(){vec3 d=normalize(direction);float h=smoothstep(-.12,.55,d.y);vec3 sky=mix(horizon,zenith,h);
   float cloud=sin(d.x*17.+d.z*9.)*.3+sin(d.x*31.-d.z*18.+d.y*8.)*.15+sin(d.z*48.+d.x*13.)*.08;
   sky=mix(sky,vec3(.78,.79,.76),smoothstep(.16,.45,cloud)*smoothstep(.05,.3,d.y)*.40);
   float glow=pow(max(dot(d,normalize(vec3(-.5,.32,.6))),0.),24.);sky+=vec3(.20,.14,.055)*glow;
   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));
 const dome=context.geometry.mesh(new THREE.SphereGeometry(150,48,24),skyMaterial,[0,0,0],root);dome.name='woodland-sky';dome.castShadow=false;dome.receiveShadow=false;dome.renderOrder=-10;
 const hillHeight=(angle,r)=>-1+Math.min(1,(r-27)/12)*(3.8+Math.sin(angle*3+.7)*1.4+Math.sin(angle*7)*.8)+Math.sin(r*.12+angle*3)*.6;
 const positions=[],colors=[],indices=[],radial=12,segments=180,color=new THREE.Color();
 for(let j=0;j<=radial;j++)for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,r=27+j*7;positions.push(Math.sin(a)*r,hillHeight(a,r),Math.cos(a)*r);color.setHSL(.25,.15,.18+(j/radial)*.07);colors.push(color.r,color.g,color.b);if(j<radial&&i<segments){const n=j*(segments+1)+i;indices.push(n,n+segments+1,n+1,n+1,n+segments+1,n+segments+2);}}
 const terrain=new THREE.BufferGeometry();terrain.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));terrain.setIndex(indices);terrain.computeVertexNormals();
 const ground=context.geometry.mesh(terrain,own(new THREE.MeshBasicMaterial({vertexColors:true,color:'#8d9c82'})),[0,0,0],root);ground.name='distant-woodland-hills';ground.castShadow=false;
 root.userData.background={layers:0,treeCount:0,skyRadius:150};return context.register(root,'forest-backdrop');
}
