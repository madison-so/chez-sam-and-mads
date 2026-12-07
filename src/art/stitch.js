/* Cross-stitch engine: motifs are drawn on a 100x100 canvas, sampled onto an N x N grid, then stitched as little Xs. */
export const P={rum:'#6b4440',brown:'#8a6048',latte:'#cfae92',white:'#fffaf2',terra:'#c47a45',gold:'#d9a952',butter:'#e8cf86',rose:'#c99690',berry:'#a8473d',blue:'#8ea4bf',sky:'#b8c8d8',sage:'#9aab78',moss:'#66744d',lilac:'#b5a2c6',grey:'#a39d92',ink:'#4a3a34'};
const PAL=Object.values(P).map(h=>[h,parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
const circ=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const ell=(g,x,y,rx,ry,a,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
const line=(g,pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))p.length>2?g.bezierCurveTo(...p):g.lineTo(...p);g.stroke()};
const poly=(g,pts,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);pts.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fill()};
const heart=(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.6,y-s*.1,x-s*.6,y-s*1.2,x,y-s*.35);g.bezierCurveTo(x+s*.6,y-s*1.2,x+s*1.6,y-s*.1,x,y+s*.9);g.fill()};
const ring=(g,x,y,c)=>{circ(g,x,y,3.4,c);g.globalCompositeOperation='destination-out';circ(g,x,y,1.3,'#000');g.globalCompositeOperation='source-over'};
const lamb=(g,x,y,f)=>{ell(g,x,y,5.5,3.8,0,P.white);[[-3,-1],[0,-2.4],[3,-1]].forEach(([dx,dy])=>circ(g,x+dx,y+dy,2.6,P.white));circ(g,x+5.6*f,y-1,1.9,P.ink);line(g,[[x-2.5,y+3],[x-2.5,y+5.2]],P.ink,1.4);line(g,[[x+2.5,y+3],[x+2.5,y+5.2]],P.ink,1.4)};
export const MOTIFS={
 house:{label:'our little house',draw:g=>{
  line(g,[[60,30],[56,18],[52,12]],P.sage,1.6);line(g,[[62,30],[66,16],[70,10]],P.sage,1.6);circ(g,52,11,3.6,P.lilac);circ(g,70,9,4,P.sky);
  g.fillStyle=P.rum;g.fillRect(57,26,8,14);poly(g,[[24,52],[44,32],[78,40],[78,52]],P.rum);
  g.fillStyle=P.latte;g.fillRect(28,52,48,26);poly(g,[[28,52],[44,36],[58,52]],P.latte);
  g.fillStyle=P.rum;g.fillRect(40,62,9,16);g.fillStyle=P.blue;g.fillRect(64,58,7,7);g.fillRect(40,44,3,5);g.fillRect(45,44,3,5);
  line(g,[[14,82],[86,82]],P.sage,1.8);lamb(g,18,72,-1);lamb(g,83,70,1);
  [[24,86],[70,86]].forEach(([x,y])=>{line(g,[[x,y],[x-2,y-4]],P.sage,1.3);line(g,[[x+2,y],[x+3,y-4]],P.sage,1.3)})}},
 perler:{label:'perler & pastries',draw:g=>{
  ell(g,50,74,30,6,0,P.sky);ell(g,50,73,24,4,0,P.white);
  const lob=[[188,4.5,7],[204,7,10],[224,9.5,13],[248,11,15],[270,12,17],[292,11,15],[316,9.5,13],[336,7,10],[352,4.5,7]];
  [...lob].sort((p,q)=>Math.abs(q[0]-270)-Math.abs(p[0]-270)).forEach(([a,w,l])=>{const r=a*Math.PI/180,dy=(a<200||a>340)?4:0,x=50+19*Math.cos(r),y=70+19*Math.sin(r)+dy;
   g.save();g.translate(x,y);g.rotate(r);g.fillStyle=P.terra;g.beginPath();g.ellipse(0,0,l,w,0,0,7);g.fill();g.fillStyle=P.gold;g.beginPath();g.ellipse(.6,-.4,l-1.5,w-1.6,0,0,7);g.fill();g.fillStyle=P.butter;g.beginPath();g.ellipse(l*.3,-w*.25,l*.35,w*.28,0,0,7);g.fill();g.restore()});
  ring(g,22,24,P.blue);ring(g,30,18,P.rose);ring(g,74,20,P.sage);ring(g,80,28,P.butter)}},
 mocktail:{label:'mocktails & magnets',draw:g=>{
  ell(g,50,84,22,4.5,0,P.sage);ell(g,50,83.5,16,2.6,0,P.butter);
  line(g,[[50,56],[50,80]],P.grey,2.4);ell(g,50,81,11,2.4,0,P.grey);
  g.fillStyle=P.grey;g.beginPath();g.moveTo(24,30);g.lineTo(76,30);g.bezierCurveTo(76,48,64,57,50,57);g.bezierCurveTo(36,57,24,48,24,30);g.fill();
  g.fillStyle=P.rose;g.beginPath();g.moveTo(27,34);g.lineTo(73,34);g.bezierCurveTo(72,47,62,54,50,54);g.bezierCurveTo(38,54,28,47,27,34);g.fill();
  circ(g,72,28,8,P.terra);circ(g,72,28,5.6,P.butter);line(g,[[72,22],[72,34]],P.terra,1.2);line(g,[[66,28],[78,28]],P.terra,1.2);
  ell(g,34,26,5,2.2,-.6,P.moss);ell(g,40,22,5,2.2,-1,P.sage);line(g,[[30,32],[42,18]],P.moss,1.4)}},
 mug:{label:'caffeine & coasters',draw:g=>{
  ell(g,48,80,32,8,0,P.moss);ell(g,48,79,25,5.5,0,P.sage);
  line(g,[[66,50],[78,50,79,66,64,68]],P.white,4.2);line(g,[[66,50],[78,50,79,66,64,68]],P.brown,1.6);
  g.fillStyle=P.brown;g.beginPath();g.moveTo(28,40);g.lineTo(68,40);g.lineTo(66,70);g.bezierCurveTo(65,76,61,78,56,78);g.lineTo(40,78);g.bezierCurveTo(35,78,31,76,30,70);g.closePath();g.fill();
  g.fillStyle=P.white;g.beginPath();g.moveTo(30.5,42);g.lineTo(65.5,42);g.lineTo(63.8,69.5);g.bezierCurveTo(63,74,60,76,56,76);g.lineTo(40,76);g.bezierCurveTo(36,76,33,74,32.2,69.5);g.closePath();g.fill();
  ell(g,48,41,19,4.5,0,P.brown);ell(g,48,41,16,3.2,0,P.latte);heart(g,48,41.4,3.2,P.white);
  [[40,34],[48,32],[56,34]].forEach(([x,y])=>line(g,[[x,y],[x-4,y-5,x+4,y-9,x,y-15]],P.grey,1.5))}},
 holly:{label:'the holly jolly hangout',draw:g=>{
  line(g,[[66,48],[79,48,80,66,64,68]],P.berry,4);
  g.fillStyle=P.berry;g.beginPath();g.moveTo(28,40);g.lineTo(68,40);g.lineTo(66,74);g.bezierCurveTo(65,79,61,80,56,80);g.lineTo(40,80);g.bezierCurveTo(35,80,31,79,30,74);g.closePath();g.fill();
  line(g,[[32,58],[36,54],[40,58],[44,54],[48,58],[52,54],[56,58],[60,54],[64,58]],P.white,1.6);
  [36,44,52,60].forEach(x=>circ(g,x,64,1,P.white));
  ell(g,48,41,19,4.5,0,P.rum);g.fillStyle=P.white;g.fillRect(38,34,7,6);g.fillRect(48,33,7,6);g.fillRect(44,37,6,5);
  const hl=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=P.moss;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(4,-6,8,-3);g.quadraticCurveTo(11,-7,14,-3);g.quadraticCurveTo(18,-6,20,0);g.quadraticCurveTo(18,6,14,3);g.quadraticCurveTo(11,7,8,3);g.quadraticCurveTo(4,6,0,0);g.fill();g.restore()};
  hl(16,30,-.5);hl(22,34,-1.6);circ(g,18,30,2.8,P.berry);circ(g,22,28,2.8,P.berry);circ(g,21,33,2.6,P.berry);
  [[80,22],[86,32],[74,14]].forEach(([x,y])=>{line(g,[[x-2.4,y],[x+2.4,y]],P.sky,1.2);line(g,[[x,y-2.4],[x,y+2.4]],P.sky,1.2)})}}
};
export const ORDER=['house','perler','mocktail','mug','holly'];

