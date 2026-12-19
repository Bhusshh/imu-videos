// ================= IMU v2 — premium "glass UI" motion-graphics scene library =================
// Dark obsidian background, translucent glass cards, teal/mint = good, red = danger, amber = neutral.
// Every element enters on a spoken anchor word; scenes keep moving (slow camera push, pulses, particles).
Object.assign(COL,{teal:'#00E5FF',mint:'#00FFA3',vred:'#FF3B5C',amber:'#FF9F1C',vmute:'#8B95A7',ink:'#07080B'});
const V={bg0:'#07080B',bg1:'#0C1018',card:'rgba(18,21,29,.86)',line:'rgba(255,255,255,.09)',txt:'#F1F5F9',mute:'#8B95A7'};
const RV=rnd(23);const DOTS=[];for(let i=0;i<70;i++)DOTS.push([RV()*W,RV()*H,0.8+RV()*2.2,RV()*6.28,0.15+RV()*0.5]);

function bg2(c,t,acc='teal'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,V.bg0);g.addColorStop(.5,V.bg1);g.addColorStop(1,V.bg0);c.fillStyle=g;c.fillRect(0,0,W,H);
  const a=hex2rgb(acc);glow(c,540+260*Math.sin(t*0.23),700+160*Math.cos(t*0.19),900,a,0.13);glow(c,540-300*Math.cos(t*0.17),1300+120*Math.sin(t*0.21),800,'0,229,255',0.06);
  c.save();c.fillStyle='rgba(255,255,255,.055)';const o=(t*10)%54;for(let y=-54+o;y<H;y+=54)for(let x=27;x<W;x+=54){c.beginPath();c.arc(x,y,1.6,0,7);c.fill()}c.restore();
  for(const[x,y,r,ph,al]of DOTS){c.fillStyle=`rgba(${a},${al*0.35*(0.6+0.4*Math.sin(t*1.5+ph))})`;c.beginPath();c.arc(x,(y-t*16*al+H)%H,r,0,7);c.fill()}}
function push(c,S,z=0.035){const k=1+z*eio(S.lt/Math.max(1,S.dur));c.translate(540,900);c.scale(k,k);c.translate(-540,-900)}
function shake(c,t,at,amp=14,dur=0.35){const p=(t-at)/dur;if(p<0||p>1)return;const d=amp*(1-p);c.translate(Math.sin(t*90)*d,Math.cos(t*77)*d)}
function glass(c,x,y,w,h,{col='teal',a=1,r=28,bar=false,glowA=0.0,fill=V.card}={}){if(a<=0.01)return;c.save();c.globalAlpha*=a;
  if(glowA>0)glow(c,x+w/2,y+h/2,Math.max(w,h)*0.75,hex2rgb(col),glowA);
  c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=50;c.shadowOffsetY=18;c.fillStyle=fill;rr(c,x,y,w,h,r);c.fill();c.shadowColor='transparent';
  const s=c.createLinearGradient(0,y,0,y+h*0.5);s.addColorStop(0,'rgba(255,255,255,.07)');s.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=s;rr(c,x,y,w,h,r);c.fill();
  c.lineWidth=2;c.strokeStyle=V.line;rr(c,x,y,w,h,r);c.stroke();c.strokeStyle=`rgba(${hex2rgb(col)},.55)`;c.lineWidth=2.5;rr(c,x+1,y+1,w-2,h-2,r);c.stroke();
  if(bar){c.fillStyle=C(col);rr(c,x,y+18,7,h-36,4);c.fill()}c.restore()}
function chip(c,x,y,text,col='teal',{a=1,s=1,size=34,dark=true}={}){if(a<=0.01||s<=0.01)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);c.font=font(size,800);const w=c.measureText(text).width+size*1.4,h=size*1.75;
  c.fillStyle=dark?`rgba(${hex2rgb(col)},.16)`:C(col);rr(c,-w/2,-h/2,w,h,h/2);c.fill();c.strokeStyle=`rgba(${hex2rgb(col)},.7)`;c.lineWidth=2;rr(c,-w/2,-h/2,w,h,h/2);c.stroke();c.restore();
  txt(c,text,x,y+2,size,dark?C(col):'#07080B',{alpha:a,scale:s,w:800})}
// rich text: *word* = highlighted in accent colour. Centered at x.
function rtxt(c,s,x,y,sz,{col='#fff',hi='teal',alpha=1,scale=1,maxW=980,stroke=10,w=800}={}){if(alpha<=0.01||!s)return;const parts=String(s).split('*');c.save();c.font=font(sz,w);
  let tot=parts.reduce((a,p)=>a+c.measureText(p).width,0);if(tot>maxW){sz*=maxW/tot;c.font=font(sz,w);tot=parts.reduce((a,p)=>a+c.measureText(p).width,0)}c.restore();
  c.save();c.translate(x,y);c.scale(scale,scale);let xx=-tot/2;parts.forEach((p,i)=>{c.font=font(sz,w);const pw=c.measureText(p).width;
    if(i%2===1){glow(c,xx+pw/2,0,pw*0.7,hex2rgb(hi),0.18*alpha)}txt(c,p,xx,0,sz,i%2?C(hi):col,{align:'left',alpha,stroke,sc:'#05060a',w});xx+=pw});c.restore()}
function kick2(c,S,text,col='teal',y=340){if(S.P&&S.P.head){const k=eout(S.lt/0.3);c.save();c.globalAlpha=k;c.fillStyle='rgba(18,21,29,.9)';rr(c,90,y-40,900,80,40);c.fill();c.strokeStyle=`rgba(${hex2rgb(S.P.headCol||col)},.7)`;c.lineWidth=3;rr(c,90,y-40,900,80,40);c.stroke();c.restore();rtxt(c,S.P.head,540,y+2,42,{alpha:k,hi:S.P.headCol||'amber',stroke:0,maxW:840});return}if(!text)return;const k=back(S.lt/0.4);chip(c,540,y,text,col,{a:clamp(S.lt/0.25),s:k,size:32})}
function title2(c,S,text,y=440,sz=78,hi='teal'){if(!text)return;const k=eout((S.lt-0.1)/0.45);rtxt(c,text,540,y+(1-k)*30,sz,{alpha:k,hi})}
function ring(c,x,y,r,p,col,lw=14,bg=true){if(bg){c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=lw;c.beginPath();c.arc(x,y,r,0,7);c.stroke()}
  if(p<=0)return;c.save();c.strokeStyle=C(col);c.lineWidth=lw;c.lineCap='round';c.shadowColor=C(col);c.shadowBlur=24;c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(p));c.stroke();c.restore()}
