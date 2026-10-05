export const chapters=[
 {id:'outside',progress:0,label:'The forest / A little cabin',kicker:'A SMALL HOME FOR BIG IDEAS',title:'Come on <em>inside.</em>',description:'I’m Mohammad. I build software, front to back.',action:'Enter the cabin',next:'welcome'},
 {id:'welcome',progress:.13,label:'At the door / Welcome',kicker:'BEFORE WE BEGIN',title:'A generalist. <br><em>On purpose.</em>',description:'A little about how I think, and why these rooms belong together.',action:'Read the framed story',detail:'about'},
 {id:'entry',progress:.23,label:'Downstairs / The collection',kicker:'01 / REAL PRODUCTS',title:'Out in <em>the world.</em>',description:'Recognizable products. The work behind them. Select a device to take a closer look.',action:'Explore the products',detail:'yard'},
 {id:'mobile',progress:.36,label:'Downstairs / The mobile studio',kicker:'02 / MOBILE ENGINEERING',title:'Shared <em>foundations.</em>',description:'A common core. Native experiences. Android & Kotlin Multiplatform.',action:'Read the mobile story',detail:'mobile'},
 {id:'freelance',progress:.49,label:'Downstairs / The workbench',kicker:'03 / COMPLETE PRODUCTS',title:'From idea <br>to <em>open for business.</em>',description:'The storefront, the admin, and the services behind both.',action:'Read the full-stack story',detail:'freelance'},
 {id:'stairs',progress:.615,label:'Around the tree / Upstairs',kicker:'A CHANGE OF PERSPECTIVE',title:'Just a little <em>higher.</em>',description:'Follow the stair around the old tree to the attic rooms.',action:'Continue upstairs',next:'backend'},
 {id:'backend',progress:.74,label:'Upstairs / The systems workshop',kicker:'04 / BACKEND & SYSTEM DESIGN',title:'Follow the <em>request.</em>',description:'From a client to authentication, services, events and storage. A small working model of the architecture.',action:'Read the backend story',detail:'backend'},
 {id:'games',progress:.87,label:'Upstairs / The play room',kicker:'05 / A LITTLE CURIOSITY',title:'Never stop <em>playing.</em>',description:'Unity, C#, and the joy of being a beginner again.',action:'Read the games story',detail:'games'},
 {id:'contact',progress:1,label:'Upstairs / By the hearth',kicker:'MAKE YOURSELF AT HOME',title:'Let’s build <em>something.</em>',description:'Pull up a chair. Every good project starts with a conversation.',action:'Get in touch',detail:'contact'},
];
// Compact 2×2 floor plan. Turns pass through the actual shared-wall openings.
const route=[
 [0,[6.5,3.2,20],[-1.9,2.75,3]],[.025,[6.5,3.2,20],[-1.9,2.75,3]],
 [.065,[-2,1.7,10],[-3,1.8,5]], [.095,[-3,1.6,6.5],[-4.8,1.9,3.5]],
 [.118,[-3.15,1.6,3.5],[-5.79,2.02,3.5]],[.143,[-3.15,1.6,3.5],[-5.79,2.02,3.5]],
 [.175,[-4.2,1.6,4.6],[-3,1.6,1]],
 [.218,[-2.7,1.68,4.6],[-2.57,1.5,.6]],[.242,[-2.7,1.68,4.6],[-2.57,1.5,.6]],
 [.275,[-1.4,1.6,3.5],[2.6,1.5,3]], [.30,[1.85,1.6,3.5],[5.08,1.4,3.25]],
 [.348,[2.55,1.6,3.25],[5.08,1.42,3.25]],[.372,[2.55,1.6,3.25],[5.08,1.42,3.25]],
 [.41,[3,1.6,.8],[3,1.6,-3]], [.435,[3,1.6,-.7],[4.2,1.4,-4]],
 [.478,[3,1.6,-1.3],[3,1.43,-4.65]],[.502,[3,1.6,-1.3],[3,1.43,-4.65]],
 [.54,[.55,1.6,-3],[-2,1.7,-3]],[.555,[-1.35,1.6,-3],[-1.45,1.8,-4]],
];
// A full turn in the northwest corner links the two floor levels.
for(let i=0;i<=30;i++){
 const u=i/30,a=Math.PI/2+u*Math.PI*2,r=1.65,y=1.6+u*3.5;
 const ahead=[-3+Math.sin(a+.65)*r,y+.1,-3+Math.cos(a+.65)*r];
 const turn=Math.max(0,Math.min(1,(u-.72)/.28)),blend=turn*turn*(3-2*turn);
 ahead[0]+=(1.2-ahead[0])*blend;ahead[2]+=(-3-ahead[2])*blend;
 route.push([.565+u*.10,[-3+Math.sin(a)*r,y,-3+Math.cos(a)*r],ahead]);
}
route.push([.686,[-.6,5.1,-3],[2,5,-3]],
 [.728,[1.8,5.1,-2.4],[4.1,4.4,-4.7]],[.752,[1.8,5.1,-2.4],[4.1,4.4,-4.7]],
 [.785,[3,5.1,-.7],[3,5.1,3]], [.81,[3,5.1,.8],[5.05,4.9,3.1]],
 [.858,[1.05,5.15,3.1],[5.05,4.85,3.1]],[.882,[1.05,5.15,3.1],[5.05,4.85,3.1]],
 [.92,[.8,5.1,3.5],[-3,5,4]], [.946,[-.8,5.1,3.5],[-4,5,5]],
 [.978,[-1.4,5.1,2.5],[-4.5,4.95,5.2]],[1,[-1.4,5.1,2.5],[-4.5,4.95,5.2]]);
export {route};