export function sample(key,n){
 const S=n*8,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.scale(S/100,S/100);MOTIFS[key].draw(g);
 const d=g.getImageData(0,0,S,S).data,out=[];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=((y*8+4)*S+(x*8+4))*4;if(d[i+3]<150)continue;
  let best=PAL[0],bd=1e9;for(const p of PAL){const dd=(p[1]-d[i])**2+(p[2]-d[i+1])**2+(p[3]-d[i+2])**2;if(dd<bd){bd=dd;best=p}}out.push({x,y,c:best[0]})}
 const rank=Object.fromEntries(PAL.map((p,i)=>[p[0],i]));
 out.sort((a,b)=>rank[a.c]-rank[b.c]||a.y-b.y||(a.y%2?b.x-a.x:a.x-b.x));return out;
}
export function fabric(W,cell,n){
 const f=document.createElement('canvas');f.width=f.height=W;const g=f.getContext('2d');
 const gr=g.createRadialGradient(W/2,W*.4,W*.1,W/2,W/2,W*.7);gr.addColorStop(0,'#fbf5ea');gr.addColorStop(1,'#ecdcc6');g.fillStyle=gr;g.fillRect(0,0,W,W);
 g.fillStyle='rgba(120,80,60,.16)';const r=Math.max(.8,cell*.09);
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){g.beginPath();g.arc(x*cell,y*cell,r,0,7);g.fill()}
 return f;
}
function shade(h,k){const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
export function stitch(g,s,cell,p,sc){
 const cx=(s.x+.5)*cell,cy=(s.y+.5)*cell,r=cell*.33*sc;if(r<=0)return;
 const legs=[[cx-r,cy+r,cx+r,cy-r],[cx-r,cy-r,cx+r,cy+r]];
 legs.forEach((L,k)=>{const q=Math.max(0,Math.min(1,p*2-k));if(!q)return;const ex=L[0]+(L[2]-L[0])*q,ey=L[1]+(L[3]-L[1])*q;
  g.lineCap='round';
  g.strokeStyle='rgba(70,40,30,.2)';g.lineWidth=cell*.27*sc;g.beginPath();g.moveTo(L[0]+cell*.06,L[1]+cell*.08);g.lineTo(ex+cell*.06,ey+cell*.08);g.stroke();
  g.strokeStyle=k?s.c:shade(s.c,.9);g.lineWidth=cell*.23*sc;g.beginPath();g.moveTo(L[0],L[1]);g.lineTo(ex,ey);g.stroke();
  g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=cell*.05*sc;g.beginPath();g.moveTo(L[0]-cell*.04,L[1]-cell*.04);g.lineTo(ex-cell*.04,ey-cell*.04);g.stroke()});
}
export function staticStitch(cv,key,n=36){
 const dpr=Math.min(devicePixelRatio||1,2),W=Math.round((cv.clientWidth||120)*dpr);cv.width=cv.height=W;const g=cv.getContext('2d'),cell=W/n;
 g.clearRect(0,0,W,W);sample(key,n).forEach(s=>stitch(g,s,cell,1,1));
}