function shock(c,x,y,t,at,col='teal',r0=60,r1=420){const p=(t-at)/0.7;if(p<0||p>1)return;c.save();c.strokeStyle=`rgba(${hex2rgb(col)},${0.7*(1-p)})`;c.lineWidth=8*(1-p)+1;c.beginPath();c.arc(x,y,lerp(r0,r1,eout(p)),0,7);c.stroke();c.restore()}
function burst(c,x,y,t,at,col='mint',n=26){const p=(t-at)/0.9;if(p<0||p>1)return;const r=rnd(Math.floor(at*100)+3);for(let i=0;i<n;i++){const a=r()*6.28,sp=200+r()*420,d=sp*eout(p);c.fillStyle=i%3?C(col):'#fff';c.globalAlpha=1-p;c.save();c.translate(x+Math.cos(a)*d,y+Math.sin(a)*d+220*p*p);c.rotate(a+p*8);c.fillRect(-7,-3,14,6);c.restore()}c.globalAlpha=1}
const T2=x=>{x=Math.max(0,x);const h=Math.floor(x)%24,m=Math.round((x%1)*60);const hh=h%12||12;return hh+(m?':'+String(m).padStart(2,'0'):'')+(h<12?' AM':' PM')};

// ---------- vector glyphs (drawn at x,y, size s ~ 1 => ~120px) ----------
function glyph(c,name,x,y,s=1,col='teal',t=0){c.save();c.translate(x,y);c.scale(s,s);const K=C(col);c.strokeStyle=K;c.fillStyle=K;c.lineWidth=9;c.lineCap='round';c.lineJoin='round';
  const L=(...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
  switch(name){
  case'clock':c.beginPath();c.arc(0,0,52,0,7);c.stroke();c.save();c.rotate(t*2);L(0,0,0,-34);c.restore();c.save();c.rotate(t*0.2+1.2);L(0,0,0,-24);c.restore();break;
  case'globe':c.beginPath();c.arc(0,0,52,0,7);c.stroke();c.beginPath();c.ellipse(0,0,22,52,0,0,7);c.stroke();L(-52,0,52,0);L(-44,-26,44,-26);L(-44,26,44,26);break;
  case'phone':rr(c,-32,-58,64,116,14);c.stroke();L(-10,44,10,44);c.globalAlpha=0.35;rr(c,-22,-44,44,76,6);c.fill();break;
  case'up':L(-50,40,-14,0,10,22,50,-30);L(22,-30,50,-30,50,-2);break;
  case'down':L(-50,-30,-14,10,10,-12,50,40);L(22,40,50,40,50,12);break;
  case'warn':c.beginPath();c.moveTo(0,-54);c.lineTo(56,46);c.lineTo(-56,46);c.closePath();c.stroke();L(0,-18,0,12);c.beginPath();c.arc(0,30,5,0,7);c.fill();break;
  case'bank':c.beginPath();c.moveTo(-58,-18);c.lineTo(0,-54);c.lineTo(58,-18);c.closePath();c.stroke();for(const xx of[-36,-12,12,36])L(xx,-6,xx,34);L(-60,48,60,48);break;
  case'moon':c.beginPath();c.arc(0,0,46,0.6,5.7);c.arc(22,-6,36,4.9,1.3,true);c.closePath();c.fill();break;
  case'sun':c.beginPath();c.arc(0,0,26,0,7);c.fill();for(let i=0;i<8;i++){const a=i*0.785+t*0.5;L(Math.cos(a)*38,Math.sin(a)*38,Math.cos(a)*54,Math.sin(a)*54)}break;
  case'bolt':c.beginPath();c.moveTo(10,-58);c.lineTo(-30,6);c.lineTo(0,6);c.lineTo(-10,58);c.lineTo(32,-8);c.lineTo(2,-8);c.closePath();c.fill();break;
  case'users':c.beginPath();c.arc(-20,-18,20,0,7);c.stroke();c.beginPath();c.arc(-20,40,34,Math.PI,0);c.stroke();c.beginPath();c.arc(26,-8,16,0,7);c.stroke();c.beginPath();c.arc(30,38,26,Math.PI*1.1,0);c.stroke();break;
  case'doc':rr(c,-40,-54,80,108,10);c.stroke();L(-22,-24,22,-24);L(-22,0,22,0);L(-22,24,8,24);break;
  case'check':L(-34,2,-10,26,36,-24);break;
  case'cross':L(-28,-28,28,28);L(28,-28,-28,28);break;
  case'chart':L(-54,50,54,50);L(-54,50,-54,-50);L(-38,22,-12,-4,12,14,44,-34);break;
  case'spread':L(-50,-16,50,-16);L(-50,16,50,16);L(-30,-34,-50,-16,-30,2);L(30,-2,50,16,30,34);break;
  case'rupee':txt(c,'₹',0,4,110,K,{w:800});break;
  case'dollar':txt(c,'$',0,4,110,K,{w:800});break;
  case'crypto':c.beginPath();c.arc(0,0,52,0,7);c.stroke();txt(c,'24/7',0,3,34,K,{w:800});break;
  case'india':txt(c,'IN',0,4,64,K,{w:800});c.beginPath();c.arc(0,0,52,0,7);c.stroke();break;
  case'us':txt(c,'US',0,4,64,K,{w:800});c.beginPath();c.arc(0,0,52,0,7);c.stroke();break;
  case'bookmark':c.beginPath();c.moveTo(-30,-50);c.lineTo(30,-50);c.lineTo(30,52);c.lineTo(0,28);c.lineTo(-30,52);c.closePath();c.fill();break;
  case'sleep':txt(c,'Z',-18,18,60,K,{w:800});txt(c,'z',22,-14,44,K,{w:800});txt(c,'z',44,-40,30,K,{w:800});break;
  case'note':c.save();c.rotate(-0.12);c.fillStyle='#16a34a';rr(c,-70,-38,140,76,10);c.fill();c.strokeStyle='#bbf7d0';c.lineWidth=4;rr(c,-62,-30,124,60,8);c.stroke();txt(c,'₹',0,3,44,'#ecfdf5',{w:800});c.restore();break;
  case'gold':c.fillStyle='#f5b301';c.beginPath();c.moveTo(-60,30);c.lineTo(60,30);c.lineTo(40,-22);c.lineTo(-40,-22);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.moveTo(-36,-16);c.lineTo(-6,-16);c.lineTo(-16,22);c.lineTo(-50,22);c.closePath();c.fill();break;
  case'card':c.fillStyle=K;rr(c,-62,-40,124,80,12);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-62,-22,124,16);c.fillStyle='#fde68a';rr(c,-44,6,26,18,4);c.fill();break;
  case'shield':c.beginPath();c.moveTo(0,-56);c.lineTo(46,-38);c.lineTo(40,14);c.quadraticCurveTo(28,42,0,56);c.quadraticCurveTo(-28,42,-40,14);c.lineTo(-46,-38);c.closePath();c.stroke();L(-18,0,-4,16,22,-14);break;
  case'lock':rr(c,-40,-6,80,62,10);c.fill();c.beginPath();c.arc(0,-10,26,Math.PI,0);c.stroke();L(-26,-10,-26,-6);L(26,-10,26,-6);break;
  case'piggy':c.beginPath();c.ellipse(0,6,56,40,0,0,7);c.fill();c.beginPath();c.arc(48,-2,14,0,7);c.fill();c.fillRect(-36,36,14,20);c.fillRect(18,36,14,20);c.fillStyle='#07080B';c.fillRect(-14,-36,28,6);c.beginPath();c.arc(22,-6,5,0,7);c.fill();break;
  case'coins':for(let i=0;i<4;i++){c.fillStyle=i%2?'#f59e0b':'#fbbf24';c.beginPath();c.ellipse(0,36-i*18,46,14,0,0,7);c.fill();c.strokeStyle='#92400e';c.lineWidth=3;c.stroke()}break;
  case'seesaw':{const a=Math.sin(t*1.5)*0.18;L(-10,50,0,30,10,50);c.save();c.translate(0,30);c.rotate(a);L(-60,0,60,0);c.fillStyle=K;rr(c,-62,-26,30,26,6);c.fill();rr(c,32,-34,30,34,6);c.fill();c.restore();break}
  case'gift':rr(c,-46,-10,92,62,8);c.fill();c.fillStyle='#07080B';c.fillRect(-6,-10,12,62);c.strokeStyle=K;L(-46,-18,46,-18);c.beginPath();c.arc(-14,-30,14,0,7);c.arc(14,-30,14,0,7);c.stroke();break;
  case'idcard':rr(c,-62,-42,124,84,10);c.stroke();c.beginPath();c.arc(-30,-6,16,0,7);c.fill();L(4,-14,44,-14);L(4,8,36,8);L(-50,28,44,28);break;
  default:txt(c,name,0,4,60,K,{w:800})}
  c.restore()}
