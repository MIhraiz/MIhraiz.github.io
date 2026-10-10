import * as THREE from 'three';
/** A supported, descending flight. Local +Z is the direction of travel. */
export function createStairFlight(context,{position=[0,0,0],rotationY=0,width=1.06,run=2.30,drop=1.60,steps=10,supportDrop=drop+.18,undersideThickness=null,treadMaterial=null,structureMaterial=null,omitLastTread=false,parent=context.root}){
 if(width<=0||run<=0||drop<=0||!Number.isInteger(steps)||steps<1)throw new Error('Stairs require positive dimensions and a whole step count.');
 if(undersideThickness!==null&&(!Number.isFinite(undersideThickness)||undersideThickness<=.055))throw new Error('Stair underside must be thicker than the tread cap.');
 const {group,box,rod}=context.geometry,m=context.materials,root=group('stone-stair-flight',position,parent);root.rotation.y=rotationY;
 const depth=run/steps,rise=drop/steps,bottom=-supportDrop;
 for(let i=0;i<steps;i++){if(omitLastTread&&i===steps-1)continue;const top=-(i+1)*rise,z=(i+.5)*depth,base=undersideThickness===null?bottom:top-undersideThickness,bodyHeight=top-.055-base;box([width,bodyHeight,depth],structureMaterial||m.stone,[0,base+bodyHeight/2,z],root,0);box([width+.022,.055,depth+.012],treadMaterial||m.stone,[0,top-.0275,z],root,.006);}
 for(const side of [-1,1]){const x=side*(width/2-.025);for(const i of [0,Math.floor((steps-1)/2),steps-1]){const y=-(i+1)*rise,z=(i+.5)*depth;rod([x,y,z],[x,y+.82,z],.022,m.iron,root);}rod([x,-rise+.82,depth/2],[x,-drop+.82,run-depth/2],.028,m.darkWood,root);}
 root.userData.stairs={width,run,drop,steps};return context.register(root,'stair-flight');
}
