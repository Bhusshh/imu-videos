// ================= Reel Studio scene library =================
const W=1080,H=1920;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,x)=>a+(b-a)*x;
const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},eout=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const back=x=>{x=clamp(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const elastic=x=>{x=clamp(x);if(x===0||x===1)return x;return Math.pow(2,-10*x)*Math.sin((x*10-.75)*(2*Math.PI)/3)+1};
function K(t,keys,ease=eio){if(t<=keys[0][0])return keys[0][1];for(let i=0;i<keys.length-1;i++){const[a,va]=keys[i],[b,vb]=keys[i+1];if(t<b){const p=ease((t-a)/Math.max(1e-6,b-a));if(typeof va==='number')return lerp(va,vb,p);const o={};for(const k in va)o[k]=lerp(va[k],vb[k],p);return o}}return keys[keys.length-1][1]}
function rnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const COL={red:'#EF4444',green:'#22C55E',saff:'#FFB020',blue:'#3B82F6',purple:'#A855F7',white:'#ffffff',muted:'#94a3b8',cyan:'#22d3ee',pink:'#ec4899',amber:'#f59e0b'};
const C=k=>COL[k]||k;
const font=(sz,w=800)=>`${w} ${sz}px Mukta`;
function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fitSize(c,s,sz,maxW,w=800){c.font=font(sz,w);const m=c.measureText(s).width;return m>maxW?sz*maxW/m:sz}
function txt(c,s,x,y,sz,col,{w=800,align='center',stroke=0,sc='#000',shadow=0,alpha=1,scale=1,rot=0,maxW=0}={}){
  if(alpha<=0.01||scale<=0.01||s==null)return;s=String(s);if(maxW)sz=fitSize(c,s,sz,maxW,w);
  c.save();c.globalAlpha*=alpha;c.translate(x,y);c.rotate(rot);c.scale(scale,scale);c.font=font(sz,w);c.textAlign=align;c.textBaseline='middle';
  if(shadow){c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=shadow;c.shadowOffsetY=shadow/3}
  if(stroke){c.lineWidth=stroke;c.strokeStyle=sc;c.lineJoin='round';c.strokeText(s,0,0);c.shadowColor='transparent'}
  c.fillStyle=col;c.fillText(s,0,0);c.restore()}
function check(c,x,y,s,col){c.save();c.strokeStyle=col;c.lineWidth=12*s;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-22*s,y);c.lineTo(x-6*s,y+18*s);c.lineTo(x+24*s,y-20*s);c.stroke();c.restore()}
function cross(c,x,y,s,col){c.save();c.strokeStyle=col;c.lineWidth=12*s;c.lineCap='round';c.beginPath();c.moveTo(x-18*s,y-18*s);c.lineTo(x+18*s,y+18*s);c.moveTo(x-18*s,y+18*s);c.lineTo(x+18*s,y-18*s);c.stroke();c.restore()}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function hex2rgb(h){h=C(h);const n=parseInt(h.slice(1),16);return`${n>>16},${(n>>8)&255},${n&255}`}
function shade(hex,amt){hex=C(hex);const n=parseInt(hex.slice(1),16);let r=clamp((n>>16)+amt,0,255),g=clamp(((n>>8)&255)+amt,0,255),b=clamp((n&255)+amt,0,255);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function drawCoin(c,x,y,r,rot=0){c.save();c.translate(x,y);c.scale(Math.cos(rot)*0.85+0.15,1);const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#ffe08a');g.addColorStop(.5,'#FFB020');g.addColorStop(1,'#c77d00');
  c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle='#a86400';c.lineWidth=r*0.12;c.stroke();c.fillStyle='#8a5200';c.font=font(r*1.2);c.textAlign='center';c.textBaseline='middle';c.fillText('₹',0,r*0.05);c.restore()}
function cam(c,x,y,z,r=0){c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y)}
function person(c,x,y,s,col,{head='#c98a5c',alpha=1,mood=0}={}){c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,88,46,10,0,0,7);c.fill();const g=c.createLinearGradient(-40,0,40,0);g.addColorStop(0,shade(col,-30));g.addColorStop(.5,C(col));g.addColorStop(1,shade(col,-30));
  c.fillStyle=g;rr(c,-40,-8,80,96,36);c.fill();c.fillStyle=head;c.beginPath();c.arc(0,-40,30,0,7);c.fill();c.fillStyle='#17120f';c.beginPath();c.arc(0,-50,30,Math.PI*1.05,Math.PI*1.95);c.fill();c.restore()}

// ---------- background themes ----------
const THEME={blue:['#0b1030','#1a1f4d'],red:['#1a0610','#3b0a14'],green:['#051a12','#0b2e20'],purple:['#120b24','#2a1046'],teal:['#06121f','#0b2a36'],dark:['#07080f','#141a33'],amber:['#1a1205','#33240a']};
const R0=rnd(7);const BOKEH=[];for(let i=0;i<24;i++)BOKEH.push([R0()*W,R0()*H,40+R0()*140,R0()*6,R0()<.5?'255,176,32':'99,102,241']);
function studio(c,t,theme='blue'){const[a,b]=THEME[theme]||THEME.blue;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
  for(const[x,y,r,ph,col]of BOKEH)glow(c,x+Math.sin(t*.3+ph)*60,y+Math.cos(t*.25+ph)*80,r,col,0.07+0.04*Math.sin(t+ph));
  c.save();c.strokeStyle='rgba(255,255,255,.045)';c.lineWidth=2;const hz=1250;for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(540+i*40,hz);c.lineTo(540+i*260,H);c.stroke()}
  for(let j=0;j<10;j++){const y=hz+Math.pow(j/10+((t*0.15)%0.1),2)*700;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore()}