function iconTile(c,x,y,sz,name,col,t,a=1,s=1){if(a<=0.01)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);c.fillStyle=`rgba(${hex2rgb(col)},.15)`;rr(c,-sz/2,-sz/2,sz,sz,sz*0.26);c.fill();
  c.strokeStyle=`rgba(${hex2rgb(col)},.6)`;c.lineWidth=2;rr(c,-sz/2,-sz/2,sz,sz,sz*0.26);c.stroke();glyph(c,name,0,0,sz/170,col,t);c.restore()}

// ---------- AI illustration images (WORK/img/<name>.png|jpg listed in DATA.images) ----------
const IMG={};window.IMGS_READY=true;
window.loadImgs=function(){const L=(window.DATA&&DATA.images)||[];if(!L.length){window.IMGS_READY=true;return}window.IMGS_READY=false;let n=0;
  L.forEach(f=>{const im=new Image();im.onload=im.onerror=()=>{if(++n>=L.length)window.IMGS_READY=true};im.src='img/'+f;IMG[f.replace(/\.[a-z]+$/,'')]=im})};
// draw an image as a rounded glowing card with soft edge fade + Ken Burns
function imgCard(c,name,cx,cy,w,t,lt,{col='teal',a=1,zoom=0.06,dur=6,r=40,pan=0}={}){const im=IMG[name];if(!im||!im.complete||!im.naturalWidth||a<=0.01)return;
  const ar=im.naturalHeight/im.naturalWidth,h=w*ar,k=1+zoom*eio(clamp(lt/dur));c.save();c.globalAlpha*=a;glow(c,cx,cy,w*0.7,hex2rgb(col),0.22);
  c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=60;c.shadowOffsetY=24;c.fillStyle='#0B1118';rr(c,cx-w/2,cy-h/2,w,h,r);c.fill();c.shadowColor='transparent';
  c.save();rr(c,cx-w/2,cy-h/2,w,h,r);c.clip();const dw=w*k,dh=h*k;c.drawImage(im,cx-dw/2+pan*w*0.03*eio(clamp(lt/dur)),cy-dh/2,dw,dh);
  const g=c.createLinearGradient(0,cy+h*0.25,0,cy+h/2);g.addColorStop(0,'rgba(11,17,24,0)');g.addColorStop(1,'rgba(11,17,24,.55)');c.fillStyle=g;c.fillRect(cx-w/2,cy-h/2,w,h);c.restore();
  c.strokeStyle=`rgba(${hex2rgb(col)},.55)`;c.lineWidth=3;rr(c,cx-w/2,cy-h/2,w,h,r);c.stroke();c.restore();return h}

// ---------- scenes ----------
// HOOK: big counting number + rich title + icon with orbit + chips
SCN.vhook=(c,t,S)=>{const P=S.P,lt=S.lt,acc=P.col||'vred';bg2(c,t,acc);c.save();push(c,S,0.05);
  const hitAt=S.start+0.4+(P.countDur||1.4);shake(c,t,hitAt);kick2(c,S,P.kicker,acc);
  if(P.from!=null){const k=eio((lt-0.4)/(P.countDur||1.4));const v=P.from+(P.to-P.from)*k;glow(c,540,600,420,hex2rgb(acc),0.25+0.1*Math.sin(t*6));
    txt(c,v.toFixed(P.dec??0)+(P.unit||''),540,600,P.size||250,'#fff',{stroke:14,sc:'#05060a',shadow:40,scale:k>=1?1+0.06*Math.max(0,1-(t-hitAt)/0.3):1});shock(c,540,600,t,hitAt,acc)}
  else if(P.bigText){const k=back((lt-0.3)/0.5);rtxt(c,P.bigText,540,600,P.size||170,{scale:k,alpha:clamp((lt-0.3)/0.2),hi:acc})}
  if(P.label)txt(c,P.label,540,770,40,V.mute,{alpha:clamp((lt-0.6)/0.3),w:700,maxW:900});
  if(P.badge){const b=back((t-hitAt)/0.4);if(t>=hitAt)chip(c,540,860,P.badge,acc,{s:b,size:48,dark:false})}
  if(P.icon){const ia=eout((lt-0.5)/0.5);c.save();c.globalAlpha=ia;c.strokeStyle=`rgba(${hex2rgb(acc)},.35)`;c.lineWidth=3;c.setLineDash([10,14]);c.lineDashOffset=-t*40;c.beginPath();c.arc(540,1130,170,0,7);c.stroke();c.setLineDash([]);
    for(let i=0;i<3;i++){const a=t*1.2+i*2.09;c.fillStyle=C(i?'teal':acc);c.beginPath();c.arc(540+Math.cos(a)*170,1130+Math.sin(a)*170,9,0,7);c.fill()}c.restore();iconTile(c,540,1130,200,P.icon,acc,t,ia,0.8+0.2*ia)}
  if(P.sub){const at=S.A(P.subAt);if(t>=at)rtxt(c,P.sub,540,1380,84,{scale:back((t-at)/0.4),alpha:clamp((t-at)/0.2),hi:'amber'});S.ev(at,'pop',0.7)}
  c.restore();S.ev(S.start+0.05,'riser',0.8);S.ev(hitAt,'boom',1);S.ev(hitAt,'hit',0.6)};

