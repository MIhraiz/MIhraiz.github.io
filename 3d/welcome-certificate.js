import * as THREE from 'three';

// Certificate-inspired personal statement: ornamental, without inventing an
// academic award, credential, institution, or signature from another person.
export function buildWelcomeCertificate({group,box,clickable}){
  const frame=group([-5.79,2.02,3.5]);frame.rotation.y=Math.PI/2;
  box([1.70,1.27,.085],'#4f3927',[0,0,0],frame);
  box([1.61,1.18,.035],'#b59756',[0,0,.047],frame);
  box([1.55,1.12,.022],'#715439',[0,0,.072],frame);
  box([1.49,1.06,.018],'#c8ad70',[0,0,.087],frame);
  const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=1080;
  const c=canvas.getContext('2d');
  const paper=c.createLinearGradient(0,0,1536,1080);paper.addColorStop(0,'#f4ead0');paper.addColorStop(.55,'#e9dcbb');paper.addColorStop(1,'#decea7');
  c.fillStyle=paper;c.fillRect(0,0,1536,1080);
  c.strokeStyle='#977842';c.lineWidth=3;c.strokeRect(55,55,1426,970);
  c.lineWidth=1;c.strokeRect(70,70,1396,940);c.strokeRect(91,91,1354,898);
  // Engraved corners and small flourishes give the border depth without clutter.
  for(const [x,y,angle] of [[105,105,0],[1431,105,Math.PI/2],[1431,975,Math.PI],[105,975,-Math.PI/2]]){
    c.save();c.translate(x,y);c.rotate(angle);c.lineWidth=2;
    c.beginPath();c.moveTo(0,90);c.lineTo(0,0);c.lineTo(90,0);c.stroke();
    for(let i=0;i<4;i++){c.beginPath();c.ellipse(14+i*13,14+i*13,17,6,Math.PI/4,0,Math.PI*2);c.stroke();}c.restore();
  }
  c.textAlign='center';c.textBaseline='middle';
  c.strokeStyle='#9b8049';c.lineWidth=2;
  c.beginPath();c.arc(768,198,49,0,Math.PI*2);c.stroke();
  c.fillStyle='#58634a';c.font='32px Georgia';c.fillText('MI',768,200);
  for(const side of [-1,1])for(let i=0;i<6;i++){
    const a=.3+i*.28,x=768+side*(65+Math.sin(a)*29),y=242-i*17;
    c.fillStyle='#8c965e';c.beginPath();c.ellipse(x,y,13,5,side*(.5+i*.12),0,Math.PI*2);c.fill();
  }
  c.fillStyle='#827146';c.font='25px Georgia';c.fillText('A  P E R S O N A L  P H I L O S O P H Y',768,303);
  c.fillStyle='#344333';c.font='96px Georgia';c.fillText('A generalist,',768,436);
  c.font='italic 103px Georgia';c.fillText('on purpose.',768,553);
  c.strokeStyle='#b59c60';c.beginPath();c.moveTo(430,644);c.lineTo(687,644);c.moveTo(849,644);c.lineTo(1106,644);c.stroke();
  c.save();c.translate(768,644);c.rotate(Math.PI/4);c.strokeRect(-9,-9,18,18);c.restore();
  c.fillStyle='#676b50';c.font='32px Georgia';c.fillText('Breadth compounds depth.',768,714);
  c.fillStyle='#4c533d';c.font='italic 45px Georgia';c.fillText('Mohammad Ihraiz',690,815);
  c.font='22px Georgia';c.fillStyle='#89784c';c.fillText('MOBILE   ·   SYSTEMS   ·   PRODUCTS',690,884);
  // A burgundy wax seal with ribbon tails; the initials are a personal mark.
  c.fillStyle='#8d6349';c.beginPath();c.moveTo(1177,889);c.lineTo(1168,957);c.lineTo(1200,939);c.lineTo(1230,958);c.lineTo(1236,888);c.fill();
  c.fillStyle='#895348';c.beginPath();for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?60:66;const x=1207+Math.cos(a)*r,y=860+Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.fill();
  c.strokeStyle='#c69474';c.lineWidth=2;c.beginPath();c.arc(1207,860,48,0,Math.PI*2);c.stroke();
  c.fillStyle='#ebc398';c.font='29px Georgia';c.fillText('MI',1207,860);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  const paperMesh=new THREE.Mesh(new THREE.PlaneGeometry(1.43,1.006),new THREE.MeshBasicMaterial({map:texture}));paperMesh.position.z=.099;frame.add(paperMesh);
  frame.name='welcome-certificate';
  clickable(frame,'about');
  return frame;
}