// ---------- icons (draw centred at 0,0, ~ radius 220) ----------
const ICON={
 hourglass(c,t){c.fillStyle='#fde68a';c.fillRect(-150,-230,300,26);c.fillRect(-150,204,300,26);c.strokeStyle='#e2e8f0';c.lineWidth=10;c.beginPath();c.moveTo(-120,-204);c.lineTo(120,-204);c.lineTo(12,0);c.lineTo(120,204);c.lineTo(-120,204);c.lineTo(-12,0);c.closePath();c.stroke();
  const p=(t*0.4)%1;c.fillStyle='#FFB020';c.beginPath();c.moveTo(-110*(1-p),-200+200*p);c.lineTo(110*(1-p),-200+200*p);c.lineTo(8,-6);c.lineTo(-8,-6);c.closePath();c.fill();c.beginPath();c.moveTo(-110,200);c.lineTo(110,200);c.lineTo(110*(1-p*.8),200-180*p);c.lineTo(-110*(1-p*.8),200-180*p);c.closePath();c.fill();c.fillRect(-3,-6,6,200)},
 bomb(c,t){c.fillStyle='#111827';c.beginPath();c.arc(0,30,170,0,7);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(-60,-30,50,0,7);c.fill();c.fillStyle='#374151';rr(c,-40,-170,80,60,10);c.fill();
  c.strokeStyle='#d6b98c';c.lineWidth=10;c.beginPath();c.moveTo(0,-170);c.quadraticCurveTo(60,-260,130,-230);c.stroke();const f=0.6+0.4*Math.sin(t*30);glow(c,130,-230,70,'255,176,32',f);c.fillStyle='#fff7ae';c.beginPath();c.arc(130,-230,14,0,7);c.fill()},
 flame(c,t){for(let i=0;i<3;i++){const s=1-i*0.28,w=Math.sin(t*9+i)*12;c.fillStyle=['#ef4444','#f97316','#fde047'][i];c.beginPath();c.moveTo(0,200*s);c.bezierCurveTo(-170*s,120*s,-120*s+w,-80*s,0+w,-230*s);c.bezierCurveTo(120*s+w,-80*s,170*s,120*s,0,200*s);c.fill()}},
 brain(c,t){c.fillStyle='#f9a8d4';for(const[x,y,r]of[[-80,-40,110],[70,-50,115],[-60,70,100],[80,60,100],[0,0,110]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  c.strokeStyle='#db2777';c.lineWidth=8;c.lineCap='round';for(let i=0;i<6;i++){c.beginPath();c.arc(-80+i*35,Math.sin(i)*30,40,0.5+i,2.5+i);c.stroke()}c.fillStyle=`rgba(255,255,255,${0.3+0.3*Math.sin(t*6)})`;c.beginPath();c.arc(0,0,40,0,7);c.fill()},
 loop(c,t){c.save();c.rotate(t*1.5);c.strokeStyle='#ef4444';c.lineWidth=34;c.lineCap='round';c.beginPath();c.arc(0,0,160,0.3,5.6);c.stroke();c.fillStyle='#ef4444';c.save();c.rotate(5.6);c.beginPath();c.moveTo(160,-60);c.lineTo(220,10);c.lineTo(100,10);c.closePath();c.fill();c.restore();c.restore();txt(c,'₹',0,0,140,'#fde68a')},
 ghost(c,t){const b=Math.sin(t*3)*12;c.translate(0,b);c.fillStyle='rgba(226,232,240,.92)';c.beginPath();c.arc(0,-40,150,Math.PI,0);c.lineTo(150,170);for(let i=0;i<5;i++){c.quadraticCurveTo(150-i*60-30,120,150-(i+1)*60,170)}c.closePath();c.fill();c.fillStyle='#0f172a';c.beginPath();c.ellipse(-50,-50,20,30,0,0,7);c.ellipse(50,-50,20,30,0,0,7);c.fill();txt(c,'PAPER',0,70,46,'#334155')},
 rocket(c,t){c.rotate(-0.6);const y=Math.sin(t*20)*4;c.translate(0,y);for(let i=0;i<3;i++){c.fillStyle=['#ef4444','#f97316','#fde047'][i];c.beginPath();c.moveTo(-40+i*14,150);c.lineTo(0,250+Math.sin(t*30+i)*30-i*30);c.lineTo(40-i*14,150);c.fill()}
  c.fillStyle='#e2e8f0';c.beginPath();c.moveTo(0,-230);c.bezierCurveTo(90,-140,80,60,60,150);c.lineTo(-60,150);c.bezierCurveTo(-80,60,-90,-140,0,-230);c.fill();c.fillStyle='#3b82f6';c.beginPath();c.arc(0,-60,40,0,7);c.fill();c.fillStyle='#ef4444';c.beginPath();c.moveTo(-60,60);c.lineTo(-130,160);c.lineTo(-60,150);c.fill();c.beginPath();c.moveTo(60,60);c.lineTo(130,160);c.lineTo(60,150);c.fill()},
 gauge(c,t){c.lineWidth=46;[['#22c55e',0],['#FFB020',1],['#ef4444',2]].forEach(([col,i])=>{c.strokeStyle=col;c.beginPath();c.arc(0,60,180,Math.PI+i*Math.PI/3+0.03,Math.PI+(i+1)*Math.PI/3-0.03);c.stroke()});
  const a=-Math.PI/2+Math.sin(t*2)*0.9;c.save();c.translate(0,60);c.rotate(a);c.fillStyle='#fff';c.beginPath();c.moveTo(-12,0);c.lineTo(0,-170);c.lineTo(12,0);c.fill();c.restore();c.fillStyle='#e2e8f0';c.beginPath();c.arc(0,60,26,0,7);c.fill();txt(c,'VIX',0,150,64,'#fff')},
 calendar(c,t){c.fillStyle='#f8fafc';rr(c,-190,-170,380,360,30);c.fill();c.fillStyle='#ef4444';rr(c,-190,-170,380,100,30);c.fill();c.fillRect(-190,-110,380,40);txt(c,'EXPIRY',0,-118,52,'#fff');
  for(let i=0;i<9;i++){const x=-120+(i%3)*120,y=-20+Math.floor(i/3)*70;c.fillStyle=i===7?'#ef4444':'#cbd5e1';rr(c,x-40,y-24,80,48,10);c.fill()}c.fillStyle='#0f172a';c.fillRect(-100,-200,16,70);c.fillRect(84,-200,16,70)},
 ice(c,t){const s=170;c.fillStyle='rgba(186,230,253,.95)';c.beginPath();c.moveTo(0,-s);c.lineTo(s,-s*.5);c.lineTo(0,0);c.lineTo(-s,-s*.5);c.closePath();c.fill();c.fillStyle='rgba(125,211,252,.9)';c.beginPath();c.moveTo(-s,-s*.5);c.lineTo(0,0);c.lineTo(0,s);c.lineTo(-s,s*.5);c.closePath();c.fill();
  c.fillStyle='rgba(56,189,248,.9)';c.beginPath();c.moveTo(s,-s*.5);c.lineTo(0,0);c.lineTo(0,s);c.lineTo(s,s*.5);c.closePath();c.fill();for(let i=0;i<4;i++){const q=(t*1.2+i/4)%1;c.fillStyle='rgba(125,211,252,.8)';c.beginPath();c.arc(-100+i*60,s*0.6+q*120,9,0,7);c.fill()}},
 lottery(c,t){c.rotate(Math.sin(t*3)*0.08);c.fillStyle='#fbbf24';rr(c,-260,-130,520,260,24);c.fill();c.setLineDash([12,10]);c.strokeStyle='#92400e';c.lineWidth=4;c.strokeRect(-220,-100,440,200);c.setLineDash([]);txt(c,'LOTTERY',0,-40,64,'#7c2d12');txt(c,'₹2 OTM',0,40,56,'#7c2d12')},
 mask(c,t){c.fillStyle='#05020d';c.beginPath();c.arc(0,-60,120,0,7);c.fill();c.beginPath();c.moveTo(-210,240);c.quadraticCurveTo(0,20,210,240);c.closePath();c.fill();c.fillStyle=`rgba(239,68,68,${0.7+0.3*Math.sin(t*8)})`;c.beginPath();c.ellipse(-45,-70,24,12,0.2,0,7);c.ellipse(45,-70,24,12,-0.2,0,7);c.fill()},
 click(c,t){const labs=['BUY','SELL','BUY','SELL','BUY'];for(let i=0;i<5;i++){const on=((t*6+i*0.7)%1)<0.3;c.fillStyle=labs[i]==='BUY'?(on?'#4ade80':'#22C55E'):(on?'#f87171':'#EF4444');const yy=-200+i*95;rr(c,-170+(i%2)*60,yy,220,70,35);c.fill();txt(c,labs[i],-60+(i%2)*60,yy+37,40,'#fff')}},
 shield(c,t){c.fillStyle='#22c55e';c.beginPath();c.moveTo(0,-220);c.lineTo(180,-150);c.lineTo(160,60);c.quadraticCurveTo(100,180,0,230);c.quadraticCurveTo(-100,180,-160,60);c.lineTo(-180,-150);c.closePath();c.fill();check(c,0,0,4,'#fff')},
 scale(c,t){const a=Math.sin(t*2)*0.25;c.fillStyle='#cbd5e1';c.fillRect(-10,-150,20,320);c.fillRect(-120,160,240,24);c.save();c.translate(0,-150);c.rotate(a);c.fillRect(-230,-8,460,16);
  c.fillStyle='#ef4444';c.beginPath();c.arc(-210,90,70,0,Math.PI);c.fill();c.fillStyle='#22c55e';c.beginPath();c.arc(210,90,70,0,Math.PI);c.fill();c.strokeStyle='#cbd5e1';c.lineWidth=4;for(const s of[-1,1]){c.beginPath();c.moveTo(s*210,0);c.lineTo(s*280,90);c.moveTo(s*210,0);c.lineTo(s*140,90);c.stroke()}c.restore()},
 chart(c,t){c.strokeStyle='#22c55e';c.lineWidth=14;c.lineJoin='round';c.beginPath();const pts=[[-200,120],[-120,40],[-60,80],[20,-40],[90,0],[200,-160]];pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.fillStyle='#22c55e';c.beginPath();c.moveTo(200,-200);c.lineTo(240,-130);c.lineTo(160,-130);c.closePath();c.fill()},
 crash(c,t){c.strokeStyle='#ef4444';c.lineWidth=14;c.lineJoin='round';c.beginPath();const pts=[[-200,-120],[-120,-60],[-60,-100],[20,20],[90,-10],[200,170]];pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.fillStyle='#ef4444';c.beginPath();c.moveTo(220,210);c.lineTo(230,130);c.lineTo(160,170);c.closePath();c.fill()},
 moon(c,t){c.fillStyle='#fde68a';c.beginPath();c.arc(0,0,170,0,7);c.fill();c.fillStyle='rgba(0,0,0,.0)';c.globalCompositeOperation='destination-out';c.beginPath();c.arc(70,-50,150,0,7);c.fill();c.globalCompositeOperation='source-over';txt(c,'Z',120,-150,70,'#e2e8f0',{alpha:0.5+0.5*Math.sin(t*3)});txt(c,'z',170,-210,50,'#e2e8f0',{alpha:0.5+0.5*Math.sin(t*3+1)})},
 snake(c,t){c.strokeStyle='#22c55e';c.lineWidth=40;c.lineCap='round';c.beginPath();for(let i=0;i<=40;i++){const x=-200+i*10,y=Math.sin(i*0.4+t*4)*60;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#16a34a';c.beginPath();c.arc(205,Math.sin(16+t*4)*60,36,0,7);c.fill()},
 target(c,t){[180,130,80,30].forEach((r,i)=>{c.fillStyle=i%2?'#fff':'#ef4444';c.beginPath();c.arc(0,0,r,0,7);c.fill()});const k=(t*0.8)%1;c.strokeStyle='#FFB020';c.lineWidth=10;c.beginPath();c.moveTo(lerp(260,8,eout(k*2)),lerp(-260,-8,eout(k*2)));c.lineTo(lerp(360,108,eout(k*2)),lerp(-360,-108,eout(k*2)));c.stroke()},
};

// ---------- Rahul rig ----------
const SKIN='#b97a4e',SKIN_D='#9a6239',HAIR='#17120f',SHIRT='#2f6fed',SHIRT_D='#2459c4';
function ik(sx,sy,hx,hy,l1,l2,bend){const dx=hx-sx,dy=hy-sy;let d=Math.min(Math.hypot(dx,dy),l1+l2-1);const a=Math.atan2(dy,dx);const A=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const g=a+bend*A;return[sx+Math.cos(g)*l1,sy+Math.sin(g)*l1]}
const MOODS={neutral:{h:{lx:440,ly:1225,rx:612,ry:1075},smile:.3,mo:0,brow:0,ew:0,lx:.5,ly:.8,hr:.02,phone:1},
 happy:{h:{lx:440,ly:1225,rx:612,ry:1075},smile:.9,mo:.3,brow:.5,ew:.3,lx:.4,ly:.6,hr:.05,phone:1},
 excited:{h:{lx:330,ly:760,rx:750,ry:760},smile:1,mo:.6,brow:.7,ew:.6,lx:0,ly:-.3,hr:.05,phone:0},
 shocked:{h:{lx:430,ly:790,rx:650,ry:790},smile:-.7,mo:1,brow:1,ew:1,lx:0,ly:.1,hr:-.08,phone:0,sweat:1},
 sad:{h:{lx:470,ly:1215,rx:610,ry:1205},smile:-.6,mo:0,brow:-.4,ew:0,lx:0,ly:1,hr:.1,phone:0},
 angry:{h:{lx:400,ly:1180,rx:680,ry:1180},smile:-.8,mo:.5,brow:-1,ew:.2,lx:0,ly:0,hr:-.03,phone:0},
 thinking:{h:{lx:440,ly:1225,rx:600,ry:930},smile:0,mo:0,brow:.4,ew:0,lx:.8,ly:-.8,hr:.08,phone:0},
 smug:{h:{lx:440,ly:1225,rx:612,ry:1075},smile:.7,mo:0,brow:-.2,ew:-.2,lx:.6,ly:.5,hr:-.04,phone:1}};
function rahul(c,t,m){const br=Math.sin(t*2.2)*4,cx=540;
  c.save();c.fillStyle='rgba(0,0,0,.28)';c.filter='blur(18px)';c.beginPath();c.ellipse(600,1020,240,330,0,0,7);c.fill();c.restore();
  c.save();c.translate(0,br);let g=c.createLinearGradient(cx-170,0,cx+170,0);g.addColorStop(0,SHIRT_D);g.addColorStop(.5,SHIRT);g.addColorStop(1,SHIRT_D);
  c.fillStyle=g;c.beginPath();c.moveTo(cx-120,975);c.quadraticCurveTo(cx-185,990,cx-190,1080);c.lineTo(cx-200,1260);c.lineTo(cx+200,1260);c.lineTo(cx+190,1080);c.quadraticCurveTo(cx+185,990,cx+120,975);c.closePath();c.fill();
  c.fillStyle='#e5edff';c.beginPath();c.moveTo(cx-50,968);c.lineTo(cx,1025);c.lineTo(cx+50,968);c.lineTo(cx+28,960);c.lineTo(cx,990);c.lineTo(cx-28,960);c.closePath();c.fill();
  c.strokeStyle='#ef4444';c.lineWidth=6;c.beginPath();c.moveTo(cx-40,975);c.lineTo(cx-12,1110);c.moveTo(cx+40,975);c.lineTo(cx+12,1110);c.stroke();c.fillStyle='#f8fafc';rr(c,cx-34,1105,68,88,8);c.fill();c.restore();
  c.fillStyle=SKIN_D;rr(c,cx-34,900+br,68,70,20);c.fill();
  const hx=cx,hy=835+br;c.save();c.translate(hx,hy+60);c.rotate(m.hr||0);c.translate(-hx,-(hy+60));
  c.fillStyle=SKIN_D;c.beginPath();c.ellipse(hx-100,hy+5,20,30,0,0,7);c.ellipse(hx+100,hy+5,20,30,0,0,7);c.fill();
  g=c.createRadialGradient(hx-30,hy-40,20,hx,hy,130);g.addColorStop(0,'#c98a5c');g.addColorStop(1,SKIN);c.fillStyle=g;c.beginPath();c.ellipse(hx,hy,100,118,0,0,7);c.fill();
  c.fillStyle=HAIR;c.beginPath();c.moveTo(hx-104,hy-10);c.bezierCurveTo(hx-120,hy-120,hx-40,hy-150,hx+10,hy-140);c.bezierCurveTo(hx+90,hy-140,hx+125,hy-90,hx+104,hy-15);c.bezierCurveTo(hx+95,hy-60,hx+60,hy-80,hx+20,hy-78);c.bezierCurveTo(hx-20,hy-95,hx-70,hy-70,hx-90,hy-40);c.closePath();c.fill();
  const blink=(t%3.1)<0.1?0.1:1,ew=26+8*m.ew,eh=Math.max(6,(20+10*m.ew))*blink;
  for(const sx of[-40,40]){c.fillStyle='#fff';c.beginPath();c.ellipse(hx+sx,hy-5,ew,eh,0,0,7);c.fill();if(blink>.5){c.fillStyle='#2a1a10';c.beginPath();c.arc(hx+sx+m.lx*9,hy-5+m.ly*7,12,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(hx+sx+m.lx*9+4,hy-9+m.ly*7,4,0,7);c.fill()}}
  c.strokeStyle=HAIR;c.lineWidth=10;c.lineCap='round';for(const sd of[-1,1]){const by=hy-42-m.brow*14;c.beginPath();c.moveTo(hx+sd*18,by+(m.brow<0?-m.brow*10:-m.brow*4));c.lineTo(hx+sd*62,by+(m.brow<0?m.brow*4:4));c.stroke()}
  c.strokeStyle=SKIN_D;c.lineWidth=6;c.beginPath();c.moveTo(hx+4,hy+5);c.quadraticCurveTo(hx+14,hy+30,hx-2,hy+36);c.stroke();
  c.fillStyle=HAIR;c.beginPath();c.ellipse(hx-16,hy+52,22,7,-0.15,0,7);c.ellipse(hx+16,hy+52,22,7,0.15,0,7);c.fill();
  const my=hy+75,mw=34+14*Math.max(0,m.smile),mo=m.mo*30;c.fillStyle='#5b1a1a';c.strokeStyle='#5b1a1a';c.lineWidth=7;
  if(mo>4){c.beginPath();c.ellipse(hx,my+mo*.3,mw*(m.smile<0?.6:.9),mo,0,0,7);c.fill();if(m.smile>0){c.fillStyle='#fff';c.fillRect(hx-mw*.6,my+mo*.3-mo+2,mw*1.2,mo*.45)}}
  else{c.beginPath();c.moveTo(hx-mw,my-m.smile*6);c.quadraticCurveTo(hx,my+m.smile*26,hx+mw,my-m.smile*6);c.stroke()}
  if(m.sweat>0.05){c.fillStyle=`rgba(147,197,253,${m.sweat})`;const sy=hy-60+((t*60)%40);c.beginPath();c.moveTo(hx+96,sy);c.quadraticCurveTo(hx+112,sy+30,hx+96,sy+38);c.quadraticCurveTo(hx+80,sy+30,hx+96,sy);c.fill()}
  if(m.brow<-0.6){c.strokeStyle='rgba(239,68,68,.8)';c.lineWidth=6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx+120+i*10,hy-140-i*20);c.lineTo(hx+150+i*10,hy-160-i*20);c.stroke()}}
  c.restore();
  const L1=135,L2=130,shL=[cx-150,1005+br],shR=[cx+150,1005+br],h=m.h;
  const arm=(sh,x,y,b)=>{const[ex,ey]=ik(sh[0],sh[1],x,y,L1,L2,b);c.strokeStyle=SHIRT_D;c.lineWidth=58;c.lineCap='round';c.beginPath();c.moveTo(sh[0],sh[1]);c.lineTo(ex,ey);c.stroke();c.strokeStyle=SHIRT;c.lineWidth=50;c.beginPath();c.moveTo(ex,ey);c.lineTo(x,y);c.stroke();c.fillStyle=SKIN;c.beginPath();c.arc(x,y,30,0,7);c.fill()};
  arm(shL,h.lx,h.ly,-1);
  if(m.phone>0.5){c.save();c.translate(h.rx-4,h.ry-70);c.rotate(0.05);c.fillStyle='#0f172a';rr(c,-48,-85,96,170,14);c.fill();c.fillStyle='rgba(56,189,248,.6)';rr(c,-42,-78,84,156,10);c.fill();c.restore()}
  arm(shR,h.rx,h.ry,1)}
function moodAt(t,seq){// seq: [[time,moodName],...]
  let a=seq[0],b=null;for(let i=0;i<seq.length;i++){if(t>=seq[i][0]){a=seq[i];b=seq[i+1]||null}}
  const ma=MOODS[a[1]]||MOODS.neutral;const p=eio((t-a[0])/0.3);const prev=seq[Math.max(0,seq.indexOf(a)-1)];const mp=MOODS[prev[1]]||ma;
  const L=(k)=>lerp(mp[k]||0,ma[k]||0,p);const hh={};for(const k in ma.h)hh[k]=lerp(mp.h[k],ma.h[k],a[1]==='excited'||a[1]==='shocked'?back((t-a[0])/0.35):p);
  const o={h:hh,smile:L('smile'),mo:L('mo'),brow:L('brow'),ew:L('ew'),lx:L('lx'),ly:L('ly'),hr:L('hr'),phone:p>0.5?ma.phone:mp.phone,sweat:L('sweat')};
  if(a[1]==='excited'){const bb=Math.sin((t-a[0])*14)*16;o.h.ly+=bb;o.h.ry-=bb}
  if(a[1]==='angry'){const bb=Math.abs(Math.sin((t-a[0])*10))*30;o.h.ly-=bb;o.h.ry-=bb}
  return o}
const R1=rnd(11);const BLD=[];{let x=-200;while(x<1400){const w=60+R1()*110,h=180+R1()*420;const wins=[];for(let i=0;i<40;i++)wins.push([R1(),R1(),R1()<.45]);BLD.push({x,w,h,wins});x+=w+6}}
function room(c,t){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a3a');g.addColorStop(1,'#0c1029');c.fillStyle=g;c.fillRect(-600,-600,2300,3200);
  const wx=110,wy=230,ww=860,wh=560;c.save();rr(c,wx,wy,ww,wh,18);c.clip();g=c.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#0b1650');g.addColorStop(.7,'#3b2a78');g.addColorStop(1,'#7a3b6b');c.fillStyle=g;c.fillRect(wx,wy,ww,wh);
  c.fillStyle='rgba(255,236,200,.9)';c.beginPath();c.arc(wx+700,wy+120,46,0,7);c.fill();for(const b of BLD){const bx=wx+b.x*.75,by=wy+wh-b.h*.85;c.fillStyle='#090d24';c.fillRect(bx,by,b.w*.75,b.h);for(let i=0;i<b.wins.length;i++){const[u,v,on]=b.wins[i];if(!on)continue;c.fillStyle=`rgba(255,196,90,${.55+.3*Math.sin(t*.7+i)})`;c.fillRect(bx+6+u*(b.w*.75-18),by+12+v*(b.h-40),7,10)}}
  c.restore();c.lineWidth=22;c.strokeStyle='#232a52';rr(c,wx,wy,ww,wh,18);c.stroke();glow(c,170,1120,620,'255,186,80',0.35)}
function desk(c,t){c.fillStyle='#2b2f4a';c.fillRect(150,960,14,300);c.fillStyle='#FFB020';c.beginPath();c.moveTo(90,980);c.lineTo(230,980);c.lineTo(195,890);c.lineTo(125,890);c.closePath();c.fill();
  c.fillStyle='#7c3f1e';rr(c,880,1150,110,110,14);c.fill();for(let i=0;i<7;i++){c.save();c.translate(935,1150);c.rotate(-1.2+i*.4+.05*Math.sin(t*1.5+i));c.fillStyle=i%2?'#16a34a':'#22c55e';c.beginPath();c.ellipse(0,-80,22,80,0,0,7);c.fill();c.restore()}
  let g=c.createLinearGradient(0,1250,0,1300);g.addColorStop(0,'#9a6a3f');g.addColorStop(1,'#7a4f2c');c.fillStyle=g;c.fillRect(-300,1250,1700,50);g=c.createLinearGradient(0,1300,0,1920);g.addColorStop(0,'#5a3a20');g.addColorStop(1,'#2a1a0e');c.fillStyle=g;c.fillRect(-300,1300,1700,700)}

// ---------- generic panels ----------
function panel(c,x,y,w,h,{fill='rgba(8,15,35,.78)',stroke=null,r=30}={}){c.save();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=30;c.shadowOffsetY=10;c.fillStyle=fill;rr(c,x,y,w,h,r);c.fill();c.restore();if(stroke){c.strokeStyle=C(stroke);c.lineWidth=4;rr(c,x,y,w,h,r);c.stroke()}}
function headline(c,lt,P,y=330){if(!P.title)return;txt(c,P.title,540,y,P.titleSize||70,C(P.titleColor||'white'),{scale:back(lt/0.4),stroke:8,maxW:960})}
function lineSeries(c,data,x0,y0,w,h,prog,col,{min=null,max=null,width=6,fill=true,dot=true}={}){const n=data.length;const mn=min??Math.min(...data),mx=max??Math.max(...data);const k=Math.max(1,Math.floor(prog*(n-1))+1);const fr=prog*(n-1)-(k-1);
  const pts=[];for(let i=0;i<k;i++)pts.push([x0+w*i/(n-1),y0+h-(data[i]-mn)/(mx-mn||1)*h]);if(k<n&&fr>0){const a=data[k-1],b=data[k];pts.push([x0+w*(k-1+fr)/(n-1),y0+h-((a+(b-a)*fr)-mn)/(mx-mn||1)*h])}
  if(pts.length<2)return pts[0];col=C(col);if(fill){const g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,`rgba(${hex2rgb(col)},.35)`);g.addColorStop(1,`rgba(${hex2rgb(col)},0)`);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineTo(pts[pts.length-1][0],y0+h);c.lineTo(pts[0][0],y0+h);c.closePath();c.fillStyle=g;c.fill()}
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke();const lp=pts[pts.length-1];if(dot){glow(c,lp[0],lp[1],40,hex2rgb(col),0.6);c.fillStyle='#fff';c.beginPath();c.arc(lp[0],lp[1],9,0,7);c.fill()}return lp}

// ================= SCENE TYPES =================
// every scene: fn(c,t,S) where S={start,end,dur,lt,A(word),P(params),ev}
const SCN={};
SCN.hook=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'red');
  const fx=P.fx||'numbers';const r=rnd(5);
  if(fx==='numbers'||fx==='crash'){c.save();c.font=font(44,700);for(let i=0;i<40;i++){const x=r()*W,sp=200+r()*400,y=((r()*H)+t*sp)%(H+200)-100;c.fillStyle=`rgba(239,68,68,${0.12+r()*0.15})`;c.fillText((r()<.5?'−':'')+'₹'+Math.floor(r()*9000+100),x,y)}c.restore()}
  if(fx==='crash'||fx==='rise'){const up=fx==='rise';const data=[];const rr2=rnd(3);let v=50;for(let i=0;i<60;i++){v+=(rr2()-(up?0.35:0.65))*8;data.push(v)}c.save();c.globalAlpha=0.35;lineSeries(c,data,40,900,1000,600,clamp(lt/1.5),up?'green':'red',{width:10});c.restore()}
  const z=K(lt,[[0,1.25],[1.2,1.0]],eout);c.save();cam(c,540,960,z,K(lt,[[0,-0.03],[1.5,0]]));
  if(P.icon&&ICON[P.icon]){const k=back((lt-0.1)/0.5);c.save();c.translate(540,P.iconY||1150);c.scale(k*(P.iconScale||0.9),k*(P.iconScale||0.9));glow(c,0,0,330,hex2rgb(P.glow||'red'),0.3);ICON[P.icon](c,t);c.restore()}
  (P.lines||[]).forEach((L,i)=>{const at=L.at?S.A(L.at):S.start+0.05+i*0.25;const k=t-at;if(k<-0.02)return;
    const sc=L.fx==='elastic'?elastic(k/0.7):back(k/0.35);txt(c,L.text,540,L.y||(330+i*150),L.size||110,C(L.color||'white'),{scale:sc,stroke:L.size>120?14:10,shadow:30,rot:L.rot||0,maxW:980});S.ev(at,i===0?'hit':'pop',i===0?0.6:0.8)});
  c.restore()};