// LIST of glass cards with icon tiles (2–4 items)
SCN.vcards=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const n=P.items.length,h=n>3?200:230,gap=n>3?28:40,top=P.top||(n>3?520:560);let last=-1;P.items.forEach((it,i)=>{if(t>=S.A(it.at))last=i});
  P.items.forEach((it,i)=>{const st=S.A(it.at);if(t<st)return;const k=eout((t-st)/0.45),y=top+i*(h+gap),col=it.col||acc;c.save();c.translate((1-k)*260,0);
    glass(c,80,y,920,h,{col,a:k,bar:true,glowA:i===last?0.10+0.05*Math.sin(t*5):0});iconTile(c,190,y+h/2,130,it.icon||'check',col,t,k,0.6+0.4*back((t-st)/0.45));
    txt(c,it.text,290,y+(it.sub?h/2-26:h/2),it.size||50,'#fff',{align:'left',alpha:k,w:800,maxW:680});if(it.sub)txt(c,it.sub,290,y+h/2+34,34,C(col),{align:'left',alpha:k,w:700,maxW:680});
    if(it.value)txt(c,it.value,960,y+h/2,56,C(col),{align:'right',alpha:k,w:800});c.restore();S.ev(st,'click',0.8);S.ev(st,'whoosh',0.3)});
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){const k=back((t-at)/0.4);chip(c,540,P.footY||1420,P.foot.text,P.foot.col||'amber',{s:k,size:38});S.ev(at,'pop',0.6)}}
  if(P.src)txt(c,P.src,540,1470,26,V.mute,{w:600,maxW:960,alpha:clamp(S.lt/0.6)});c.restore()};

// FLOW: vertical chain of nodes with animated connectors + packets
SCN.vflow=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const n=P.nodes.length,ys=n===3?[600,900,1200]:[640,1100],X=540;
  P.nodes.forEach((nd,i)=>{const st=S.A(nd.at);if(t<st)return;const k=back((t-st)/0.45),y=ys[i],col=nd.col||acc;
    if(i>0){const y0=ys[i-1]+95,y1=y-95,p=eout((t-st)/0.4);c.save();c.strokeStyle=`rgba(${hex2rgb(col)},.6)`;c.lineWidth=5;c.setLineDash([12,12]);c.lineDashOffset=-t*60;c.beginPath();c.moveTo(X,y0);c.lineTo(X,lerp(y0,y1,p));c.stroke();c.restore();
      for(let j=0;j<2;j++){const q=((t*0.9+j*0.5)%1);if(p>=1){glow(c,X,lerp(y0,y1,q),36,hex2rgb(col),0.7);c.fillStyle=C(col);c.beginPath();c.arc(X,lerp(y0,y1,q),8,0,7);c.fill()}}}
    c.save();c.translate(X,y);c.scale(k,k);glass(c,-400,-95,800,190,{col,glowA:0.08});c.restore();iconTile(c,X-300,y,120,nd.icon||'check',col,t,clamp((t-st)/0.2),k);
    txt(c,nd.label,X-210,y-(nd.sub?24:0),54,'#fff',{align:'left',alpha:clamp((t-st)/0.25),w:800,maxW:560});if(nd.sub)txt(c,nd.sub,X-210,y+36,34,C(col),{align:'left',alpha:clamp((t-st)/0.25),w:700,maxW:560});
    S.ev(st,'pop',0.7)});
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,1420,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:38});S.ev(at,'ding',0.6)}}c.restore()};

// CLOCKS: two (or one) analog clocks sweeping to a time — great for time-zone stories
SCN.vclocks=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const n=P.clocks.length,xs=n===1?[540]:[290,790];
  P.clocks.forEach((ck,i)=>{const st=S.A(ck.at);if(t<st)return;const k=back((t-st)/0.45),x=xs[i],y=830,R=180,col=ck.col||acc,p=eio((t-st-0.2)/1.3),hrs=lerp(ck.from??12,ck.h+ck.m/60,p);
    c.save();c.translate(x,y);c.scale(k,k);glass(c,-R-40,-R-40,2*R+80,2*R+80,{col,r:R+40,glowA:0.12});
    for(let j=0;j<12;j++){const a=j*Math.PI/6;c.strokeStyle=j%3?'rgba(255,255,255,.25)':C(col);c.lineWidth=j%3?4:8;c.beginPath();c.moveTo(Math.sin(a)*(R-10),-Math.cos(a)*(R-10));c.lineTo(Math.sin(a)*(R-30),-Math.cos(a)*(R-30));c.stroke()}
    const ha=(hrs%12)/12*Math.PI*2,ma=(hrs%1)*Math.PI*2;c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(ha)*95,-Math.cos(ha)*95);c.stroke();
    c.strokeStyle=C(col);c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(ma)*140,-Math.cos(ma)*140);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(0,0,14,0,7);c.fill();
    const night=((ck.h+24)%24)>=19||((ck.h+24)%24)<6;glyph(c,night?'moon':'sun',0,-R-95,0.7,night?'amber':'amber',t);c.restore();
    txt(c,ck.city,x,y+R+80,48,'#fff',{alpha:clamp((t-st)/0.3),w:800});txt(c,T2(hrs),x,y+R+140,60,C(col),{alpha:clamp((t-st-0.3)/0.3),w:800});if(ck.sub)txt(c,ck.sub,x,y+R+196,30,V.mute,{alpha:clamp((t-st-0.5)/0.3),w:700,maxW:440});
    S.ev(st,'pop',0.7);S.ev(st+0.2,'tick',0.5);S.ev(st+1.5,'ding',0.5)});
  if(n===2&&P.link){const at=S.A(P.link.at);if(t>=at){const k=back((t-at)/0.35);chip(c,540,830,'=',P.link.col||'amber',{s:k,size:60,dark:false})}}
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,1440,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:38});S.ev(at,'pop',0.6)}}c.restore()};

