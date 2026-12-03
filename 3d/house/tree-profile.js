import {MathUtils} from 'three';
const treeCenter={x:.3,z:2.7};
const G=-.4845;
function rayExit(angle,rect){const dx=Math.sin(angle),dz=Math.cos(angle);let lo=0,hi=Infinity;for(const [origin,d,min,max] of [[treeCenter.x,dx,rect[0],rect[1]],[treeCenter.z,dz,rect[2],rect[3]]]){if(Math.abs(d)<1e-8){if(origin<min||origin>max)return 0;continue;}const a=(min-origin)/d,b=(max-origin)/d;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}return hi>=lo?hi:0;}
export function treeRadiusAt(angle,y){
 const worldY=G+y,nominal=4.9-2*MathUtils.smoothstep(y,0,8)-1.3*MathUtils.smoothstep(y,8,18);
 const main=rayExit(angle,[-3.65,4.28,-.95,6.22]),nook=Math.max(rayExit(angle,[-3.56,1.40,-4.95,-.5]),rayExit(angle,[1.16,4.72,-5.03,-.66])),entry=rayExit(angle,[-1.96,1.96,6,8.69]);
 const bay=rayExit(angle,[-5.02,-2.6,-2.02,5.57]);
 const r=Math.max(nominal,MathUtils.lerp(nominal,bay+.14,1-MathUtils.smoothstep(worldY,7.95,9.3)),MathUtils.lerp(nominal,main+.14,1-MathUtils.smoothstep(worldY,7.95,10)),MathUtils.lerp(nominal,nook+.14,1-MathUtils.smoothstep(worldY,7.95,9.3)),MathUtils.lerp(nominal,entry+.08,1-MathUtils.smoothstep(worldY,3.18,5.65)));
 return r+.035*Math.sin(angle*13+y*.55)+.035*Math.sin(angle*27-y*.4);
}
