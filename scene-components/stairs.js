import * as THREE from 'three';
/** A supported, descending flight. Local +Z is the direction of travel. */
export function createStairFlight(context,{position=[0,0,0],rotationY=0,width=1.06,run=2.30,drop=1.60,steps=10,supportDrop=drop+.18,parent=context.root}){
 if(width<=0||run<=0||drop<=0||!Number.isInteger(steps)||steps<1)throw new Error('Stairs require positive dimensions and a whole step count.');
 const {group,box,rod}=context.geometry,m=context.materials,root=group('stone-stair-flight',position,parent);root.rotation.y=rotationY;
 const depth=run/steps,rise=drop/steps,bottom=-supportDrop;
 for(let i=0;i<steps;i++){const top=-(i+1)*rise,z=(i+.5)*depth,bodyHeight=top-.055-bottom;box([width,bodyHeight,depth],m.stone,[0,bottom+bodyHeight/2,z],root,0);box([width+.022,.055,depth+.012],m.stone,[0,top-.0275,z],root,.006);}
 for(const side of [-1,1]){const x=side*(width/2-.025);for(const i of [0,4,9]){const y=-(i+1)*rise,z=(i+.5)*depth;rod([x,y,z],[x,y+.82,z],.022,m.iron,root);}rod([x,-rise+.82,depth/2],[x,-drop+.82,run-depth/2],.028,m.darkWood,root);}
 root.userData.stairs={width,run,drop,steps};return context.register(root,'stair-flight');
}