// DAY BAR: 24-hour IST strips (segments fill left→right) + highlight band (e.g. NSE hours)
SCN.vday=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const x0=110,x1=970,X=h=>x0+(x1-x0)*h/24,a0=clamp(S.lt/0.4);
  P.rows.forEach((r,i)=>{const y=640+i*300,st=S.A(r.at);txt(c,r.label,x0,y-70,44,'#fff',{align:'left',alpha:a0,w:800});
    c.save();c.globalAlpha=a0;c.fillStyle='rgba(255,255,255,.06)';rr(c,x0,y-36,x1-x0,72,36);c.fill();c.restore();
    for(let h=0;h<=24;h+=6){txt(c,['12AM','6AM','12PM','6PM','12AM'][h/6],X(h),y+70,26,V.mute,{alpha:a0,w:700})}
    if(t<st)return;const p=eio((t-st)/1.1),col=r.col||acc;let tot=0;r.segs.forEach(([a,b])=>tot+=b-a);let acc2=0;
    r.segs.forEach(([a,b])=>{const len=b-a,q=clamp((p*tot-acc2)/len);acc2+=len;if(q<=0)return;const xa=X(a),xb=X(a+len*q);c.save();c.shadowColor=C(col);c.shadowBlur=26;c.fillStyle=C(col);rr(c,xa,y-30,Math.max(8,xb-xa),60,30);c.fill();c.restore()});
    txt(c,r.value||'',x1,y-70,52,C(col),{align:'right',alpha:clamp((t-st)/0.3),w:800});S.ev(st,'whoosh',0.5);S.ev(st+1.1,'ding',0.5)});
  if(P.band){const at=S.A(P.band.at);if(t>=at){const k=eout((t-at)/0.5),xa=X(P.band.from),xb=X(P.band.to),yb=640-120,ye=640+(P.rows.length-1)*300+50;
    c.save();c.globalAlpha=k;c.fillStyle='rgba(255,159,28,.13)';c.fillRect(xa,yb,xb-xa,ye-yb);c.strokeStyle=C('amber');c.lineWidth=3;c.setLineDash([10,8]);c.strokeRect(xa,yb,xb-xa,ye-yb);c.restore();
    chip(c,(xa+xb)/2,ye+90,P.band.label,'amber',{s:back((t-at)/0.4),size:36});S.ev(at,'pop',0.7)}}
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){rtxt(c,P.foot.text,540,1440,50,{alpha:clamp((t-at)/0.3),hi:'amber'});}}c.restore()};

// SOURCE card: looks like a document/web page with a highlighter sweep on the key line
SCN.vsource=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S,0.06);kick2(c,S,P.kicker||'SOURCE',acc);
  const st=S.start+0.15,k=back((t-st)/0.5),x=80,y=440,w=920,h=P.h||(300+(P.lines||[]).length*86+150);c.save();c.translate(540,y+h/2);c.scale(k,k);c.rotate(-0.015*(1-clamp((t-st)/0.6)));c.translate(-540,-(y+h/2));
  glass(c,x,y,w,h,{col:acc,fill:'rgba(240,244,250,.97)',glowA:0.12});c.fillStyle='#0f172a';rr(c,x,y,w,110,28);c.fill();c.fillRect(x,y+60,w,50);
  c.fillStyle=C(acc);c.beginPath();c.arc(x+70,y+55,30,0,7);c.fill();txt(c,P.logo||'•',x+70,y+57,26,'#07080B',{w:800});txt(c,P.org,x+120,y+55,38,'#fff',{align:'left',w:800,maxW:520});
  c.fillStyle='rgba(255,255,255,.1)';rr(c,x+620,y+30,270,50,25);c.fill();txt(c,P.url||'',x+755,y+56,24,'#cbd5e1',{w:600,maxW:250});
  txt(c,P.title,x+50,y+190,48,'#0f172a',{align:'left',w:800,maxW:820});
  (P.lines||[]).forEach((ln,i)=>{const ly=y+290+i*86,hi=P.hi&&P.hi.index===i;if(hi){const at=S.A(P.hi.at),q=eio((t-at)/0.6);if(t>=at){c.fillStyle='rgba(255,214,0,.55)';c.fillRect(x+40,ly-34,(w-80)*q,68);S.ev(at,'swipe',0.7)}}
    txt(c,ln,x+50,ly,hi?42:38,hi?'#0f172a':'#334155',{align:'left',w:hi?800:600,maxW:820})});
  c.restore();if(P.stamp){const at=S.A(P.stamp.at);if(t>=at){const sb=1+1.5*(1-eout((t-at)/0.25));c.save();c.translate(800,y+h-90);c.rotate(-0.12);c.scale(sb,sb);c.strokeStyle=C('mint');c.lineWidth=8;rr(c,-170,-55,340,110,14);c.stroke();c.restore();
    txt(c,P.stamp.text,800,y+h-88,48,C('mint'),{rot:-0.12,scale:sb,w:800});S.ev(at,'stamp',0.9)}}
  if(P.src)txt(c,P.src,540,1440,26,V.mute,{w:600,maxW:960});c.restore();S.ev(st,'whoosh',0.5)};

// VERSUS: two cards with values + VS bolt
SCN.vversus=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  [P.left,P.right].forEach((d,i)=>{const st=S.A(d.at);if(t<st)return;const k=back((t-st)/0.45),x=i?780:300,y=900,col=d.col||(i?'mint':'vred');c.save();c.translate(x,y);c.scale(k,k);
    glass(c,-225,-340,450,680,{col,glowA:0.12});c.restore();iconTile(c,x,y-220,120,d.icon||'check',col,t,clamp((t-st)/0.2),k);
    txt(c,d.label,x,y-110,46,C(col),{alpha:clamp((t-st)/0.3),w:800,maxW:400});const num=parseFloat(d.value),cnt=eout((t-st-0.1)/0.9);
    txt(c,isNaN(num)||d.noCount?d.value:(num*cnt).toFixed(d.dec??0)+(d.unit||''),x,y+10,d.size||96,'#fff',{alpha:clamp((t-st)/0.3),w:800,stroke:6,maxW:410});
    (d.lines||[]).forEach((l,j)=>txt(c,l,x,y+130+j*62,34,'#cbd5e1',{alpha:clamp((t-st-0.4-j*0.2)/0.3),w:700,maxW:400}));S.ev(st,'pop',0.7)});
  if(P.vsAt!=null||P.right){const at=P.vsAt?S.A(P.vsAt):S.A(P.right.at);if(t>=at){const k=back((t-at)/0.35);c.save();c.translate(540,900);c.scale(k,k);c.fillStyle='#07080B';c.beginPath();c.arc(0,0,62,0,7);c.fill();c.strokeStyle=C('amber');c.lineWidth=5;c.stroke();c.restore();
    txt(c,'VS',540,902,46,C('amber'),{scale:k,w:800});S.ev(at,'hit',0.5)}}
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){rtxt(c,P.foot.text,540,1420,46,{alpha:clamp((t-at)/0.3),hi:'amber'});S.ev(at,'pop',0.5)}}c.restore()};

// STORY: animated character with moods, speech bubbles, name tag
SCN.vstory=(c,t,S)=>{const P=S.P,acc=P.col||'amber';bg2(c,t,acc);c.save();push(c,S,0.04);kick2(c,S,P.kicker,acc);
  const seq=(P.moods||[[0,'neutral']]).map(([a,m])=>[typeof a==='number'?S.start+a:S.A(a),m]);seq[0][0]=Math.min(seq[0][0],S.start);
  c.save();c.translate(0,120);const ent=eout(S.lt/0.5);c.globalAlpha=ent;rahul(c,t,moodAt(t,seq));c.restore();
  const cur=seq.filter(s=>t>=s[0]).pop();if(cur&&cur[1]==='sad'&&P.sleepy)glyph(c,'sleep',700,800,1,'teal',t);
  chip(c,540,1430,P.name||'Rahul',acc,{a:clamp((S.lt-0.3)/0.3),s:back((S.lt-0.3)/0.4),size:40,dark:false});if(P.tag)txt(c,P.tag,540,1500,32,V.mute,{alpha:clamp((S.lt-0.5)/0.3),w:700});
  (P.bubbles||[]).forEach((b,i)=>{const st=S.A(b.at),en=b.until?S.A(b.until):S.end;if(t<st||t>en+0.2)return;const k=back((t-st)/0.4)*(t>en?1-clamp((t-en)/0.2):1),x=b.side==='left'?320:760,y=b.y||520,col=b.col||'teal';
    c.save();c.translate(x,y);c.scale(k,k);glass(c,-250,-90,500,180,{col,r:40});c.fillStyle=V.card;c.beginPath();c.moveTo(b.side==='left'?60:-60,88);c.lineTo(b.side==='left'?120:-120,88);c.lineTo(b.side==='left'?150:-150,150);c.closePath();c.fill();c.restore();
    if(b.icon)glyph(c,b.icon,x-180,y,0.55*k,col,t);rtxt(c,b.text,x+(b.icon?40:0),y,44,{scale:k,hi:col,maxW:b.icon?380:440,stroke:0});S.ev(st,'pop',0.7)});
  c.restore()};

