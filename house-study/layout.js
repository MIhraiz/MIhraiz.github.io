// Metres. Collection geometry keeps its approved local coordinates.
// Reference images guide the finish; this plan governs connected architecture.
export const plan={
 floorY:.0355,groundY:-.4845,
 collection:{left:-3.45,right:4.04,back:-.77,front:6.0},
 vestibule:{left:-1.85,right:1.85,back:6.0,front:8.58,height:3.15},
 frontDoor:{x:0,z:8.58,width:1.62,springHeight:1.85},
 collectionPortal:{x:0,z:6,width:1.96,springHeight:2.28},
 mobile:{left:-3.32,right:1.165,back:-4.765,front:-.77,doorX:-2.1},
 basement:{floorY:-3.1645,left:-3.4,right:4.0,back:-.75,front:4.75,ceilingY:-.24,
  stair:{left:.05,right:4.54,back:-3.40,front:-.85,startX:1.35,endX:3.65,firstZ:-2.73,secondZ:-1.43,landingX:4.05,enclosureBack:-4.85,width:1.06,steps:10,flightDrop:1.60},doorX:.65},
 // Legacy upstairs clear-zone metadata; basement.stair governs the built descent.
 stairReservation:{min:[1.7,.0355,3.35],max:[4.04,4.05,5.9]},
 stepWidth:2.1,
 bridge:{z:15,length:3.8,width:1.45,leftPathStart:-11.3,rightPathEnd:-1.05},
};
export const journey=[
 {p:0,pos:[-8.8,4.4,23.5],look:[-.2,2.4,7.8]},
 // Outdoor travel is evaluated by camera-path.js as one continuous curve.
 {p:.28,pos:[0,1.68,11.4],look:[0,1.44,8.70]},
 {p:.35,pos:[0,1.70,9.80],look:[0,1.74,5.10]},
 {p:.43,pos:[0,1.70,7.40],look:[0,1.78,-.3]},
 {p:.51,pos:[0,1.70,6.85],look:[0,1.78,-.3]},
 {p:.65,pos:[0,1.70,5.15],look:[0,1.78,-.3]},
 {p:.8215,pos:[1.25,1.67,3.45],look:[1.96,1.85,-.20]},
 {p:.8425,pos:[1.25,1.67,3.45],look:[1.96,1.85,-.20]},
 {p:1,pos:[-.50,1.90,2.20],look:[-.52,2.38,-.30]},
 {p:1.015,pos:[-.50,1.90,2.20],look:[-.52,2.38,-.30]},
 {p:1.10,pos:[-1.70,1.72,.70],look:[-2.1,1.65,-1.4]},
 {p:1.16,pos:[-2.05,1.65,-1.10],look:[-2.90,1.62,-2.72]},
 {p:1.24,pos:[-.30,1.60,-2.70],look:[-2.94,1.58,-2.73]},
 {p:1.30,pos:[.15,1.60,-2.70],look:[-2.94,1.58,-2.73]},
 // Face north for a right-hand turn away from the west-facing mobile bench.
 {p:1.335,pos:[.24,1.60,-2.70],look:[.24,1.82,-4.84],orient:true},
 {p:1.365,pos:[.70,1.60,-2.73],look:[3.65,.05,-2.73],orient:true},
 {p:1.38,pos:[1.065,1.60,-2.73],look:[3.85,-.10,-2.73],orient:true},
 {p:1.40,pos:[1.53,1.45,-2.73],look:[4.0,-.12,-2.73],orient:true},
 {p:1.46,pos:[3.51,.10,-2.73],look:[4.03,-.15,-1.53],orient:true},
 {p:1.49,pos:[4.07,-.015,-2.08],look:[3.0,-.75,-1.43],orient:true},
 {p:1.525,pos:[3.43,-.22,-1.43],look:[.60,-1.60,-1.43],orient:true},
 {p:1.58,pos:[1.45,-1.55,-1.43],look:[.65,-1.60,.15],orient:true},
 {p:1.62,pos:[.68,-1.59,-1.18],look:[-.85,-1.65,3.65],orient:true},
 {p:1.643,pos:[.65,-1.59,-.45],look:[-.85,-1.73,3.98],orient:true},
 {p:1.67,pos:[1.20,-1.54,.25],look:[-.85,-1.75,3.90]},
 {p:1.74,pos:[-.85,-1.54,.90],look:[-.85,-1.73,3.98]},
 {p:1.755,pos:[-.85,-1.54,.90],look:[-.85,-1.73,3.98]},
 {p:1.90,pos:[.35,-1.58,2.10],look:[3.48,-1.70,2.10]},
];