SCN.rahul=(c,t,S)=>{const P=S.P,lt=S.lt;const seq=(P.moods||[[0,'neutral']]).map(([w,m])=>[typeof w==='number'?S.start+w:S.A(w),m]);
  const z=K(lt,[[0,P.z0||1.15],[S.dur,P.z1||1.02]],eout);c.save();cam(c,lerp(600,540,eout(lt/3)),P.camY||940,z,0);room(c,t);
  const m=moodAt(t,seq);rahul(c,t,m);desk(c,t);
  if(P.coinsAt){const ct=S.A(P.coinsAt);if(t>ct){const r=rnd(5);for(let i=0;i<14;i++){const p=((t-ct)*0.9+r())%1;drawCoin(c,100+r()*880,lerp(-100,1300,p),26+r()*14,t*6+i)}}S.ev(ct,'cash');}
  if(P.lossAt){const ct=S.A(P.lossAt);if(t>ct){const k=back((t-ct)/0.4);txt(c,P.lossText||'−₹',540,560,140,C('red'),{scale:k,stroke:14,shadow:30,rot:-0.06})}S.ev(ct,'boom',0.7)}
  c.restore();
  if(P.ad){const a=back((lt-0.15)/0.45);c.save();c.translate(540,390);c.scale(a,a);c.rotate(-0.03);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=40;c.fillStyle='#fff';rr(c,-400,-150,800,300,36);c.fill();c.shadowColor='transparent';
    c.fillStyle='#fde047';rr(c,-400,-150,800,70,36);c.fill();c.fillRect(-400,-110,800,30);txt(c,P.ad.tag||'SPONSORED',-370,-113,30,'#713f12',{align:'left',w:700});
    txt(c,P.ad.line1||'',0,-10,62,'#0f172a',{maxW:740});txt(c,P.ad.line2||'',0,80,78,C(P.ad.color||'green'),{maxW:740});c.restore();S.ev(S.start+0.15,'pop')}
  if(P.thought){const tt=S.A(P.thought.at||'');const a=clamp((t-tt)/0.2);if(a>0){const k=back((t-tt)/0.5);c.save();c.globalAlpha=a;c.translate(800,470);c.scale(k,k);c.fillStyle='rgba(255,255,255,.96)';
    for(const[x,y,r]of[[-170,180,16],[-140,140,24]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.beginPath();for(const[x,y,r]of[[-110,10,70],[-30,-40,85],[70,-30,80],[130,30,65],[40,70,75],[-60,70,70]]){c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill();
    txt(c,P.thought.text,10,0,52,'#0f172a',{maxW:300});c.restore()}S.ev(tt,'pop')}
  if(P.tag){const nt=clamp((lt-0.3)/0.3);if(nt>0){c.save();c.globalAlpha=nt;c.fillStyle='rgba(15,20,45,.9)';rr(c,640,690,300,90,20);c.fill();c.strokeStyle=C('saff');c.lineWidth=3;c.stroke();txt(c,P.tag,790,736,42,'#fff',{maxW:270});c.restore()}}
  if(P.title)headline(c,lt,P,300);
  S.ev(S.start,'whoosh',0.5)};
SCN.card=(c,t,S)=>{const P=S.P,lt=S.lt;const col=C(P.color||'red');const base=P.color==='green'?['#052e16','#020a05']:P.color==='blue'?['#0b1f4d','#030812']:P.color==='purple'?['#2e0b4d','#0b0312']:P.color==='amber'?['#3b2506','#120a02']:['#3b0710','#120208'];
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,base[0]);g.addColorStop(1,base[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.translate(540,960);c.rotate(-0.35);for(let i=0;i<7;i++){const p=eout((lt-i*0.04)/0.35);c.fillStyle=i%2?`rgba(${hex2rgb(col)},.18)`:'rgba(0,0,0,.25)';c.fillRect(-1400+(1-p)*(i%2?-2000:2000),-900+i*300,2800,120+((i*53)%90))}c.restore();
  c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=3;const r=rnd(7);for(let i=0;i<24;i++){const y=r()*H,x=((r()*W)+t*1800*(r()+.5))%(W+600)-300;c.beginPath();c.moveTo(x,y);c.lineTo(x-260,y);c.stroke()}
  const sh=lt<0.25?Math.sin(lt*120)*10*(1-lt/0.25):0;c.save();c.translate(sh,0);
  txt(c,P.label||'',lerp(-300,540,eout(lt/0.3)),560,74,C('saff'),{stroke:8,maxW:900});
  if(P.icon&&ICON[P.icon]){const k=back(lt/0.5);c.save();c.translate(540,950);c.scale(k,k);glow(c,0,0,320,hex2rgb(col),0.35);ICON[P.icon](c,t);c.restore()}
  txt(c,P.title||'',lerp(1500,540,eout((lt-0.1)/0.3)),1300,P.titleSize||130,'#fff',{stroke:14,shadow:30,maxW:960});
  if(P.sub)txt(c,P.sub,540,1430,54,shade(col,90),{alpha:clamp((lt-0.4)/0.3),w:700,maxW:940});
  c.restore();S.ev(S.start-0.05,'slash',0.8);S.ev(S.start+0.15,'hit',0.5)};
SCN.chart=(c,t,S)=>{// dual panel: P.top {name,data,color}, P.bottom {name,data,color, prefix}, P.callouts [{at,panel:'top'|'bottom',text,color}]
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'blue');headline(c,lt,P,300);
  const prog=clamp((lt-0.3)/(S.dur*(P.speed||0.85)));
  const panels=[['top',P.top,420],['bottom',P.bottom,860]];
  for(const[k,D,y]of panels){if(!D)continue;panel(c,60,y,960,400);txt(c,D.name,100,y+50,40,C('muted'),{align:'left',w:700});
    const n=D.data.length;const i=Math.min(n-1,Math.floor(prog*(n-1)));const cur=D.data[i]+(D.data[Math.min(n-1,i+1)]-D.data[i])*((prog*(n-1))%1);
    const col=D.color||((D.data[n-1]>=D.data[0])?'green':'red');
    const curCol=D.dynamic?(cur>=D.data[0]?'green':'red'):col;
    txt(c,(D.prefix||'')+Math.round(cur).toLocaleString('en-IN')+(D.suffix||''),980,y+52,52,C(curCol),{align:'right'});
    if(D.change){const ch=(cur-D.data[0])/D.data[0]*100;txt(c,(ch>=0?'+':'')+ch.toFixed(1)+'%',980,y+108,40,C(ch>=0?'green':'red'),{align:'right'})}
    c.save();rr(c,80,y+90,920,290,10);c.clip();lineSeries(c,D.data,90,y+120,900,240,prog,D.dynamic?curCol:col);c.restore()}
  (P.callouts||[]).forEach(o=>{const at=S.A(o.at);const k=t-at;if(k<0)return;const y=o.panel==='bottom'?1290:o.panel==='mid'?820:350+(P.title?40:0);const sc=back(k/0.35);
    const yy=o.y||(o.panel==='bottom'?1320:o.panel==='top'?860:1320);c.save();c.translate(540,yy);c.scale(sc,sc);panel(c,-400,-55,800,110,{fill:'rgba(0,0,0,.75)',stroke:o.color||'saff',r:55});txt(c,o.text,0,4,54,C(o.color||'saff'),{maxW:760});c.restore();S.ev(at,'pop')});
  if(P.entryAt){const at=S.A(P.entryAt);if(t>at){const k=back((t-at)/0.3);c.save();c.translate(160,480);c.scale(k,k);c.fillStyle=C('green');rr(c,-80,-30,160,60,30);c.fill();txt(c,P.entryLabel||'BUY',0,2,36,'#fff');c.restore()}S.ev(at,'click')}
  S.ev(S.start,'whoosh',0.5);S.ev(S.start+0.3,'fill',0.4)};
SCN.bars=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'purple');headline(c,lt,P,320);
  const it=P.items;const n=it.length;const bw=Math.min(200,800/n-30);const max=P.max||Math.max(...it.map(x=>x[1]));const base=1250,full=640;
  c.save();cam(c,540,940,K(lt,[[0,1.0],[S.dur,1.06]]),0);
  it.forEach(([lab,v,col,at],i)=>{const x=540+(i-(n-1)/2)*(800/n+20);const st=at?S.A(at)-0.5:S.start+0.3+i*0.25;const k=eout((t-st)/0.8);const h=full*v/max*k;col=C(col||'blue');
    const g=c.createLinearGradient(0,base-h,0,base);g.addColorStop(0,col);g.addColorStop(1,shade(col,-70));c.fillStyle=g;rr(c,x-bw/2,base-h,bw,h+2,18);c.fill();c.fillStyle='rgba(255,255,255,.14)';rr(c,x-bw/2+14,base-h+10,22,Math.max(0,h-20),11);c.fill();
    txt(c,lab,x,base+55,38,'#fff',{w:700,maxW:bw+60});if(k>0.03)txt(c,(P.prefix||'')+(v*k).toFixed(P.dec||0)+(P.unit||''),x,base-h-50,i===P.highlight?84:54,i===P.highlight?'#fff':C('muted'),{scale:i===P.highlight?back((t-st-0.5)/0.4):1,stroke:6});
    S.ev(st,'tick',0.5)});
  c.restore();if(P.note)txt(c,P.note,540,1420,46,C(P.noteColor||'saff'),{scale:back((t-(P.noteAt?S.A(P.noteAt):S.start+1.5))/0.4),stroke:6,maxW:960});
  S.ev(S.start,'whoosh',0.4)};
SCN.compare=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'blue');headline(c,lt,P,320);
  const sides=[['left',P.left,300],['right',P.right,780]];
  sides.forEach(([k,D,x],i)=>{if(!D)return;const at=D.at?S.A(D.at):S.start+0.2+i*0.5;const a=back((t-at)/0.45);if(t<at-0.02)return;
    c.save();c.translate(x,900);c.scale(a,a);panel(c,-220,-420,440,840,{stroke:D.color||'blue'});
    txt(c,D.title,0,-350,52,C(D.color||'blue'),{maxW:400});if(D.icon&&ICON[D.icon]){c.save();c.translate(0,-140);c.scale(0.55,0.55);ICON[D.icon](c,t);c.restore()}
    if(D.value)txt(c,D.value,0,90,D.valueSize||96,'#fff',{stroke:6,maxW:400});(D.lines||[]).forEach((l,j)=>txt(c,l,0,200+j*64,40,'#e2e8f0',{w:700,maxW:400}));c.restore();S.ev(at,'pop')});
  if(P.vs!==false){const k=back((lt-0.6)/0.4);txt(c,'VS',540,900,90,C('saff'),{scale:k,stroke:10})}
  if(P.note)txt(c,P.note,540,1420,48,C(P.noteColor||'saff'),{scale:back((t-(P.noteAt?S.A(P.noteAt):S.start+2))/0.4),stroke:6,maxW:960});
  S.ev(S.start,'whoosh',0.5)};