// QUIZ v2: countdown ring, glass options, confetti on reveal
SCN.vquiz=(c,t,S)=>{const P=S.P;bg2(c,t,'amber');c.save();push(c,S,0.03);kick2(c,S,'QUICK QUIZ','amber');
  const qa=eout(S.lt/0.4);glass(c,70,400,940,240,{col:'amber',a:qa,glowA:0.1});rtxt(c,P.q,540,520,56,{alpha:qa,hi:'amber',maxW:860,stroke:0});
  const rv=S.A(P.revealAt),rk=clamp((t-rv)/0.3),cs=rv-1.6;if(t>=cs&&t<rv){ring(c,920,330,46,1-(t-cs)/1.6,'amber',10);txt(c,String(Math.ceil(rv-t)),920,332,40,'#fff',{w:800})}
  P.options.forEach((o,i)=>{const st=S.A(o.at);if(t<st)return;const k=back((t-st)/0.4),y=790+i*200,ok=i===P.correct,col=rk>0?(ok?'mint':'vred'):'teal',dim=rk>0&&!ok?0.45:1;
    c.save();c.globalAlpha=dim;c.translate(540,y);c.scale(k,k);glass(c,-440,-80,880,160,{col,glowA:rk>0&&ok?0.2:0});c.fillStyle=C(col);c.beginPath();c.arc(-350,0,44,0,7);c.fill();c.restore();
    txt(c,'ABC'[i],190,y+2,46,'#07080B',{scale:k,alpha:dim,w:800});txt(c,o.text,260,y,52,'#fff',{align:'left',scale:1,alpha:clamp((t-st)/0.2)*dim,w:800,maxW:620});
    if(rk>0)glyph(c,ok?'check':'cross',900,y,0.7*back((t-rv)/0.4),ok?'mint':'vred',t);S.ev(st,'tick',0.7)});
  if(rk>0){burst(c,540,790+P.correct*200,t,rv,'mint');rtxt(c,P.answer,540,1400,64,{alpha:rk,scale:back((t-rv)/0.4),hi:'mint'});S.ev(rv,'ding',1)}c.restore()};

// DONUT: share of a whole (e.g. 0.9% overnight volume)
SCN.vdonut=(c,t,S)=>{const P=S.P,acc=P.col||'vred';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const st=S.A(P.at),x=540,y=880,R=250;ring(c,x,y,R,eio((t-S.start)/0.8),'rgba(0,229,255,.35)',70,true);
  if(t>=st){const p=eio((t-st)/1.0),v=P.value*p;ring(c,x,y,R,Math.max(0.012,P.value/100)*p,acc,74,false);shock(c,x,y,t,st+1,acc,R,R+180);
    txt(c,'≈ '+v.toFixed(P.dec??1)+'%',x,y-10,130,'#fff',{w:800,stroke:6});txt(c,P.label,x,y+90,36,C(acc),{w:800,maxW:380});S.ev(st,'riser',0.5);S.ev(st+1,'boom',0.8)}
  if(P.rest)txt(c,P.rest,x,y+R+120,38,V.mute,{alpha:clamp((t-S.start-0.4)/0.4),w:700,maxW:900});
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,1440,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:38});S.ev(at,'pop',0.6)}}c.restore()};

// GRID: 2-column tiles (e.g. app names + charges)
SCN.vgrid=(c,t,S)=>{const P=S.P,acc=P.col||'teal';bg2(c,t,acc);c.save();push(c,S);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  P.items.forEach((it,i)=>{const st=S.A(it.at);if(t<st)return;const k=back((t-st)/0.4),x=i%2?780:300,y=(P.top||620)+Math.floor(i/2)*230,col=it.col||acc;c.save();c.translate(x,y);c.scale(k,k);
    glass(c,-225,-95,450,190,{col,glowA:0.06});c.restore();txt(c,it.text,x,y-(it.sub?26:0),54,'#fff',{scale:k,w:800,maxW:410});if(it.sub)txt(c,it.sub,x,y+40,30,C(col),{scale:k,w:700,maxW:410});S.ev(st,'click',0.8)});
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,P.footY||1340,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:34});S.ev(at,'pop',0.6)}}
  if(P.src)txt(c,P.src,540,1450,26,V.mute,{w:600,maxW:960,alpha:clamp(S.lt/0.6)});c.restore()};

// SECTION card: big '#n' + title + prop (numbered listicle points)
SCN.vsection=(c,t,S)=>{const P=S.P,acc=P.col||'amber',lt=S.lt;bg2(c,t,acc);c.save();push(c,S,0.06);shake(c,t,S.start+0.35,10);
  const k=back(lt/0.45);glow(c,540,760,520,hex2rgb(acc),0.25);txt(c,'#'+P.n,540,700,300,C(acc),{scale:k,stroke:14,sc:'#05060a',w:800});
  rtxt(c,P.title,540,960,P.size||88,{alpha:clamp((lt-0.25)/0.3),scale:0.9+0.1*eout((lt-0.25)/0.4),hi:acc,maxW:960});
  if(P.icon)iconTile(c,540,1230,240,P.icon,acc,t,clamp((lt-0.4)/0.3),back((lt-0.4)/0.45));if(P.sub)txt(c,P.sub,540,1430,40,V.mute,{alpha:clamp((lt-0.6)/0.3),w:700,maxW:940});
  c.restore();S.ev(S.start+0.02,'whoosh',0.7);S.ev(S.start+0.35,'boom',0.6);S.ev(S.start+0.4,'ding',0.5)};

