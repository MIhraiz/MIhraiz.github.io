import {MathUtils} from 'three';

// Keep the approved bridge reach; carry the upstream water around a wooded bend.
export const streamLayout={zStart:-38,zEnd:44,width:1.74,bankInner:.84,bankOuter:1.55};
export function streamCenter(z){return -6.05+Math.sin(z*.29)*.80-13*MathUtils.smoothstep(-z,8,34);}
export function streamBankX(x,z,radius=.4){
 if(z>=-8)return x;
 const center=streamCenter(z),offset=x-center,clearance=streamLayout.bankOuter+radius+.30;
 return Math.abs(offset)<clearance?center+(offset<0?-clearance:clearance):x;
}