SCN.gauge=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'purple');headline(c,lt,P,330);
  c.save();cam(c,540,960,K(lt,[[0,1.05],[S.dur,1.0]]),0);const cx=540,cy=1120,R=330;const zones=P.zones||[['green','Low'],['saff','Mid'],['red','High']];
  zones.forEach(([col,lab],i)=>{c.strokeStyle=C(col);c.lineWidth=70;c.beginPath();c.arc(cx,cy,R,Math.PI+i*Math.PI/zones.length+0.02,Math.PI+(i+1)*Math.PI/zones.length-0.02);c.stroke();
    const a=Math.PI+(i+0.5)*Math.PI/zones.length;txt(c,lab,cx+Math.cos(a)*(R+80),cy+Math.sin(a)*(R+80),36,'#e2e8f0',{w:700})});
  const keys=(P.keys||[[0,0.2]]).map(([w,v])=>[typeof w==='number'?S.start+w:S.A(w),v]);const v=K(t,keys,back)+Math.sin(t*25)*0.004;
  c.save();c.translate(cx,cy);c.rotate(-Math.PI/2+(v*2-1)*Math.PI/2);c.fillStyle='#fff';c.beginPath();c.moveTo(-14,0);c.lineTo(0,-R+40);c.lineTo(14,0);c.closePath();c.fill();c.restore();c.fillStyle='#e2e8f0';c.beginPath();c.arc(cx,cy,34,0,7);c.fill();
  txt(c,P.label||'',cx,cy-130,54,C('muted'),{w:700});if(P.valueFmt){const val=lerp(P.vmin||0,P.vmax||100,v);txt(c,P.valueFmt.replace('{v}',val.toFixed(P.dec||0)),cx,cy+120,88,'#fff',{stroke:8})}
  c.restore();(P.callouts||[]).forEach(o=>{const at=S.A(o.at);if(t<at)return;txt(c,o.text,540,o.y||1420,o.size||58,C(o.color||'saff'),{scale:back((t-at)/0.4),stroke:8,maxW:960});S.ev(at,'pop')});
  keys.forEach(([at])=>S.ev(at,'tick',0.4));S.ev(S.start,'whoosh',0.4)};