// PROP: one big illustrated object with label + optional count-up value (e.g. ₹100 note, gold bar)
SCN.vprop=(c,t,S)=>{const P=S.P,acc=P.col||'amber',lt=S.lt;bg2(c,t,acc);c.save();push(c,S,0.05);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const fl=Math.sin(t*2)*12,k=back((lt-0.15)/0.5);glow(c,540,860,460,hex2rgb(acc),0.3);c.save();c.translate(540,860+fl);c.rotate(Math.sin(t*1.3)*0.05);c.scale(k,k);glyph(c,P.prop,0,0,P.scale||3.2,acc,t);c.restore();
  (P.tags||[]).forEach((g,i)=>{const at=S.A(g.at);if(t<at)return;const gx=i%2?820:260,gy=640+Math.floor(i/2)*420;chip(c,gx,gy,g.text,g.col||'teal',{s:back((t-at)/0.4),size:38,dark:false});S.ev(at,'pop',0.6)});
  if(P.value){const at=S.A(P.value.at);if(t>=at){const q=eout((t-at)/0.9),n=P.value.num*q;rtxt(c,(P.value.pre||'')+(P.value.dec?n.toFixed(P.value.dec):Math.round(n).toLocaleString('en-IN'))+(P.value.unit||''),540,1250,P.value.size||120,{hi:acc});
    if(P.value.label)txt(c,P.value.label,540,1350,38,V.mute,{w:700,maxW:940});S.ev(at,'riser',0.4)}}
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,1440,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:38});S.ev(at,'pop',0.6)}}c.restore()};

// IMAGE scene: illustration card + header/title + tags that pop on anchors + optional value + stamp
SCN.vimg=(c,t,S)=>{const P=S.P,acc=P.col||'teal',lt=S.lt;bg2(c,t,acc);c.save();push(c,S,0.03);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  const k=back(lt/0.5),cy=P.cy||900;c.save();c.translate(540,cy);c.scale(0.85+0.15*k,0.85+0.15*k);c.translate(-540,-cy);imgCard(c,P.img,540,cy,P.w||960,t,lt,{col:acc,a:clamp(lt/0.3),dur:Math.max(3,S.dur),pan:P.pan||0});c.restore();
  (P.tags||[]).forEach((g,i)=>{const at=S.A(g.at);if(t<at)return;const pos=g.pos||[[250,cy-320],[830,cy-320],[250,cy+330],[830,cy+330]][i%4];
    chip(c,pos[0],pos[1],g.text,g.col||'teal',{s:back((t-at)/0.4),size:g.size||40,dark:false});S.ev(at,'pop',0.7)});
  if(P.value){const at=S.A(P.value.at);if(t>=at){const q=eout((t-at)/0.9),n=P.value.num*q;rtxt(c,(P.value.pre||'')+(P.value.dec?n.toFixed(P.value.dec):Math.round(n).toLocaleString('en-IN'))+(P.value.unit||''),540,P.value.y||1330,P.value.size||110,{hi:acc});
    if(P.value.label)txt(c,P.value.label,540,(P.value.y||1330)+92,36,V.mute,{w:700,maxW:940});S.ev(at,'riser',0.4)}}
  if(P.stamp){const at=S.A(P.stamp.at);if(t>=at){const sb=1+1.6*(1-eout((t-at)/0.22));c.save();c.translate(P.stamp.x||540,P.stamp.y||cy);c.rotate(-0.14);c.scale(sb,sb);c.globalAlpha=clamp((t-at)/0.1);
    c.strokeStyle=C(P.stamp.col||'vred');c.lineWidth=10;rr(c,-300,-70,600,140,18);c.stroke();c.restore();txt(c,P.stamp.text,P.stamp.x||540,(P.stamp.y||cy)+3,62,C(P.stamp.col||'vred'),{rot:-0.14,scale:sb,w:800,stroke:8});
    shake(c,t,at,10);S.ev(at,'stamp',1)}}
  if(P.foot){const at=S.A(P.foot.at);if(t>=at){chip(c,540,P.footY||1440,P.foot.text,P.foot.col||'amber',{s:back((t-at)/0.4),size:38});S.ev(at,'pop',0.6)}}c.restore()};

// CHECKS: n circles lighting up one by one (e.g. 12-0 vote) + big value
SCN.vchecks=(c,t,S)=>{const P=S.P,acc=P.col||'mint',lt=S.lt;bg2(c,t,acc);c.save();push(c,S,0.03);kick2(c,S,P.kicker,acc);title2(c,S,P.title,440,74,acc);
  if(P.value){const at=S.A(P.value.at),q=eout((t-at)/0.9);if(t>=at){rtxt(c,(P.value.pre||'')+(P.value.num*q).toFixed(P.value.dec||0)+(P.value.unit||''),540,640,200,{hi:acc});if(P.value.label)txt(c,P.value.label,540,760,38,V.mute,{w:700});S.ev(at,'riser',0.5)}}
  const n=P.n||12,cols=6,st=S.A(P.at);for(let i=0;i<n;i++){const x=540+((i%cols)-(cols-1)/2)*140,y=980+Math.floor(i/cols)*150,on=t>=st+i*0.12;
    c.save();c.translate(x,y);const s=on?back((t-st-i*0.12)/0.3):1;c.scale(s,s);c.fillStyle=on?C(acc):'rgba(255,255,255,.08)';c.beginPath();c.arc(0,0,50,0,7);c.fill();c.restore();
    if(on){glyph(c,'check',x,y,0.55,'#07080B',t);if(i%3===0)S.ev(st+i*0.12,'click',0.5)}}
  if(P.badge){const at=S.A(P.badge.at);if(t>=at){chip(c,540,1340,P.badge.text,acc,{s:back((t-at)/0.4),size:52,dark:false});S.ev(at,'ding',0.8)}}c.restore()};

// CTA: question + SAVE KAR LO button tap + follow
SCN.vcta=(c,t,S)=>{const P=S.P;bg2(c,t,'teal');c.save();push(c,S,0.03);kick2(c,S,P.kicker,'teal');
  (P.lines||[]).forEach(L=>{const at=S.A(L.at);if(t<at)return;rtxt(c,L.text,540,L.y,L.size||96,{scale:back((t-at)/0.4),alpha:clamp((t-at)/0.2),hi:L.hi||'teal'});S.ev(at,'pop',0.6)});
  if(P.save){const at=S.A(P.save.at);if(t>=at){const p=t-at,tap=p>0.7&&p<0.9?0.9:1,k=back(p/0.4)*tap;c.save();c.translate(540,1250);c.scale(k,k);glass(c,-260,-70,520,140,{col:'amber',fill:C('amber'),r:70,glowA:0.25});c.restore();
    glyph(c,'bookmark',335,1250,0.5*k,'#07080B',t);txt(c,(S.P.save&&S.P.save.text)||'SAVE KAR LO',565,1252,52,'#07080B',{scale:k,w:800});
    const hx=lerp(820,600,eout((p-0.2)/0.5)),hy=lerp(1420,1290,eout((p-0.2)/0.5));c.fillStyle='#fff';c.beginPath();c.arc(hx,hy,22-(tap<1?6:0),0,7);c.fill();if(p>0.7)shock(c,600,1290,t,at+0.7,'amber',20,120);S.ev(at,'pop',0.7);S.ev(at+0.7,'click',1)}}
  if(P.src)txt(c,P.src,540,1450,26,V.mute,{w:600,maxW:960});c.restore()};

