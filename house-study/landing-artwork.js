// Original code-drawn prints for the hobby landing; no third-party artwork.
function artwork(kind){return (c,{x,y,width:w,height:h})=>{
 c.save();c.translate(x,y);c.strokeStyle='#354a3d';c.fillStyle='#354a3d';c.lineWidth=9;
 if(kind==='race'){
  c.beginPath();c.moveTo(w*.18,h*.76);c.bezierCurveTo(-w*.1,h*.40,w*.1,h*.04,w*.46,h*.13);c.bezierCurveTo(w*.87,-h*.04,w*1.03,h*.3,w*.80,h*.44);c.bezierCurveTo(w*.59,h*.55,w*.81,h*.90,w*.47,h*.84);c.closePath();c.stroke();
  for(let row=0;row<2;row++)for(let col=0;col<10;col++){c.fillStyle=(row+col)%2?'#354a3d':'#eee5d3';c.fillRect(w*.12+col*w*.076,h*.93+row*25,w*.076,25);}
  c.fillStyle='#a05236';c.fillRect(w*.40,h*.12,90,42);
 }else if(kind==='code'){
  c.fillStyle='#25392f';c.fillRect(0,h*.12,w,h*.66);c.fillStyle='#c8d6b0';c.font='60px monospace';['> build','> test','> learn','> repeat'].forEach((s,i)=>c.fillText(s,45,h*.29+i*86));
  c.fillStyle='#8b7251';c.font='bold 86px monospace';c.fillText('{ }',w*.34,h*.95);
 }else{
  const s=w*.25,gap=15,start=(w-(3*s+2*gap))/2,top=h*.12;c.font='bold 65px Arial';c.textAlign='center';c.textBaseline='middle';
  for(const [col,row,label] of [[1,0,'W'],[0,1,'A'],[1,1,'S'],[2,1,'D']]){const px=start+col*(s+gap),py=top+row*(s+gap);c.strokeRect(px,py,s,s);c.fillText(label,px+s/2,py+s/2);}
  c.beginPath();c.roundRect(w*.10,h*.68,w*.80,h*.21,45);c.stroke();c.fillRect(w*.22,h*.74,75,18);c.fillRect(w*.25,h*.70,18,75);for(const [dx,dy] of [[.72,.73],[.64,.79]]){c.beginPath();c.arc(w*dx,h*dy,17,0,Math.PI*2);c.fill();}
 }
 c.restore();
};}
export const landingPosters=[
 {eyebrow:'THE RACING CORNER',titleLines:['Race craft'],illustration:artwork('race'),footer:'PRECISION · PACE · CURIOSITY'},
 {eyebrow:'THE MAKING CORNER',titleLines:['Build. Learn.'],illustration:artwork('code'),footer:'SMALL IDEAS, WORKING THINGS'},
 {eyebrow:'THE GAMING CORNER',titleLines:['Press play'],illustration:artwork('play'),footer:'A LITTLE CURIOSITY'},
];