SCN.ice=(c,t,S)=>{const P=S.P,lt=S.lt,p=clamp(lt/(S.dur+0.2));studio(c,t,'teal');
  const z=K(lt,[[0,1.35],[S.dur,1.15]]);c.save();cam(c,540+Math.sin(lt*0.6)*20,1020,z,0);
  c.fillStyle='#1e3a5f';c.beginPath();c.ellipse(540,1180,460,110,0,0,7);c.fill();c.fillStyle='#244a75';c.beginPath();c.ellipse(540,1165,460,100,0,0,7);c.fill();
  const pu=eout(p);c.fillStyle='rgba(125,211,252,.35)';c.beginPath();c.ellipse(540,1165,90+260*pu,22+50*pu,0,0,7);c.fill();
  const sz=lerp(330,90,eio(p)),cx=540,base=1165,w=sz,h=sz,top=base-h-w*0.3;
  c.fillStyle='rgba(186,230,253,.9)';c.beginPath();c.moveTo(cx,top);c.lineTo(cx+w*0.9,top+w*0.3);c.lineTo(cx,top+w*0.6);c.lineTo(cx-w*0.9,top+w*0.3);c.closePath();c.fill();
  c.fillStyle='rgba(125,211,252,.85)';c.beginPath();c.moveTo(cx-w*0.9,top+w*0.3);c.lineTo(cx,top+w*0.6);c.lineTo(cx,base);c.lineTo(cx-w*0.9,base-w*0.3);c.closePath();c.fill();
  c.fillStyle='rgba(56,189,248,.85)';c.beginPath();c.moveTo(cx+w*0.9,top+w*0.3);c.lineTo(cx,top+w*0.6);c.lineTo(cx,base);c.lineTo(cx+w*0.9,base-w*0.3);c.closePath();c.fill();
  const prem=Math.round(lerp(P.from||100,P.to||8,eio(p)));txt(c,'₹'+prem,cx-w*0.42,top+w*0.3+h*0.45,Math.max(30,sz*0.32),'#0c4a6e',{rot:0.32});
  const r=rnd(3);for(let i=0;i<8;i++){const q=(lt*1.4+r())%1;c.fillStyle='rgba(125,211,252,.8)';c.beginPath();c.arc(cx+(r()-0.5)*w*1.6,lerp(base-h*0.5,base,q),6,0,7);c.fill()}c.restore();
  const days=P.days||['WED','THU','FRI','MON','EXPIRY'];const di=Math.min(days.length-1,Math.floor(p*days.length));const dw=900/days.length;
  days.forEach((dd,i)=>{const x=90+dw/2+i*dw;const on=i<=di;c.fillStyle=on?(i===days.length-1?C('red'):'rgba(255,255,255,.18)'):'rgba(255,255,255,.06)';rr(c,x-dw/2+8,310,dw-16,64,32);c.fill();txt(c,dd,x,343,30,on?'#fff':C('muted'),{w:700,maxW:dw-30})});
  panel(c,90,420,900,210);txt(c,P.label||'Option Premium',130,470,40,C('muted'),{align:'left',w:700});txt(c,'₹'+prem,950,470,64,prem<(P.from||100)*0.4?C('red'):'#fff',{align:'right'});
  txt(c,P.marketLabel||'Market:',130,570,40,C('muted'),{align:'left',w:700});txt(c,P.market||'Flat',330,570,48,C('saff'),{align:'left'});
  c.strokeStyle=C('saff');c.lineWidth=5;c.beginPath();for(let i=0;i<=36;i++){const x=520+i*12,y=575+Math.sin(i*0.9+t*3)*8*(P.marketAmp||1)-(P.marketTrend||0)*i;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  if(P.caption)txt(c,P.caption,540,1390,58,'#bae6fd',{alpha:clamp((lt-1.2)/0.4),stroke:6,maxW:960});
  S.ev(S.start,'whoosh',0.5);for(let i=0;i<Math.floor(S.dur/0.6);i++)S.ev(S.start+0.4+i*0.6,'drip',0.3)};
SCN.checklist=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'dark');headline(c,lt,P,320);
  const it=P.items;const y0=P.y0||520,gap=P.gap||(it.length>4?150:180);c.save();cam(c,540,940,K(lt,[[0,1.04],[S.dur,1.0]]),0);
  it.forEach((o,i)=>{const at=o.at?S.A(o.at):S.start+0.3+i*0.6;const k=t-at;if(k<-0.02)return;const y=y0+i*gap;const a=eout(k/0.35);
    c.save();c.translate(lerp(-300,0,a),0);panel(c,90,y-60,900,120,{stroke:o.ok===false?'red':o.ok===true?'green':'saff',r:60});
    c.fillStyle=C(o.ok===false?'red':o.ok===true?'green':'saff');c.beginPath();c.arc(170,y,44,0,7);c.fill();
    if(o.ok===false)cross(c,170,y,1.1,'#fff');else if(o.ok===true)check(c,170,y,1.1,'#fff');else txt(c,String(o.n||i+1),170,y+3,52,'#111');
    txt(c,o.text,240,y+3,52,'#fff',{align:'left',maxW:720});c.restore();S.ev(at,o.ok===false?'buzz':o.ok===true?'ding':'pop',0.6)});
  c.restore();S.ev(S.start,'whoosh',0.4)};