// END card
SCN.vend=(c,t,S)=>{bg2(c,t,'teal');const lt=S.lt,k=back(lt/0.5);if(S.P.noBrand){rtxt(c,S.P.line||'Aise hi *aasaan updates* ke liye',540,760,64,{scale:k,hi:'teal'});
  const p=lt-0.3;chip(c,540,960,'+ FOLLOW','teal',{s:back(p/0.4)*(1+0.05*Math.sin(t*8)),size:70,dark:false});chip(c,540,1130,'SAVE · SHARE','amber',{s:back((p-0.3)/0.4),size:50,dark:false});S.ev(S.start+0.1,'boom',0.6);return}c.save();c.translate(540,760);c.scale(k,k);glass(c,-120,-120,240,240,{col:'vred',fill:C('vred'),r:56,glowA:0.3});c.restore();txt(c,'IMU',540,764,92,'#fff',{scale:k,w:800});
  txt(c,'IndianMarketUncovered',540,960,64,'#fff',{alpha:clamp((lt-0.3)/0.3),w:800});rtxt(c,S.P.tagline||'Paisa · Policy · Duniya — *aasaan bhasha mein*',540,1040,40,{alpha:clamp((lt-0.5)/0.3),stroke:0,hi:'amber'});
  const p=lt-0.8;if(p>0){chip(c,390,1200,'+ FOLLOW','teal',{s:back(p/0.4)*(1+0.04*Math.sin(t*8)),size:46,dark:false});chip(c,700,1200,'SAVE','amber',{s:back((p-0.2)/0.4),size:46,dark:false})}
  S.ev(S.start+0.1,'boom',0.6)};

// overlay: brand bar + chapter rail
window.OVERLAY=(c,t)=>{if(window.DATA&&DATA.brand===false){c.save();c.globalAlpha=0.62;c.fillStyle=C('vred');rr(c,56,176,58,34,9);c.fill();txt(c,'IMU',85,194,20,'#fff',{w:800});txt(c,'@indianmarketuncovered',126,194,26,'#fff',{align:'left',w:700,stroke:6,sc:'rgba(0,0,0,.6)'});c.restore();return}c.save();c.fillStyle='rgba(7,8,11,.55)';rr(c,30,150,1020,78,39);c.fill();c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=2;rr(c,30,150,1020,78,39);c.stroke();
  c.fillStyle=C('vred');rr(c,44,162,90,54,27);c.fill();txt(c,'IMU',89,190,32,'#fff');txt(c,'IndianMarketUncovered',150,190,32,'#fff',{align:'left',w:700});
  const tag=(window.DATA&&DATA.tag)||'';c.font=font(26,800);const tw=c.measureText(tag).width+44;c.fillStyle='rgba(0,229,255,.14)';rr(c,W-44-tw,166,tw,46,23);c.fill();txt(c,tag,W-44-tw/2,190,26,C('teal'));
  const ch=(window.DATA&&DATA.chapters)||[];if(ch.length){const x0=60,x1=1020,seg=(x1-x0)/ch.length;let ci=0;const s=SC[sceneIdx(t)];ci=(s&&s.P&&s.P.ch!=null)?s.P.ch:0;
    ch.forEach((nm,i)=>{const xa=x0+i*seg+6,w=seg-12,on=i===ci,done=i<ci;c.fillStyle=on?C('teal'):done?'rgba(0,229,255,.45)':'rgba(255,255,255,.12)';rr(c,xa,244,w,7,4);c.fill();
      txt(c,nm,xa+w/2,268,18,on?C('teal'):'rgba(255,255,255,.35)',{w:800,maxW:w})})}
  c.restore()};

// cover / thumbnail
window.renderCoverV2=(P)=>{const c=ctx;c.setTransform(1,0,0,1,0,0);bg2(c,4,P.col||'vred');if(P.bgImg&&IMG[P.bgImg]&&IMG[P.bgImg].naturalWidth){const im=IMG[P.bgImg],sc=Math.max(W/im.naturalWidth,1100/im.naturalHeight),dw=im.naturalWidth*sc,dh=im.naturalHeight*sc;c.save();c.globalAlpha=0.95;c.drawImage(im,(W-dw)/2+(P.bgX||0),P.bgY||820,dw,dh);c.restore();const g=c.createLinearGradient(0,(P.bgY||820)-10,0,(P.bgY||820)+260);g.addColorStop(0,'rgba(11,16,24,1)');g.addColorStop(1,'rgba(11,16,24,0)');c.fillStyle=g;c.fillRect(0,(P.bgY||820)-10,W,270)}glow(c,540,900,700,hex2rgb(P.col||'vred'),0.22);
  (P.lines||[]).forEach(L=>rtxt(c,L.text,540,L.y,L.size,{col:C(L.col||'white'),hi:L.hi||'amber',stroke:18,maxW:1000}));
  if(P.icon)iconTile(c,540,P.iconY||1080,340,P.icon,P.col||'vred',2);
  if(P.card){const x=70,y=P.card.y||1240,w=520,h=110+P.card.rows.length*70;glass(c,x,y,w,h,{col:'teal',glowA:0.15});txt(c,P.card.title,x+40,y+60,44,'#fff',{align:'left',w:800});
    P.card.rows.forEach((r,i)=>{chip(c,x+90,y+140+i*70,r[0],r[2]||'teal',{size:26,dark:false});txt(c,r[1],x+170,y+142+i*70,34,'#fff',{align:'left',w:700,maxW:330})})}
  if(P.sticker){c.save();c.translate(840,P.stickerY||1300);c.rotate(-0.08);c.fillStyle=C('amber');rr(c,-160,-60,320,120,24);c.fill();c.restore();txt(c,P.sticker,840,(P.stickerY||1300)+2,64,'#07080B',{rot:-0.08,w:800})}
  if(P.icons){const n=P.icons.length,gap=200,x0=540-(n-1)*gap/2;P.icons.forEach((ic,i)=>iconTile(c,x0+i*gap,P.iconsY||1000,160,ic,P.col||'mint',2))}
  if(P.prop){c.save();glow(c,P.propX||600,P.propY||1300,420,hex2rgb(P.propCol||'amber'),0.35);c.translate(P.propX||600,P.propY||1300);c.rotate(-0.08);glyph(c,P.prop,0,0,P.propScale||3.4,P.propCol||'amber',2);c.restore()}
  if(P.mascot){c.save();c.translate(P.mx||-150,P.my||620);c.scale(P.ms||0.8,P.ms||0.8);rahul(c,2,moodAt(2,[[0,P.mascot]]));c.restore()}
  if(P.day){c.save();c.translate(870,330);c.rotate(0.04);c.fillStyle='#fff';rr(c,-150,-48,300,96,48);c.fill();c.restore();txt(c,P.day,870,332,48,'#07080B',{rot:0.04,w:800})}
  OVERLAY(c,0);return cv.toDataURL('image/jpeg',0.93)};