SCN.payoff=(c,t,S)=>{// P.kind: long_call|short_call|long_put|short_put ; P.keys [[at,price]], strike, prem, range[lo,hi]
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'dark');headline(c,lt,P,320);
  const x0=110,y0=520,w=860,h=700;panel(c,70,470,940,800);const [lo,hi]=P.range||[23500,24500];const K0=P.strike||24000,pr=P.prem||100;
  const pay=s=>{const ce=Math.max(0,s-K0),pe=Math.max(0,K0-s);return P.kind==='long_call'?ce-pr:P.kind==='short_call'?pr-ce:P.kind==='long_put'?pe-pr:pr-pe};
  const ys=[];for(let i=0;i<=100;i++)ys.push(pay(lo+(hi-lo)*i/100));const mx=Math.max(...ys.map(Math.abs))*1.1;const Y=v=>y0+h/2-v/mx*(h/2-30),X=s=>x0+(s-lo)/(hi-lo)*w;
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.beginPath();c.moveTo(x0,Y(0));c.lineTo(x0+w,Y(0));c.stroke();
  const prog=clamp((lt-0.2)/1.0);c.save();c.beginPath();c.rect(x0,y0,w*prog,h);c.clip();
  c.fillStyle='rgba(34,197,94,.18)';c.beginPath();c.moveTo(x0,Y(0));for(let i=0;i<=100;i++){const v=ys[i];c.lineTo(x0+w*i/100,Y(Math.max(0,v)))}c.lineTo(x0+w,Y(0));c.closePath();c.fill();
  c.fillStyle='rgba(239,68,68,.22)';c.beginPath();c.moveTo(x0,Y(0));for(let i=0;i<=100;i++){const v=ys[i];c.lineTo(x0+w*i/100,Y(Math.min(0,v)))}c.lineTo(x0+w,Y(0));c.closePath();c.fill();
  c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();for(let i=0;i<=100;i++){const x=x0+w*i/100,y=Y(ys[i]);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore();
  txt(c,P.kindLabel||P.kind,110,510,40,C('muted'),{align:'left',w:700});txt(c,'Strike '+K0,970,510,36,C('muted'),{align:'right',w:700});
  if(P.zoneLabels){P.zoneLabels.forEach(z=>{const at=z.at?S.A(z.at):S.start+1;if(t<at)return;txt(c,z.text,z.x||540,z.y||600,z.size||52,C(z.color||'green'),{scale:back((t-at)/0.4),stroke:6,maxW:600});S.ev(at,'pop')})}
  if(P.keys){const keys=P.keys.map(([w,v])=>[typeof w==='number'?S.start+w:S.A(w),v]);const s=K(t,keys);const x=X(s),y=Y(pay(s));
    c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([10,10]);c.lineWidth=3;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+h);c.stroke();c.setLineDash([]);
    const v=pay(s);const col=v>=0?C('green'):C('red');glow(c,x,y,60,hex2rgb(col),0.7);c.fillStyle='#fff';c.beginPath();c.arc(x,y,14,0,7);c.fill();
    txt(c,'Nifty '+Math.round(s),x,y0+h+40,36,'#fff',{w:700});
    const lot=P.lot||65;txt(c,(v>=0?'+₹':'−₹')+Math.abs(Math.round(v*lot)).toLocaleString('en-IN'),540,1360,96,col,{stroke:8});txt(c,'P&L (1 lot = '+lot+')',540,1440,36,C('muted'),{w:700});
    keys.forEach(([at])=>S.ev(at,'tick',0.4))}
  S.ev(S.start,'whoosh',0.4)};
SCN.counter=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'red');headline(c,lt,P,360);
  const keys=(P.keys||[[0,P.from||0],[S.dur*0.8,P.to||100]]).map(([w,v])=>[typeof w==='number'?S.start+w:S.A(w),v]);const v=K(t,keys,eout);
  const sh=P.shake&&t>keys[keys.length-1][0]-0.3&&t<keys[keys.length-1][0]+0.3?Math.sin(t*90)*10:0;
  c.save();cam(c,540,960,K(lt,[[0,1.1],[S.dur,1.0]]),0);if(P.icon&&ICON[P.icon]){c.save();c.translate(540,640);c.scale(0.7,0.7);ICON[P.icon](c,t);c.restore()}
  const col=P.colorKeys?C(v<P.colorKeys?'red':'green'):C(P.color||'white');
  txt(c,(P.prefix||'')+Math.round(v).toLocaleString('en-IN')+(P.suffix||''),540+sh,960,P.size||170,col,{stroke:12,shadow:30,maxW:1000});
  if(P.sub)txt(c,P.sub,540,1110,56,C(P.subColor||'muted'),{w:700,alpha:clamp((lt-0.5)/0.4),maxW:960});c.restore();
  (P.callouts||[]).forEach(o=>{const at=S.A(o.at);if(t<at)return;txt(c,o.text,540,o.y||1300,o.size||64,C(o.color||'saff'),{scale:back((t-at)/0.4),stroke:8,maxW:960,rot:o.rot||0});S.ev(at,o.sfx||'pop')});
  keys.forEach(([at],i)=>i&&S.ev(at-0.6,'fill',0.5));S.ev(S.start,'whoosh',0.4)};
SCN.chain=(c,t,S)=>{// option chain table: P.rows [[strike,ce,pe]], P.spot, P.marks [{at,strike,side:'ce'|'pe',color,label}]
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'dark');headline(c,lt,P,310);
  panel(c,70,420,940,960);txt(c,'CALL (CE)',230,480,40,C('green'));txt(c,'STRIKE',540,480,40,C('muted'));txt(c,'PUT (PE)',850,480,40,C('red'));
  const rows=P.rows,n=rows.length,rh=Math.min(110,820/n);
  rows.forEach(([k,ce,pe],i)=>{const y=560+i*rh+rh/2;const a=eout((lt-0.1-i*0.06)/0.3);if(a<=0)return;c.save();c.globalAlpha=a;
    const atm=k===P.atm;if(atm){c.fillStyle='rgba(255,176,32,.16)';c.fillRect(80,y-rh/2+4,920,rh-8)}
    if(P.spot&&k<=P.spot)c.fillStyle='rgba(34,197,94,.06)',c.fillRect(80,y-rh/2+4,300,rh-8);if(P.spot&&k>=P.spot)c.fillStyle='rgba(239,68,68,.06)',c.fillRect(700,y-rh/2+4,300,rh-8);
    txt(c,'₹'+ce,230,y,46,'#fff');txt(c,String(k),540,y,46,atm?C('saff'):'#e2e8f0',{w:atm?800:700});txt(c,'₹'+pe,850,y,46,'#fff');
    if(atm)txt(c,'ATM',540,y+rh*0.36,24,C('saff'),{w:700});c.restore()});
  if(P.spot){const i=rows.findIndex(r=>r[0]>=P.spot);const y=560+Math.max(0,i)*rh;c.strokeStyle=C('saff');c.lineWidth=4;c.setLineDash([12,8]);c.beginPath();c.moveTo(80,y);c.lineTo(1000,y);c.stroke();c.setLineDash([]);
    c.fillStyle=C('saff');rr(c,400,y-24,280,48,24);c.fill();txt(c,'Nifty '+P.spot,540,y+1,30,'#111')}
  (P.marks||[]).forEach(m=>{const at=S.A(m.at);if(t<at)return;const i=rows.findIndex(r=>r[0]===m.strike);const y=560+i*rh+rh/2;const x=m.side==='pe'?850:m.side==='strike'?540:230;const k=back((t-at)/0.4);
    c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=C(m.color||'saff');c.lineWidth=7;rr(c,-130,-rh/2+6,260,rh-12,20);c.stroke();c.restore();
    if(m.label)txt(c,m.label,x,y-rh*0.75,34,C(m.color||'saff'),{scale:k,stroke:6,maxW:300});S.ev(at,'pop')});
  if(P.note)txt(c,P.note,540,1440,50,C(P.noteColor||'saff'),{scale:back((t-(P.noteAt?S.A(P.noteAt):S.start+1.5))/0.4),stroke:6,maxW:960});
  S.ev(S.start,'whoosh',0.4)};
SCN.cycle=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'red');headline(c,lt,P,320);
  const nodes=P.nodes,n=nodes.length,cx=540,cy=930,R=330;const spin=t*0.15;
  c.save();c.translate(cx,cy);c.rotate(spin);c.strokeStyle='rgba(239,68,68,.35)';c.lineWidth=14;c.setLineDash([30,20]);c.lineDashOffset=-t*80;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.setLineDash([]);c.restore();
  nodes.forEach((nd,i)=>{const at=nd.at?S.A(nd.at):S.start+0.3+i*0.6;const a=-Math.PI/2+i*2*Math.PI/n;const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;const k=back((t-at)/0.4);if(t<at-0.02)return;
    c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=C(nd.color||'red');c.beginPath();c.arc(0,0,110,0,7);c.fill();glow(c,0,0,170,hex2rgb(nd.color||'red'),0.35);txt(c,nd.text,0,0,40,'#fff',{maxW:190});c.restore();
    // arrow to next
    const a2=-Math.PI/2+(i+1)*2*Math.PI/n;const am=(a+a2)/2;const ax=cx+Math.cos(am)*R,ay=cy+Math.sin(am)*R;c.save();c.translate(ax,ay);c.rotate(am+Math.PI/2);c.fillStyle='#fff';c.beginPath();c.moveTo(20,0);c.lineTo(-14,-18);c.lineTo(-14,18);c.closePath();c.fill();c.restore();S.ev(at,'pop')});
  if(P.center){const at=P.centerAt?S.A(P.centerAt):S.start+n*0.6;if(t>at){txt(c,P.center,cx,cy,64,C(P.centerColor||'saff'),{scale:back((t-at)/0.4),stroke:8,maxW:360});S.ev(at,'hit',0.5)}}
  S.ev(S.start,'whoosh',0.4)};
SCN.bomb=(c,t,S)=>{const P=S.P,lt=S.lt;const boom=S.A(P.boomAt);studio(c,t,'red');headline(c,lt,P,320);
  const pre=t<boom;c.save();const sh=!pre&&t<boom+0.5?Math.sin(t*90)*18*(1-(t-boom)/0.5):0;cam(c,540+sh,960,K(lt,[[0,1.0],[boom-S.start,1.12],[S.dur,1.0]]),0);
  if(pre){const p=clamp((t-S.start)/(boom-S.start));c.save();c.translate(540,700);c.scale(0.9,0.9);ICON.bomb(c,t);c.restore();
    panel(c,190,1000,700,300,{stroke:'saff'});txt(c,P.label||'Trading Account',540,1060,44,C('muted'),{w:700});const v=lerp(P.from||100000,P.mid||40000,eio(p));txt(c,'₹'+Math.round(v).toLocaleString('en-IN'),540,1170,100,v<(P.from||100000)*0.6?C('red'):'#fff',{stroke:6})}
  else{const k=t-boom;for(let i=0;i<5;i++){glow(c,540,800,lerp(100,900,eout(k/0.6))+i*40,'255,'+(160-i*25)+',40',clamp(1-k/1.2)*0.6)}
    const r=rnd(4);for(let i=0;i<40;i++){const a=r()*6.28,sp=400+r()*900;c.fillStyle=r()<.5?C('saff'):C('red');c.beginPath();c.arc(540+Math.cos(a)*sp*eout(k/0.8),800+Math.sin(a)*sp*eout(k/0.8)+k*k*300,8+r()*10,0,7);c.fill()}
    txt(c,'₹0',540,960,220,C('red'),{scale:elastic(k/0.8),stroke:16,shadow:40});txt(c,P.boomText||'ACCOUNT BLOWN',540,1180,72,'#fff',{scale:back((k-0.3)/0.4),stroke:10,maxW:960})}
  c.restore();S.ev(boom,'boom',1.0);S.ev(boom-1.2,'riser',0.5);S.ev(S.start,'whoosh',0.4)};
SCN.rule=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'green');
  c.save();cam(c,540,960,K(lt,[[0,1.08],[S.dur,1.0]]),0);const k=back((lt-0.05)/0.45);c.save();c.translate(540,900);c.scale(k,k);panel(c,-450,-420,900,840,{stroke:P.color||'green',r:50});
  c.fillStyle=C(P.color||'green');rr(c,-200,-470,400,100,50);c.fill();txt(c,P.label||'RULE',0,-418,52,'#04130b');
  if(P.icon&&ICON[P.icon]){c.save();c.translate(0,-200);c.scale(0.5,0.5);ICON[P.icon](c,t);c.restore()}
  (P.lines||[]).forEach((l,i)=>{const at=l.at?S.A(l.at):S.start+0.4+i*0.5;const a=eout((t-at)/0.35);txt(c,l.text,0,(P.icon?40:-160)+i*110,l.size||66,C(l.color||'white'),{alpha:a,maxW:820,stroke:4});S.ev(at,'pop',0.6)});c.restore();c.restore();
  S.ev(S.start,'whoosh',0.4)};
SCN.split=(c,t,S)=>{// P.left/right {title,color,icon,lines,at}
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'dark');headline(c,lt,P,320);
  [['left',P.left,0],['right',P.right,1]].forEach(([k,D,i])=>{const at=D.at?S.A(D.at):S.start+0.2+i*0.5;if(t<at-0.02)return;const a=eout((t-at)/0.45);const x=i?810:270;
    c.save();c.translate(lerp(i?1400:-400,x,a),920);panel(c,-245,-460,490,920,{stroke:D.color});c.fillStyle=C(D.color);rr(c,-245,-460,490,110,30);c.fill();txt(c,D.title,0,-405,48,'#fff',{maxW:450});
    if(D.icon&&ICON[D.icon]){c.save();c.translate(0,-170);c.scale(0.5,0.5);ICON[D.icon](c,t);c.restore()}
    (D.lines||[]).forEach((l,j)=>{const la=l.at?S.A(l.at):at+0.4+j*0.35;txt(c,l.text||l,0,40+j*96,l.size||42,C(l.color||'white'),{alpha:clamp((t-la)/0.3),w:700,maxW:440})});c.restore();S.ev(at,'whoosh',0.4)});
  S.ev(S.start,'whoosh',0.3)};
SCN.timeline=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'blue');headline(c,lt,P,320);
  const pts=P.points,n=pts.length,x0=140,x1=940,y=960;c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();
  const ats=pts.map((p,i)=>p.at?S.A(p.at):S.start+0.3+i*0.8);const cur=ats.filter(a=>t>=a).length-1;const prog=cur<0?0:K(t,ats.map((a,i)=>[a,i/(n-1)]));
  c.strokeStyle=C('saff');c.beginPath();c.moveTo(x0,y);c.lineTo(lerp(x0,x1,prog),y);c.stroke();
  pts.forEach((p,i)=>{const x=lerp(x0,x1,i/(n-1));const on=t>=ats[i];c.fillStyle=on?C(p.color||'saff'):'#334155';c.beginPath();c.arc(x,y,on?30:20,0,7);c.fill();
    const k=back((t-ats[i])/0.4);if(on){txt(c,p.label,x,y+(i%2?110:-110),46,'#fff',{scale:k,maxW:300});if(p.sub)txt(c,p.sub,x,y+(i%2?170:-170),36,C(p.color||'saff'),{scale:k,w:700,maxW:320});
      if(p.big)txt(c,p.big,540,1350,p.bigSize||90,C(p.color||'saff'),{scale:k,stroke:10,maxW:960})}S.ev(ats[i],'pop')});
  S.ev(S.start,'whoosh',0.4)};
SCN.dots=(c,t,S)=>{// probability grid: P.n lit of 100
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'dark');headline(c,lt,P,330);const at=P.at?S.A(P.at):S.start+0.6;
  for(let i=0;i<100;i++){const r=Math.floor(i/10),cc=i%10;const x=225+cc*70,y=520+r*70;const lit=i<P.n;const k=eout((t-S.start-0.1-i*0.008)/0.3);if(k<=0)continue;
    const on=lit&&t>at+i*0.02;c.fillStyle=on?C(P.color||'green'):'rgba(255,255,255,.14)';c.beginPath();c.arc(x,y,26*k,0,7);c.fill();if(on)glow(c,x,y,50,hex2rgb(P.color||'green'),0.4)}
  txt(c,P.big||(P.n+'%'),540,1300,140,C(P.color||'green'),{scale:back((t-at)/0.45),stroke:10});if(P.sub)txt(c,P.sub,540,1420,50,'#e2e8f0',{alpha:clamp((t-at-0.3)/0.3),w:700,maxW:960});
  S.ev(at,'hit',0.5);S.ev(S.start,'whoosh',0.4)};
SCN.calendar=(c,t,S)=>{// P.days [{d,closed,label}], P.decayPer (₹ per day) P.from
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'teal');headline(c,lt,P,320);const days=P.days,n=days.length,cw=Math.min(180,900/n-14);let prem=P.from||100;
  days.forEach((d,i)=>{const at=d.at?S.A(d.at):S.start+0.3+i*((S.dur-0.8)/n);const on=t>=at;const x=540+(i-(n-1)/2)*(cw+14);
    c.save();c.translate(x,720);const k=on?back((t-at)/0.35):0.85;c.scale(k,k);c.fillStyle=d.closed?'#334155':'#f8fafc';rr(c,-cw/2,-110,cw,220,20);c.fill();c.fillStyle=d.closed?'#475569':C('blue');rr(c,-cw/2,-110,cw,60,20);c.fill();c.fillRect(-cw/2,-70,cw,20);
    txt(c,d.d,0,-80,30,'#fff',{w:700,maxW:cw-10});txt(c,d.label||'',0,20,d.closed?30:40,d.closed?'#e2e8f0':'#0f172a',{maxW:cw-12});if(d.closed)txt(c,'CLOSED',0,70,24,C('red'),{w:800});c.restore();
    if(on)prem-= (d.decay??P.decayPer??10);if(on)S.ev(at,'tick',0.5)});
  panel(c,190,950,700,240,{stroke:'red'});txt(c,P.label||'Option Premium',540,1010,42,C('muted'),{w:700});txt(c,'₹'+Math.max(0,Math.round(prem)),540,1110,110,prem<(P.from||100)*0.7?C('red'):'#fff',{stroke:6});
  if(P.note)txt(c,P.note,540,1380,54,C(P.noteColor||'saff'),{scale:back((t-(P.noteAt?S.A(P.noteAt):S.start+2))/0.4),stroke:6,maxW:960});S.ev(S.start,'whoosh',0.4)};
SCN.cta=(c,t,S)=>{const P=S.P,lt=S.lt;studio(c,t,P.theme||'blue');c.save();cam(c,540,960,K(lt,[[0,1.1],[4,1.0]]),0);
  const a=eout(lt/0.5);c.save();c.translate(540,lerp(1500,840,a));c.scale(0.9,0.9);c.rotate(lerp(0.3,-0.03,a));c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=60;c.fillStyle='#0f172a';rr(c,-240,-430,480,860,50);c.fill();c.shadowColor='transparent';
  c.fillStyle='#111827';rr(c,-220,-410,440,820,36);c.fill();txt(c,'Share to…',0,-330,40,'#fff',{w:700});
  const fr=P.friends||[['Trader dost','green'],['College group','blue'],['Office team','purple']];
  fr.forEach(([nm,col],i)=>{const y=-220+i*130;const sel=i===0&&lt>1.0;c.fillStyle=sel?'rgba(34,197,94,.2)':'rgba(255,255,255,.05)';rr(c,-200,y-50,400,100,24);c.fill();c.fillStyle=C(col);c.beginPath();c.arc(-140,y,34,0,7);c.fill();txt(c,nm,-90,y,34,'#fff',{align:'left',w:700,maxW:270});if(sel)check(c,160,y,1,C('green'))});
  c.fillStyle=lt>1.3?C('green'):'#1e293b';rr(c,-180,250,360,90,45);c.fill();txt(c,'SEND',0,296,44,'#fff');c.restore();
  if(lt>1.4){const q=eio((lt-1.4)/1.2);const x=lerp(540,1300,q),y=lerp(1100,200,q)-Math.sin(q*Math.PI)*200;c.save();c.translate(x,y);c.rotate(-0.6);c.fillStyle='#fff';c.beginPath();c.moveTo(60,0);c.lineTo(-50,-36);c.lineTo(-20,0);c.lineTo(-50,36);c.closePath();c.fill();c.restore()}
  c.restore();const fb=back((lt-2.0)/0.5);c.save();c.translate(540,1340);c.scale(fb*(1+0.04*Math.sin(t*7)),fb*(1+0.04*Math.sin(t*7)));c.fillStyle=C('saff');rr(c,-260,-70,520,140,70);c.fill();txt(c,P.button||'FOLLOW करो',0,4,64,'#1a1203');c.restore();
  txt(c,P.title||'दोस्त को भेजो!',540,320,90,'#fff',{scale:back(lt/0.4),stroke:8,maxW:960});
  S.ev(S.start,'whoosh',0.5);S.ev(S.start+1.0,'click',0.7);S.ev(S.start+1.35,'click',0.7);S.ev(S.start+1.4,'whoosh',0.7);S.ev(S.start+2.0,'pop')};
SCN.icon=(c,t,S)=>{// big icon metaphor with title + sub lines
  const P=S.P,lt=S.lt;studio(c,t,P.theme||'blue');headline(c,lt,P,330);c.save();cam(c,540,960,K(lt,[[0,1.12],[S.dur,1.0]]),0);
  const k=back((lt-0.1)/0.5);c.save();c.translate(540,880);c.scale(k*(P.scale||1),k*(P.scale||1));glow(c,0,0,340,hex2rgb(P.glow||'saff'),0.3);if(ICON[P.icon])ICON[P.icon](c,t);c.restore();c.restore();
  (P.lines||[]).forEach((l,i)=>{const at=l.at?S.A(l.at):S.start+0.5+i*0.5;if(t<at)return;txt(c,l.text,540,(l.y||1250)+i*(l.y?0:110),l.size||64,C(l.color||'white'),{scale:back((t-at)/0.4),stroke:8,maxW:960});S.ev(at,'pop')});
  S.ev(S.start,'whoosh',0.4)};
