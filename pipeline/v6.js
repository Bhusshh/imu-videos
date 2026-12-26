// STYLE v6 "kinetic" scenes: big numbers, one idea per frame, everything inside Instagram's safe zone.
// Safe zone on 1080x1920: content y 280..1180, captions y ~1290 (above IG caption/buttons which start ~1440), right 200 px kept clear of key text below y 1100.
const K6={bg0:'#04070F',bg1:'#0A1428',gold:'#FFC542',saff:'#FF9F1C',red:'#FF4D5E',green:'#1FD38A',txt:'#F6F8FC',mute:'#9AA8BF',card:'rgba(12,24,48,.9)',line:'rgba(140,170,255,.10)'};
const kc=k=>k==='red'?K6.red:k==='green'?K6.green:k==='mute'?K6.mute:k==='saff'?K6.saff:K6.gold;
function kbg(c,t,tint='60,110,220'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,K6.bg0);g.addColorStop(.45,K6.bg1);g.addColorStop(1,K6.bg0);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.strokeStyle=K6.line;c.lineWidth=1.5;const off=(t*18)%80;for(let x=-80+off;x<W+80;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=off;y<H;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore();
  glow(c,540,700,820,tint,0.20);glow(c,900+Math.sin(t*.4)*60,1500,520,'255,159,28',0.06)}
// headline with *gold* words, heavy weight, auto-fit
function kh(c,s,x,y,sz,{a=1,col=K6.txt,hi=K6.gold,maxW=940,scale=1}={}){if(a<=0.01)return;const parts=String(s).split('*');c.save();c.globalAlpha*=a;c.font=font(sz,800);c.textBaseline='middle';
  const tw=parts.reduce((w,p)=>w+c.measureText(p).width,0),sc=(tw>maxW?maxW/tw:1)*scale;c.translate(x,y);c.scale(sc,sc);let cx=-tw/2;
  parts.forEach((p,i)=>{c.lineJoin='round';c.lineWidth=14;c.strokeStyle='rgba(0,0,0,.6)';c.textAlign='left';c.strokeText(p,cx,0);c.fillStyle=i%2?hi:col;c.fillText(p,cx,0);cx+=c.measureText(p).width});c.restore()}
function kpill(c,s,x,y,{bg=K6.gold,fg='#08101F',sz=30,a=1,scale=1}={}){if(a<=0.01||scale<=0.01)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(scale,scale);c.font=font(sz,800);const w=c.measureText(s).width+48;
  c.fillStyle=bg;rr(c,-w/2,-sz*0.85,w,sz*1.7,sz*0.85);c.fill();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,2);c.restore()}
// small source chip pinned at the top (under watermark) so it never hides under Instagram's caption area
function ksrc(c,S,text){if(!text)return;const a=clamp((S.lt-0.3)/0.4)*0.92;c.save();c.globalAlpha=a;c.font=font(22,700);const w=Math.min(1000,c.measureText(text).width+44);
  const y=(window.SRC_Y||1872);c.fillStyle='rgba(3,8,18,.82)';rr(c,540-w/2,y-20,w,40,20);c.fill();c.restore();txt(c,text,540,y+1,22,K6.mute,{w:700,alpha:a,maxW:960})}
function kcam(c,S,z=0.05,punch=null,t=0){let k=1+z*eio(S.lt/Math.max(1,S.dur));if(punch!=null){const p=(t-punch)/0.25;if(p>=0&&p<1)k+=0.05*Math.sin(p*Math.PI)}c.translate(540,760);c.scale(k,k);c.translate(-540,-760)}
const kfmt=v=>'₹'+Math.round(v).toLocaleString('en-IN');

// HOOK: frame 1 already reads as a poster (kicker + big ₹ + headline), then the ₹ number ticks down and a stamp slams.
SCN.khook=(c,t,S)=>{const P=S.P,lt=S.lt,dn=S.A(P.downAt),sa=S.A(P.stampAt);kbg(c,t,'255,77,94');c.save();kcam(c,S,0.06,sa,t);shake(c,t,sa,16);
  kpill(c,P.kicker,540,330,{sz:30});
  const q=eio(clamp((t-dn)/1.1)),v=lerp(P.from,P.to,q),col=q>0.02?K6.red:K6.gold;
  txt(c,q>0.5?P.labelTo:P.label,540,450,40,K6.mute,{w:700});
  const pulse=1+0.025*Math.sin(t*7);c.save();c.translate(540,600);c.scale(pulse,pulse);glow(c,0,0,420,q>0.02?'255,77,94':'255,197,66',0.22);txt(c,kfmt(v),0,0,196,col,{stroke:16,sc:'rgba(0,0,0,.65)',maxW:980});c.restore();
  if(q>0.05){const k=back((t-dn-0.9)/0.4);kpill(c,'▼ '+P.chg,540,760,{bg:K6.red,fg:'#fff',sz:44,scale:k});if(t>=dn+0.9)S.ev(dn+0.9,'pop',0.9)}
  if(t>=dn)S.ev(dn,'riser',0.5);
  kh(c,P.head1,540,935,104,{});kh(c,P.head2,540,1060,104,{});
  if(t>=sa){const k=1+1.2*(1-eout((t-sa)/0.22));c.save();c.translate(540,1060);c.rotate(-0.08);c.scale(k,k);c.globalAlpha=clamp((t-sa)/0.08);c.fillStyle='rgba(255,77,94,.16)';rr(c,-420,-80,840,160,20);c.fill();
    c.strokeStyle=K6.red;c.lineWidth=10;rr(c,-420,-80,840,160,20);c.stroke();c.restore();S.ev(sa,'stamp',1)}
  c.restore();ksrc(c,S,P.src)};

// STREAK: 10 year tiles tick green one by one, then the current year tile flips red with a "?"
SCN.kstreak=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),la=S.A(P.lastAt);kbg(c,t);c.save();kcam(c,S,0.04,la,t);
  kh(c,P.title,540,360,84,{a:eout(lt/0.3)});
  const cols=5,tw=172,th=150,gx=16,x0=540-(cols*tw+(cols-1)*gx)/2+tw/2;
  for(let i=0;i<P.n;i++){const at=st+i*P.per,k=back((t-at)/0.35);const x=x0+(i%cols)*(tw+gx),y=520+Math.floor(i/cols)*(th+gx);
    c.save();c.translate(x,y);c.scale(Math.max(0,k),Math.max(0,k));c.fillStyle=K6.card;rr(c,-tw/2,-th/2,tw,th,22);c.fill();c.strokeStyle=K6.green;c.lineWidth=4;rr(c,-tw/2,-th/2,tw,th,22);c.stroke();
    txt(c,String(P.from+i),0,-30,44,K6.txt,{w:800});check(c,0,32,1.5,K6.green);c.restore();if(t>=at)S.ev(at,'tick',0.6)}
  const kk=back((t-la)/0.4);if(t>=la){c.save();c.translate(540,940);c.scale(kk,kk);shake(c,t,la,10);c.fillStyle='rgba(255,77,94,.14)';rr(c,-330,-120,660,240,30);c.fill();c.strokeStyle=K6.red;c.lineWidth=7;rr(c,-330,-120,660,240,30);c.stroke();
    txt(c,P.last,-170,-8,96,K6.txt,{w:800});txt(c,P.lastVal,120,-20,92,K6.red,{w:800});txt(c,P.lastSub,120,62,30,K6.mute,{w:700});c.restore();S.ev(la,'hit',0.9)}
  else{const bl=0.5+0.5*Math.sin(t*8);c.save();c.globalAlpha=0.35+0.4*bl;c.setLineDash([16,12]);c.strokeStyle=K6.mute;c.lineWidth=4;rr(c,210,820,660,240,30);c.stroke();c.restore();txt(c,P.last+' ?',540,940,90,K6.mute,{w:800,alpha:0.6})}
  c.restore();ksrc(c,S,P.src)};

// JOURNEY: full-width line through REAL closes; a glowing dot travels point to point on cue words; callouts pop beside points.
SCN.kjourney=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at);kbg(c,t);c.save();kcam(c,S,0.035,null,t);kh(c,P.title,540,345,80,{a:eout(lt/0.3)});
  const pts=P.points,n=pts.length,vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),pad=(mx-mn)*0.22;const X0=110,X1=900,Y0=520,Y1=1020;
  const px=i=>X0+(X1-X0)*i/(n-1),py=v=>Y1-(Y1-Y0)*(v-(mn-pad))/((mx+pad)-(mn-pad));
  c.fillStyle='rgba(12,24,48,.55)';rr(c,60,440,960,700,30);c.fill();
  if(P.ref){const y=py(P.ref.v);c.save();c.setLineDash([14,10]);c.strokeStyle='rgba(255,197,66,.7)';c.lineWidth=3;c.beginPath();c.moveTo(80,y);c.lineTo(1000,y);c.stroke();c.restore();txt(c,P.ref.text,90,y-26,26,K6.gold,{align:'left',w:700})}
  // progress along the line: point i reached at its 'at' word (point 0 at scene start)
  const times=pts.map((p,i)=>i===0?st:S.A(p.at));let seg=0;for(let i=1;i<n;i++){const a=times[i-1]+(i===1?0.2:0),b=times[i];if(t>=b)seg=i;else if(t>a){seg=i-1+eio((t-a)/Math.max(0.4,Math.min(1.2,b-a)));break}else break}
  const fi=Math.min(n-1,Math.floor(seg)),fr=seg-fi;c.save();c.beginPath();for(let i=0;i<=fi;i++){i?c.lineTo(px(i),py(vs[i])):c.moveTo(px(i),py(vs[i]))}
  let ex=px(fi),ey=py(vs[fi]);if(fi<n-1&&fr>0){ex=lerp(px(fi),px(fi+1),fr);ey=lerp(py(vs[fi]),py(vs[fi+1]),fr);c.lineTo(ex,ey)}
  const up=ey<=py(vs[Math.max(0,fi)])||fi===3,col=(fi>=2&&fi<4)?K6.green:K6.red;c.strokeStyle=K6.gold;c.lineWidth=9;c.lineJoin='round';c.shadowColor=K6.gold;c.shadowBlur=20;c.stroke();c.shadowBlur=0;
  c.lineTo(ex,Y1+60);c.lineTo(px(0),Y1+60);c.closePath();const g=c.createLinearGradient(0,Y0,0,Y1+60);g.addColorStop(0,'rgba(255,197,66,.22)');g.addColorStop(1,'rgba(255,197,66,0)');c.fillStyle=g;c.fill();c.restore();
  for(let i=0;i<=fi;i++){c.fillStyle='#fff';c.beginPath();c.arc(px(i),py(vs[i]),9,0,7);c.fill()}
  c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,16,0,7);c.fill();c.strokeStyle=K6.gold;c.lineWidth=6;c.stroke();glow(c,ex,ey,70,'255,197,66',0.5);
  // live value tag following the dot
  const cur=fi<n-1?lerp(vs[fi],vs[fi+1],fr):vs[n-1];kpill(c,Math.round(cur).toLocaleString('en-IN'),Math.min(880,Math.max(170,ex)),ey-52,{bg:'#fff',fg:'#08101F',sz:30});
  pts.forEach((p,i)=>txt(c,p.l,px(i),1085,26,i<=fi?K6.txt:K6.mute,{w:800}));
  (P.calls||[]).forEach(q=>{const at=S.A(q.at);if(t<at)return;const k=back((t-at)/0.35),x=Math.min(760,Math.max(320,px(q.i))),y=py(vs[q.i])+(q.side==='up'?-120:(q.big?150:110));
    c.save();c.translate(x,y);c.scale(k,k);c.font=font(q.big?44:32,800);const w=c.measureText(q.text).width+50,h=q.big?84:64;c.fillStyle='rgba(4,8,18,.92)';rr(c,-w/2,-h/2,w,h,h/2);c.fill();c.strokeStyle=kc(q.col);c.lineWidth=4;rr(c,-w/2,-h/2,w,h,h/2);c.stroke();
    txt(c,q.text,0,2,q.big?44:32,kc(q.col),{w:800});c.restore();S.ev(at,q.big?'hit':'pop',q.big?0.9:0.7)});
  c.restore();ksrc(c,S,P.src)};

// GAP: today's level vs the target line; gap counts up; 4 day chips pop
SCN.kgap=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),ta=S.A(P.targetAt),ga=S.A(P.gapAt),da=S.A(P.daysAt);kbg(c,t);c.save();kcam(c,S,0.04,ga,t);kh(c,P.title,540,345,82,{a:eout(lt/0.3)});
  const yT=520,yN=900,X=300;// vertical meter
  c.fillStyle='rgba(12,24,48,.7)';rr(c,X-60,yT-40,120,yN-yT+80,60);c.fill();
  const fill=eio(clamp((t-ga)/1.0));c.save();const g=c.createLinearGradient(0,yN,0,yT);g.addColorStop(0,K6.red);g.addColorStop(1,K6.green);c.fillStyle=g;const hh=(yN-yT)*fill;rr(c,X-44,yN-hh,88,hh+24,44);c.fill();c.restore();
  // now marker
  const na=eout((t-st)/0.4);kpill(c,'NOW 25,280',X,yN+70,{bg:'#fff',fg:'#08101F',sz:30,a:na});
  if(t>=ta){const k=back((t-ta)/0.35);c.save();c.setLineDash([16,10]);c.strokeStyle=K6.gold;c.lineWidth=5;c.beginPath();c.moveTo(X-90,yT);c.lineTo(980,yT);c.stroke();c.restore();
    kpill(c,'TARGET 26,130',690,yT,{bg:K6.gold,sz:34,scale:k});txt(c,'2025 ka close: 26,129.60',690,yT+62,28,K6.mute,{w:700,alpha:clamp((t-ta)/0.3)});S.ev(ta,'pop',0.8)}
  if(t>=ga){const q=eout((t-ga)/1.0);txt(c,'+'+Math.round(P.gap*q),690,740,150,K6.green,{w:800,stroke:14,sc:'rgba(0,0,0,.6)',scale:back((t-ga)/0.35)});txt(c,'points · '+P.pct,690,840,46,K6.txt,{w:800,alpha:q});S.ev(ga,'riser',0.6)}
  if(t>=da){P.days.forEach((d,i)=>{const at=da+i*0.18,k=back((t-at)/0.3);kpill(c,d,180+i*240,1080,{bg:'rgba(12,24,48,.95)',fg:K6.txt,sz:34,scale:k});if(t>=at)S.ev(at,'tick',0.7)});
    txt(c,'Sirf 4 trading din',540,1000,40,K6.gold,{w:800,alpha:clamp((t-da)/0.3)})}
  c.restore();ksrc(c,S,P.src)};

// CTA: open question + follow button + comment prompt (open loop to the result)
SCN.kcta=(c,t,S)=>{const P=S.P,lt=S.lt,ra=S.A(P.resultAt),fa=S.A(P.followAt),ca=S.A(P.commentAt);kbg(c,t,'255,197,66');c.save();kcam(c,S,0.04,fa,t);
  kh(c,P.q1,540,420,120,{scale:back(lt/0.4)});kh(c,P.q2,540,560,120,{scale:back((lt-0.15)/0.4)});
  txt(c,P.note,540,680,34,K6.mute,{w:700,alpha:clamp((lt-0.4)/0.4)});
  if(t>=ra){kpill(c,P.result,540,800,{bg:'rgba(12,24,48,.95)',fg:K6.gold,sz:40,scale:back((t-ra)/0.35)});S.ev(ra,'pop',0.7)}
  if(t>=fa){const k=back((t-fa)/0.4)*(1+0.05*Math.sin(t*9));kpill(c,'+ FOLLOW',540,950,{bg:K6.gold,sz:64,scale:k});txt(c,'@indianmarketuncovered',540,1050,34,K6.txt,{w:700,alpha:clamp((t-fa)/0.3)});S.ev(fa,'boom',0.6)}
  if(t>=ca){kpill(c,'Comment: bachega ya tootega?',540,1140,{bg:'rgba(255,77,94,.95)',fg:'#fff',sz:36,scale:back((t-ca)/0.35)});S.ev(ca,'pop',0.7)}
  c.restore();ksrc(c,S,P.src)};

// cover for v6 = the hook's first frame look (also used as YouTube thumbnail)
window.renderCoverV6=(P)=>{const c=ctx;c.setTransform(1,0,0,1,0,0);kbg(c,1,'255,77,94');if(P.part){kpill(c,P.part,540,300,{bg:K6.red,fg:'#fff',sz:40});kpill(c,P.kicker,540,385,{sz:32})}else kpill(c,P.kicker,540,330,{sz:34});txt(c,P.date||'',540,450,30,K6.mute,{w:700});
  glow(c,540,600,420,'255,197,66',0.22);txt(c,P.big,540,600,196,K6.gold,{stroke:16,sc:'rgba(0,0,0,.65)',maxW:980});txt(c,'→ '+P.bigTo+' ▼',540,760,80,K6.red,{stroke:10,sc:'rgba(0,0,0,.6)'});
  kh(c,P.line1,540,935,112,{});kh(c,P.line2,540,1065,112,{});txt(c,'News only · Not investment advice',540,1220,30,K6.mute,{w:700});OVERLAY(c,0);return cv.toDataURL('image/jpeg',0.93)};

// ===== SERIES scenes (story + cliffhanger) =====
// PART HOOK: "PART 1/4" badge, character card (EXAMPLE), big ₹ number ticking down. Frame 1 reads as a poster.
SCN.kpart=(c,t,S)=>{const P=S.P,lt=S.lt,dn=S.A(P.downAt);kbg(c,t,'255,159,28');c.save();kcam(c,S,0.06,dn+1.1,t);
  kpill(c,P.part,540,318,{bg:K6.red,fg:'#fff',sz:34});txt(c,P.kicker,540,392,32,K6.gold,{w:800,maxW:960});
  // character card (optional: only when P.who is given)
  if(P.who){c.save();c.fillStyle=K6.card;rr(c,170,450,740,150,75);c.fill();c.strokeStyle='rgba(255,197,66,.5)';c.lineWidth=3;rr(c,170,450,740,150,75);c.stroke();
  c.fillStyle=K6.saff;c.beginPath();c.arc(250,525,52,0,7);c.fill();txt(c,'R',250,528,62,'#08101F',{w:800});
  txt(c,P.who,330,505,46,K6.txt,{w:800,align:'left'});txt(c,P.whoSub,330,555,24,K6.mute,{w:700,align:'left',maxW:560});c.restore()}
  const q=eio(clamp((t-dn)/1.2)),v=lerp(P.from,P.to,q),down=q>0.02;
  txt(c,down&&q>0.5?P.labelTo:P.label,540,690,40,K6.mute,{w:700});
  const pulse=1+0.02*Math.sin(t*6);c.save();c.translate(540,840);c.scale(pulse,pulse);glow(c,0,0,430,down?'255,77,94':'255,197,66',0.24);txt(c,kfmt(v),0,0,190,down?K6.red:K6.gold,{stroke:16,sc:'rgba(0,0,0,.65)',maxW:980});c.restore();
  if(t>=dn)S.ev(dn,'riser',0.5);
  if(t>=dn+1.1){kpill(c,'▼ '+P.chg,540,1010,{bg:K6.red,fg:'#fff',sz:44,scale:back((t-dn-1.1)/0.4)});shake(c,t,dn+1.1,10);S.ev(dn+1.1,'hit',0.9)}
  else{// day counter runs from DAY 0 to DAY 89 while the story builds (motion from the first second, suspense before the drop)
    const s0=S.start+0.6,p=clamp((t-s0)/Math.max(0.5,dn-s0)),d=Math.round(89*eio(p));
    kpill(c,d<1?'DAY 0 · Nifty mein invest':'DAY '+d+' · '+(d<30?'January':d<59?'February':'March'),540,1010,{bg:d<1?'rgba(31,211,138,.95)':'rgba(12,24,48,.95)',fg:d<1?'#04121A':K6.gold,sz:40});
    const bw=600,bx=540-bw/2;c.fillStyle='rgba(255,255,255,.12)';rr(c,bx,1070,bw,10,5);c.fill();c.fillStyle=K6.gold;rr(c,bx,1070,bw*eio(p),10,5);c.fill();
    if(d>0&&d%10===0)S.ev(s0+(dn-s0)*p,'tick',0.25)}
  c.restore();ksrc(c,S,P.src)};

// 50 DOTS: Nifty 50 as a scoreboard; dots light up, then all turn green and an arrow rises
SCN.kdots=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),ua=S.A(P.upAt);kbg(c,t);c.save();kcam(c,S,0.04,ua,t);kh(c,P.title,540,345,92,{scale:back(lt/0.35)});txt(c,P.sub,540,430,36,K6.mute,{w:700,alpha:eout((lt-0.2)/0.3)});
  const cols=10,r=30,gap=82,x0=540-gap*4.5,y0=540;for(let i=0;i<50;i++){const at=st+i*0.03,k=back((t-at)/0.3);if(k<=0)continue;const x=x0+(i%cols)*gap,y=y0+Math.floor(i/cols)*gap;
    const on=t>=ua+i*0.012;c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=on?(P.mystery?K6.red:K6.green):'rgba(255,197,66,.85)';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.restore()}
  if(t>=st)S.ev(st,'riser',0.4);
  // scoreboard bar
  const bx=140,by=1000,bw=800;c.fillStyle=K6.card;rr(c,bx,by,bw,120,30);c.fill();txt(c,'NIFTY 50',bx+40,by+60,44,K6.txt,{w:800,align:'left'});
  if(t>=ua&&P.mystery){const k=eout((t-ua)/0.5);txt(c,'▼ DOWN',bx+bw-40,by+60,52,K6.red,{w:800,align:'right',alpha:k});txt(c,'?',540,760,320,'#fff',{w:800,stroke:18,sc:'rgba(0,0,0,.7)',scale:back((t-ua)/0.35),alpha:k});shake(c,t,ua,8);S.ev(ua,'hit',0.8)}
  else if(t>=ua){const k=eout((t-ua)/0.6);txt(c,'▲ UP',bx+bw-40,by+60,52,K6.green,{w:800,align:'right',alpha:k});txt(c,'= aapka paisa ▲',540,by+190,44,K6.green,{w:800,alpha:k,scale:back((t-ua)/0.4)});S.ev(ua,'ding',0.6)}
  c.restore();ksrc(c,S,P.src)};

// FLOW: cause -> effect cards stacked vertically, each slams in on its word, arrows between
SCN.kflow=(c,t,S)=>{const P=S.P,lt=S.lt;kbg(c,t,'255,77,94');c.save();kcam(c,S,0.04,null,t);kh(c,P.title,540,345,86,{scale:back(lt/0.35)});
  const N=P.nodes,y0=520,dy=230;N.forEach((n,i)=>{const at=S.A(n.at);if(t<at)return;const k=back((t-at)/0.35),y=y0+i*dy;
    if(i>0){const a=eout((t-at)/0.3);c.save();c.globalAlpha=a;c.strokeStyle=K6.mute;c.lineWidth=6;c.beginPath();c.moveTo(540,y-dy+75);c.lineTo(540,y-80);c.stroke();c.fillStyle=K6.mute;c.beginPath();c.moveTo(520,y-95);c.lineTo(560,y-95);c.lineTo(540,y-72);c.closePath();c.fill();c.restore()}
    c.save();c.translate(540,y);c.scale(k,k);c.fillStyle=K6.card;rr(c,-400,-80,800,160,30);c.fill();c.strokeStyle=kc(n.col);c.lineWidth=6;rr(c,-400,-80,800,160,30);c.stroke();c.fillStyle=kc(n.col);rr(c,-400,-80,22,160,11);c.fill();
    txt(c,n.t,0,-18,58,kc(n.col),{w:800,maxW:720});txt(c,n.s,0,44,30,K6.mute,{w:700});c.restore();S.ev(at,'stamp',0.7)});
  c.restore();ksrc(c,S,P.src)};

// FALL: big line falls from A to B while the index number counts down; % pill; definition chip
SCN.kfall=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),pa=S.A(P.pctAt),da=S.A(P.defAt);kbg(c,t,'255,77,94');c.save();kcam(c,S,0.04,pa,t);kh(c,P.title,540,345,80,{a:eout(lt/0.3)});
  const X0=150,X1=930,YA=520,YB=880,q=eio(clamp((t-st)/1.6));
  // jagged path (decorative wiggle) between the two REAL end points; only the end points carry data
  const R=rnd(5);const pts=[];for(let i=0;i<=24;i++){const f=i/24;pts.push([lerp(X0,X1,f),lerp(YA,YB,f)+(i&&i<24?(R()-0.4)*70:0)])}
  c.fillStyle='rgba(12,24,48,.55)';rr(c,70,450,940,560,30);c.fill();
  c.save();c.setLineDash([12,10]);c.strokeStyle='rgba(255,197,66,.6)';c.lineWidth=3;c.beginPath();c.moveTo(90,YA);c.lineTo(990,YA);c.stroke();c.restore();
  const k=Math.floor(q*24);c.save();c.beginPath();pts.slice(0,k+1).forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=K6.red;c.lineWidth=9;c.lineJoin='round';c.shadowColor=K6.red;c.shadowBlur=18;c.stroke();c.restore();
  const [ex,ey]=pts[k];c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,14,0,7);c.fill();
  txt(c,P.fromL,X0+10,YA-34,28,K6.mute,{w:700});if(q>0.98)txt(c,P.toL,X1-20,YB+48,28,K6.mute,{w:700});
  txt(c,Math.round(lerp(P.from,P.to,q)).toLocaleString('en-IN'),540,1110,150,q>0.02?K6.red:K6.gold,{stroke:14,sc:'rgba(0,0,0,.6)'});
  if(t>=pa){kpill(c,'▼ '+P.pct,820,640,{bg:K6.red,fg:'#fff',sz:56,scale:back((t-pa)/0.35)});S.ev(pa,'hit',0.9)}
  if(t>=da){kpill(c,P.def,400,962,{bg:K6.gold,sz:38,scale:back((t-da)/0.35)});S.ev(da,'pop',0.8)}
  c.restore();ksrc(c,S,P.src)};

// CHAT: phone with a friend's message (typing dots, then bubbles) — the story's tension beat
SCN.kchat=(c,t,S)=>{const P=S.P,lt=S.lt,a1=S.A(P.at),a2=S.A(P.at2);kbg(c,t,'255,77,94');c.save();kcam(c,S,0.06,a2,t);
  txt(c,P.title,540,330,40,K6.mute,{w:700,alpha:eout(lt/0.3)});
  const k=back(lt/0.45);c.save();c.translate(540,780);c.scale(k,k);c.rotate(-0.03);
  c.fillStyle='#0E1116';rr(c,-300,-430,600,860,60);c.fill();c.strokeStyle='#2A3242';c.lineWidth=10;rr(c,-300,-430,600,860,60);c.stroke();
  c.fillStyle='#161C26';rr(c,-280,-410,560,110,40);c.fill();c.fillStyle=K6.saff;c.beginPath();c.arc(-210,-355,34,0,7);c.fill();txt(c,'D',-210,-352,40,'#08101F',{w:800});txt(c,P.from,-160,-355,34,K6.txt,{w:800,align:'left'});
  const bubble=(s,y,at)=>{if(t<at){if(t>at-0.6){const d=Math.floor((t*6)%3);c.fillStyle='#2A3242';rr(c,-260,y-40,150,80,40);c.fill();for(let j=0;j<3;j++){c.fillStyle=j===d?'#fff':'#8892A6';c.beginPath();c.arc(-220+j*35,y,9,0,7);c.fill()}}return}
    const kk=back((t-at)/0.3);c.save();c.translate(-260,y);c.scale(kk,kk);c.font=font(50,800);const w=c.measureText(s).width+70;c.fillStyle='#26303F';rr(c,0,-55,w,110,36);c.fill();txt(c,s,w/2,2,50,'#fff',{w:800});c.restore();S.ev(at,'ding',0.7)};
  bubble(P.msg,-170,a1);bubble(P.msg2,-20,a2);c.restore();
  if(t>=a2){shake(c,t,a2,12);txt(c,'!',880,560,220,K6.red,{w:800,scale:back((t-a2)/0.3),stroke:12,sc:'rgba(0,0,0,.6)'})}
  c.restore()};

// CLIFFHANGER: two choices, mystery value, PART 2 card + follow
SCN.kcliff=(c,t,S)=>{const P=S.P,lt=S.lt,qa=S.A(P.qAt),na=S.A(P.nextAt),fa=S.A(P.followAt);kbg(c,t,'255,197,66');c.save();kcam(c,S,0.04,na,t);
  const ka=back(lt/0.35),kb=back((lt-0.25)/0.35);
  c.save();c.translate(300,420);c.rotate(-0.05);c.scale(ka,ka);c.fillStyle='rgba(255,77,94,.18)';rr(c,-220,-90,440,180,30);c.fill();c.strokeStyle=K6.red;c.lineWidth=7;rr(c,-220,-90,440,180,30);c.stroke();txt(c,P.a,0,4,74,K6.red,{w:800});c.restore();
  c.save();c.translate(780,420);c.rotate(0.05);c.scale(kb,kb);c.fillStyle='rgba(31,211,138,.16)';rr(c,-220,-90,440,180,30);c.fill();c.strokeStyle=K6.green;c.lineWidth=7;rr(c,-220,-90,440,180,30);c.stroke();txt(c,P.b,0,4,74,K6.green,{w:800});c.restore();
  txt(c,'ya',540,530,48,K6.mute,{w:800,alpha:clamp((lt-0.3)/0.3)});
  if(t>=qa){const shim=0.6+0.4*Math.sin(t*10);kh(c,P.q,540,640,96,{scale:back((t-qa)/0.35)});glow(c,700,640,200,'255,197,66',0.15*shim);S.ev(qa,'riser',0.5)}
  if(t>=na){const k=back((t-na)/0.4);c.save();c.translate(540,830);c.scale(k,k);c.fillStyle=K6.red;rr(c,-260,-80,520,160,40);c.fill();txt(c,P.next,0,4,88,'#fff',{w:800});c.restore();S.ev(na,'boom',0.7)}
  if(t>=fa){kpill(c,'+ FOLLOW · Part 2 miss mat karo',540,1010,{bg:K6.gold,sz:44,scale:back((t-fa)/0.4)*(1+0.04*Math.sin(t*9))});S.ev(fa,'pop',0.8)}
  txt(c,P.note,540,1110,30,K6.mute,{w:700,alpha:clamp((lt-0.6)/0.4)});
  c.restore();ksrc(c,S,P.src)};

// ===== v6.1 story scenes: animated character + news graphics (25 Dec 2026) =====
function kchar(c,t,seq,{x=540,base=1250,sc=0.8}={}){const m=moodAt(t,seq);c.save();c.translate(x,base);c.scale(sc,sc);c.translate(-540,-1260);rahul(c,t,m);c.restore()}
// HOOK with character: ₹ number above his head, day counter, he checks the phone and is shocked
SCN.kchook=(c,t,S)=>{const P=S.P,lt=S.lt,dn=S.A(P.downAt);kbg(c,t,'255,159,28');c.save();kcam(c,S,0.05,dn+1.1,t);
  kpill(c,P.pill,540,300,{bg:K6.red,fg:'#fff',sz:32});txt(c,P.kicker,540,365,30,K6.gold,{w:800,maxW:960});
  const q=eio(clamp((t-dn)/1.2)),v=lerp(P.from,P.to,q),down=q>0.02;
  txt(c,down&&q>0.5?P.labelTo:P.label,540,440,36,K6.mute,{w:700});
  c.save();c.translate(540,555);c.scale(1+0.02*Math.sin(t*6),1+0.02*Math.sin(t*6));glow(c,0,0,400,down?'255,77,94':'255,197,66',0.24);txt(c,kfmt(v),0,0,170,down?K6.red:K6.gold,{stroke:16,sc:'rgba(0,0,0,.65)',maxW:980});c.restore();
  if(t>=dn+1.1){kpill(c,'▼ '+P.chg,540,690,{bg:K6.red,fg:'#fff',sz:40,scale:back((t-dn-1.1)/0.4)});S.ev(dn+1.1,'hit',0.9)}
  else{const s0=S.start+0.6,p=clamp((t-s0)/Math.max(0.5,dn-s0)),d=Math.round(89*eio(p));
    kpill(c,d<1?'DAY 0 · Nifty mein invest':'DAY '+d+' · '+(d<30?'January':d<59?'February':'March'),540,690,{bg:d<1?'rgba(31,211,138,.95)':'rgba(12,24,48,.95)',fg:d<1?'#04121A':K6.gold,sz:36});
    if(d>0&&d%10===0)S.ev(s0+(dn-s0)*p,'tick',0.25)}
  if(t>=dn)S.ev(dn,'riser',0.5);
  shake(c,t,dn+1.1,8);kchar(c,t,[[S.start,'neutral'],[dn,'thinking'],[dn+1.0,'shocked']],{base:1255,sc:0.74});
  c.restore();ksrc(c,S,P.src)};

// WAR: radar screen, sweep, two strike arcs into the target, flashes, WAR stamp, siren tint
SCN.kwar=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),wa=S.A(P.warAt);kbg(c,t,'255,77,94');
  const siren=t>=wa?0.5+0.5*Math.sin(t*9):0;if(siren){c.fillStyle=`rgba(255,40,60,${0.10*siren})`;c.fillRect(0,0,W,H)}
  c.save();kcam(c,S,0.05,wa,t);shake(c,t,wa,14);
  kpill(c,P.date,540,300,{bg:K6.red,fg:'#fff',sz:34,scale:back(lt/0.35)});kh(c,P.title,540,385,64,{a:eout(lt/0.3)});
  const cx=540,cy=780,R=330;c.save();c.beginPath();c.arc(cx,cy,R,0,7);c.clip();
  const g=c.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'rgba(10,40,30,.95)');g.addColorStop(1,'rgba(2,12,10,.95)');c.fillStyle=g;c.fillRect(cx-R,cy-R,2*R,2*R);
  c.strokeStyle='rgba(31,211,138,.25)';c.lineWidth=2;for(let r=80;r<=R;r+=80){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}c.beginPath();c.moveTo(cx-R,cy);c.lineTo(cx+R,cy);c.moveTo(cx,cy-R);c.lineTo(cx,cy+R);c.stroke();
  // stylised land blobs (not a map)
  c.fillStyle='rgba(31,211,138,.10)';c.beginPath();c.ellipse(cx+90,cy-40,170,120,0.3,0,7);c.fill();c.beginPath();c.ellipse(cx-180,cy+60,120,90,-0.4,0,7);c.fill();
  const ang=(t*2.2)%(Math.PI*2);const sg=c.createConicGradient?c.createConicGradient(ang-0.6,cx,cy):null;
  if(sg){sg.addColorStop(0,'rgba(31,211,138,0)');sg.addColorStop(0.09,'rgba(31,211,138,.35)');sg.addColorStop(0.1,'rgba(31,211,138,0)');c.fillStyle=sg;c.fillRect(cx-R,cy-R,2*R,2*R)}
  c.strokeStyle='rgba(31,211,138,.9)';c.lineWidth=4;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang)*R,cy+Math.sin(ang)*R);c.stroke();
  // target
  const tx=cx+110,ty=cy-50,pl=0.5+0.5*Math.sin(t*6);c.strokeStyle=`rgba(255,77,94,${0.5+0.5*pl})`;c.lineWidth=4;for(let k=0;k<3;k++){c.beginPath();c.arc(tx,ty,20+k*22+pl*8,0,7);c.stroke()}
  c.fillStyle=K6.red;c.beginPath();c.arc(tx,ty,10,0,7);c.fill();
  // strike arcs from the left edge
  [[cx-R+30,cy+160,0],[cx-R+60,cy-150,0.35]].forEach(([sx,sy,dl])=>{const a0=st+dl,p=clamp((t-a0)/1.1);if(p<=0)return;const mx=(sx+tx)/2,my=Math.min(sy,ty)-180;c.strokeStyle='rgba(255,197,66,.9)';c.lineWidth=5;c.setLineDash([16,10]);c.beginPath();
    let hx=sx,hy=sy;for(let i=0;i<=40*p;i++){const u=i/40,x=(1-u)*(1-u)*sx+2*(1-u)*u*mx+u*u*tx,y=(1-u)*(1-u)*sy+2*(1-u)*u*my+u*u*ty;i?c.lineTo(x,y):c.moveTo(x,y);hx=x;hy=y}c.stroke();c.setLineDash([]);
    if(p<1){glow(c,hx,hy,46,'255,200,80',0.9);c.fillStyle='#fff';c.beginPath();c.arc(hx,hy,7,0,7);c.fill()}
    if(p>=1){const f=clamp((t-a0-1.1)/0.6);if(f<1){glow(c,tx,ty,180*(0.5+f),'255,140,40',0.9*(1-f));glow(c,tx,ty,80,'255,255,220',0.8*(1-f))}}});
  c.restore();c.strokeStyle='rgba(31,211,138,.6)';c.lineWidth=6;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  txt(c,'IRAN',tx+120,ty-70,40,K6.red,{w:800,alpha:eout((lt-0.3)/0.3)});txt(c,P.from,cx-R+20,cy+R+30,30,K6.gold,{w:800,alpha:eout((t-st)/0.3)});
  if(t>=st+1.1)S.ev(st+1.1,'boom',1);if(t>=st+1.45)S.ev(st+1.45,'boom',0.8);if(t>=st)S.ev(st,'whoosh',0.7);
  if(t>=wa){const k=1+1.3*(1-eout((t-wa)/0.22));c.save();c.translate(540,1040);c.rotate(-0.08);c.scale(k,k);c.globalAlpha=clamp((t-wa)/0.08);c.fillStyle='rgba(255,77,94,.2)';rr(c,-260,-78,520,156,20);c.fill();c.strokeStyle=K6.red;c.lineWidth=10;rr(c,-260,-78,520,156,20);c.stroke();txt(c,'WAR',0,6,110,K6.red,{w:800});c.restore();S.ev(wa,'stamp',1)}
  c.restore();ksrc(c,S,P.src)};

// OIL: a narrow strait, a tanker stops at a CLOSED gate; then an oil barrel with a price counter racing $72 -> $110+
SCN.koil=(c,t,S)=>{const P=S.P,lt=S.lt,ca=S.A(P.closeAt),pa=S.A(P.priceAt),ia=S.A(P.indiaAt);kbg(c,t,'255,159,28');c.save();kcam(c,S,0.04,ca,t);
  kpill(c,P.date,540,300,{bg:K6.saff,fg:'#08101F',sz:34,scale:back(lt/0.35)});kh(c,P.title,540,385,62,{a:eout(lt/0.3)});
  // strait panel
  const y0=470,h=330;c.save();rr(c,80,y0,920,h,30);c.clip();c.fillStyle='#0B2A45';c.fillRect(80,y0,920,h);
  for(let i=0;i<14;i++){const wy=y0+20+i*24,off=(t*40+i*30)%120;c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=2;c.beginPath();for(let x=80-off;x<1000;x+=60){c.moveTo(x,wy);c.quadraticCurveTo(x+15,wy-6,x+30,wy)}c.stroke()}
  c.fillStyle='#3B2F22';c.beginPath();c.moveTo(80,y0);c.lineTo(1000,y0);c.lineTo(1000,y0+90);c.quadraticCurveTo(640,y0+150,560,y0+125);c.quadraticCurveTo(420,y0+100,80,y0+70);c.closePath();c.fill();
  c.beginPath();c.moveTo(80,y0+h);c.lineTo(1000,y0+h);c.lineTo(1000,y0+h-70);c.quadraticCurveTo(700,y0+h-90,600,y0+h-125);c.quadraticCurveTo(440,y0+h-150,80,y0+h-90);c.closePath();c.fill();
  txt(c,'STRAIT OF HORMUZ',540,y0+40,30,'rgba(255,255,255,.7)',{w:800});
  // tanker moving right until the gate
  const gx=640,stop=t>=ca,tp=stop?Math.min(1,(ca-S.start)/2.5):clamp(lt/2.5),sx=lerp(170,gx-150,eio(tp));
  c.save();c.translate(sx,y0+h/2+8);c.fillStyle='#C0392B';c.beginPath();c.moveTo(-110,-10);c.lineTo(110,-10);c.lineTo(90,30);c.lineTo(-95,30);c.closePath();c.fill();c.fillStyle='#ECF0F1';c.fillRect(50,-45,40,35);c.fillStyle='#7F8C8D';[-70,-30,10].forEach(x=>{c.beginPath();c.ellipse(x,-14,16,10,0,0,7);c.fill()});c.restore();
  txt(c,'OIL TANKER',sx,y0+h/2+70,22,'rgba(255,255,255,.7)',{w:800});
  if(stop){const k=back((t-ca)/0.35);c.save();c.translate(gx,y0+h/2);c.scale(k,k);c.strokeStyle=K6.red;c.lineWidth=12;c.beginPath();c.moveTo(0,-110);c.lineTo(0,110);c.stroke();
    for(let i=-100;i<100;i+=40){c.fillStyle=(i/40)%2?K6.red:'#fff';c.fillRect(-12,i,24,20)}c.restore();kpill(c,'CLOSED',gx+150,y0+h/2,{bg:K6.red,fg:'#fff',sz:44,scale:k});shake(c,t,ca,8);S.ev(ca,'stamp',0.9)}
  c.restore();c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=3;rr(c,80,y0,920,h,30);c.stroke();
  // barrel + price
  if(t>=pa){const q=eio(clamp((t-pa)/1.8)),v=lerp(72,110,q);const bx=290,by=1020,k=back((t-pa)/0.35);
    c.save();c.translate(bx,by);c.scale(k,k);c.fillStyle='#1E1E1E';rr(c,-80,-110,160,220,26);c.fill();c.fillStyle=K6.saff;[-60,0,60].forEach(y=>c.fillRect(-80,y-6,160,12));txt(c,'OIL',0,-80,30,'#fff',{w:800});c.restore();
    txt(c,'$'+Math.round(v)+(q>0.99?'+':''),640,990,140,q>0.4?K6.red:K6.gold,{w:800,stroke:14,sc:'rgba(0,0,0,.6)'});txt(c,'Brent crude · 2 hafte mein',640,1080,32,K6.mute,{w:700});
    if(q<1)S.ev(pa,'riser',0.6)}
  if(t>=ia){kpill(c,'India: zyaadatar tel import',540,1170,{bg:'rgba(12,24,48,.95)',fg:K6.gold,sz:36,scale:back((t-ia)/0.35)});S.ev(ia,'pop',0.7)}
  c.restore();ksrc(c,S,P.src)};

// MONEY OUT: rupee notes fly out of an INDIA box through an EXIT door; counter stacks to ₹1 lakh crore+
SCN.kmoney=(c,t,S)=>{const P=S.P,lt=S.lt,st=S.A(P.at),ea=S.A(P.endAt);kbg(c,t,'255,77,94');c.save();kcam(c,S,0.04,ea,t);
  kpill(c,P.date,540,300,{bg:K6.red,fg:'#fff',sz:34,scale:back(lt/0.35)});kh(c,P.title,540,385,62,{a:eout(lt/0.3)});
  // India box (left) and EXIT (right)
  c.fillStyle=K6.card;rr(c,90,520,330,330,36);c.fill();c.strokeStyle=K6.saff;c.lineWidth=5;rr(c,90,520,330,330,36);c.stroke();
  [K6.saff,'#fff',K6.green].forEach((col,i)=>{c.fillStyle=col;c.fillRect(150,600+i*40,210,40)});c.strokeStyle='#1E3A8A';c.lineWidth=3;c.beginPath();c.arc(255,660,16,0,7);c.stroke();txt(c,'INDIA',255,800,44,K6.txt,{w:800});
  c.fillStyle='rgba(255,77,94,.15)';rr(c,700,540,280,290,24);c.fill();c.strokeStyle=K6.red;c.lineWidth=5;rr(c,700,540,280,290,24);c.stroke();txt(c,'EXIT →',840,600,44,K6.red,{w:800});txt(c,'Foreign',840,700,34,K6.mute,{w:700});txt(c,'investors',840,745,34,K6.mute,{w:700});
  // flying notes
  if(t>=st){const R=rnd(9);for(let i=0;i<26;i++){const d=R()*2.6,sp=0.9+R()*0.5,p=((t-st-d)*sp)%1.6/1.6;if(t-st<d)continue;const x=lerp(380,760,p),y=lerp(640+R()*120,600+R()*160,p)-Math.sin(p*Math.PI)*(80+R()*90),rt=p*6+i;
    c.save();c.translate(x,y);c.rotate(rt);c.globalAlpha=1-Math.max(0,(p-0.85)/0.15);c.fillStyle='#7BC67E';rr(c,-34,-18,68,36,5);c.fill();c.strokeStyle='#2E7D32';c.lineWidth=2;rr(c,-34,-18,68,36,5);c.stroke();txt(c,'₹',0,1,26,'#1B5E20',{w:800});c.restore()}
    S.ev(st,'whoosh',0.6)}
  if(t>=st){const q=eout(clamp((t-st)/2.4));txt(c,'−₹'+(1.0*q).toFixed(2)+' lakh crore'+(q>0.99?'+':''),540,990,92,K6.red,{w:800,stroke:12,sc:'rgba(0,0,0,.6)'});txt(c,'sirf March 2026 mein nikaale',540,1080,34,K6.mute,{w:700,alpha:q})}
  if(t>=ea){kpill(c,'DARR = SELLING',540,1170,{bg:K6.red,fg:'#fff',sz:40,scale:back((t-ea)/0.35)});S.ev(ea,'hit',0.8)}
  c.restore();ksrc(c,S,P.src)};

// CLIFFHANGER with character: two thought bubbles, hidden ₹, then NEXT PART + follow
SCN.kcliffc=(c,t,S)=>{const P=S.P,lt=S.lt,qa=S.A(P.qAt),na=S.A(P.nextAt),fa=Math.min(S.A(P.followAt),na+0.6);kbg(c,t,'255,197,66');c.save();kcam(c,S,0.04,na,t);
  const out=eio(clamp((t-na)/0.5));
  c.save();c.globalAlpha=1-out;kchar(c,t,[[S.start,'thinking']],{base:1250,sc:0.72});c.restore();
  const ka=back(lt/0.35),kb=back((lt-0.25)/0.35);
  const bub=(x,y,s,col,k)=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='rgba(255,255,255,.96)';rr(c,-190,-70,380,140,70);c.fill();c.beginPath();c.arc(x<540?120:-120,95,18,0,7);c.fill();c.beginPath();c.arc(x<540?150:-150,130,10,0,7);c.fill();txt(c,s,0,4,66,col,{w:800});c.restore()};
  if(out<1){c.save();c.globalAlpha=1-out;bub(290,560,P.a,K6.red,ka);bub(790,560,P.b,'#0E9F6E',kb);c.restore()}
  if(t>=qa&&out<1){c.save();c.globalAlpha=1-out;kh(c,P.q,540,370,84,{scale:back((t-qa)/0.35)});c.restore();S.ev(qa,'riser',0.5)}
  if(t>=na){const k=back((t-na)/0.4);c.save();c.translate(540,640);c.scale(k,k);c.fillStyle=K6.red;rr(c,-300,-90,600,180,46);c.fill();txt(c,P.next,0,4,92,'#fff',{w:800});c.restore();S.ev(na,'boom',0.7);
    txt(c,P.tease,540,800,44,K6.txt,{w:800,alpha:clamp((t-na-0.2)/0.3)})}
  if(t>=fa){kpill(c,'+ FOLLOW',540,960,{bg:K6.gold,sz:66,scale:back((t-fa)/0.4)*(1+0.05*Math.sin(t*9))});txt(c,'@indianmarketuncovered',540,1060,34,K6.txt,{w:700,alpha:clamp((t-fa)/0.3)});S.ev(fa,'pop',0.8)}
  c.restore();ksrc(c,S,P.src)};

// Story thumbnail v2 (25 Dec 2026): shocked character, ₹ drop, war accent; key text inside the 4:5 grid crop (y 285-1635)
window.renderCoverV6b=(P)=>{const c=ctx;c.setTransform(1,0,0,1,0,0);kbg(c,1,'255,77,94');
  c.fillStyle='rgba(255,40,60,.10)';c.fillRect(0,0,W,H);
  // war glow + radar rings behind the character
  glow(c,540,980,620,'255,120,40',0.35);glow(c,540,980,260,'255,220,150',0.25);
  c.save();c.strokeStyle='rgba(255,77,94,.35)';c.lineWidth=4;for(let r=180;r<=520;r+=85){c.beginPath();c.arc(540,1000,r,0,7);c.stroke()}c.restore();
  [[150,860,-0.6],[930,900,0.5]].forEach(([x,y,a])=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='rgba(255,197,66,.85)';c.lineWidth=6;c.setLineDash([18,12]);c.beginPath();c.moveTo(-160,90);c.quadraticCurveTo(-40,-60,90,-10);c.stroke();c.setLineDash([]);glow(c,90,-10,40,'255,230,150',0.9);c.restore()});
  kpill(c,P.kicker||'WAR · OIL · NIFTY 2026',540,320,{bg:K6.red,fg:'#fff',sz:38});
  // ₹ drop
  txt(c,P.big,540,450,110,K6.gold,{w:800,stroke:12,sc:'rgba(0,0,0,.7)'});c.save();c.strokeStyle=K6.red;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(270,462);c.lineTo(810,438);c.stroke();c.restore();
  txt(c,'▼',230,615,90,K6.red,{w:800,stroke:10,sc:'rgba(0,0,0,.6)'});txt(c,P.bigTo,575,610,190,K6.red,{w:800,stroke:18,sc:'rgba(0,0,0,.75)',maxW:820});
  // character
  c.save();c.translate(540,1270);c.scale(0.82,0.82);c.translate(-540,-1260);rahul(c,1.2,Object.assign({},MOODS.shocked,{sweat:1}));c.restore();
  // WAR stamp
  c.save();c.translate(830,820);c.rotate(0.16);c.fillStyle='rgba(255,77,94,.22)';rr(c,-150,-62,300,124,16);c.fill();c.strokeStyle=K6.red;c.lineWidth=9;rr(c,-150,-62,300,124,16);c.stroke();txt(c,'WAR',0,6,86,K6.red,{w:800});c.restore();
  // headline band
  c.fillStyle='rgba(4,7,15,.88)';rr(c,40,1300,1000,250,40);c.fill();c.strokeStyle=K6.gold;c.lineWidth=5;rr(c,40,1300,1000,250,40);c.stroke();
  kh(c,P.line1,540,1370,90,{});kh(c,P.line2,540,1475,104,{hi:K6.red});
  txt(c,P.date||'News only · Not investment advice',540,1600,30,K6.mute,{w:700});OVERLAY(c,0);return cv.toDataURL('image/jpeg',0.93)};

// Story thumbnail v3 (25 Dec 2026): channel poster layout (navy, gold, brand pill, tag, left headline, bottom bar) with an illustrated war scene on top
window.renderCoverV6c=(P)=>{const c=ctx;c.setTransform(1,0,0,1,0,0);const NAVY='#0b1626',G='#d4a63c',R='#ff4d5e';
  c.fillStyle=NAVY;c.fillRect(0,0,W,H);
  // sky
  let g=c.createLinearGradient(0,0,0,860);g.addColorStop(0,'#12081a');g.addColorStop(.45,'#3b0f18');g.addColorStop(.85,'#a3361a');g.addColorStop(1,'#f07a2a');c.fillStyle=g;c.fillRect(0,0,W,860);
  for(let i=0;i<70;i++){const x=(i*397)%W,y=(i*211)%520;c.fillStyle=`rgba(255,255,255,${0.15+((i*37)%10)/25})`;c.fillRect(x,y,2+(i%3),2+(i%3))}
  // explosions on horizon
  [[170,830,260],[520,815,200],[930,835,240]].forEach(([x,y,r])=>{glow(c,x,y,r,'255,140,40',0.75);glow(c,x,y,r*0.45,'255,235,170',0.9)});
  // smoke columns
  [[150,780],[540,770],[900,790]].forEach(([x,y])=>{for(let k=0;k<6;k++){glow(c,x+k*30*Math.sin(k*1.3),y-k*75,80+k*22,'20,10,16',0.5-k*0.06)}});
  // missile trails with glowing heads
  [[-40,700,380,140,300,60],[60,860,700,240,560,120],[1120,760,760,170,860,40],[1120,600,640,330,880,250]].forEach(([x0,y0,x1,y1,cx,cy])=>{c.save();const lg=c.createLinearGradient(x0,y0,x1,y1);lg.addColorStop(0,'rgba(255,200,120,0)');lg.addColorStop(1,'rgba(255,235,180,.95)');c.strokeStyle=lg;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();glow(c,x1,y1,55,'255,240,190',1);glow(c,x1,y1,120,'255,120,40',0.5);c.restore()});
  // refinery silhouette
  c.fillStyle='#07060a';c.fillRect(0,840,W,30);
  [[40,700,26,150],[120,740,40,110],[300,690,22,160],[620,720,30,130],[700,760,90,90],[980,705,26,145]].forEach(([x,y,w,h])=>{c.fillRect(x,y,w,h)});
  [[220,800,70],[420,795,85],[820,800,75]].forEach(([x,y,r])=>{c.beginPath();c.ellipse(x,y+20,r,40,0,Math.PI,0);c.fill();c.fillRect(x-r,y+20,2*r,30)});
  [[53,700],[313,690],[993,705]].forEach(([x,y])=>{glow(c,x,y-20,70,'255,170,60',0.95);c.fillStyle='#ffd27a';c.beginPath();c.moveTo(x-12,y);c.quadraticCurveTo(x,y-70,x+12,y);c.fill()});
  // water + tanker
  g=c.createLinearGradient(0,870,0,1180);g.addColorStop(0,'#3a1a1a');g.addColorStop(1,NAVY);c.fillStyle=g;c.fillRect(0,870,W,320);
  c.strokeStyle='rgba(255,150,70,.35)';c.lineWidth=3;for(let i=0;i<5;i++){const y=895+i*24;c.beginPath();c.moveTo(80+i*37%200,y);c.lineTo(420+i*53%300,y);c.stroke()}
  c.fillStyle='#050408';c.beginPath();c.moveTo(60,960);c.lineTo(560,960);c.lineTo(520,1010);c.lineTo(100,1010);c.closePath();c.fill();c.fillRect(440,915,70,45);c.fillRect(470,890,16,25);
  // Nifty crash line
  const pts=[[70,330],[190,300],[280,380],[360,350],[450,470],[520,440],[600,590],[660,560],[720,700]];
  c.save();c.lineJoin='round';c.lineCap='round';c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=22;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  const lg=c.createLinearGradient(70,0,720,0);lg.addColorStop(0,G);lg.addColorStop(1,R);c.strokeStyle=lg;c.lineWidth=12;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  c.fillStyle=R;c.translate(720,700);c.rotate(Math.atan2(140,60));c.beginPath();c.moveTo(34,0);c.lineTo(-18,-26);c.lineTo(-18,26);c.closePath();c.fill();c.restore();
  c.save();c.fillStyle=R;rr(c,470,250,330,78,14);c.fill();txt(c,P.chip||'NIFTY ▼ 14.5%',635,290,44,'#fff',{w:800,maxW:300});c.restore();
  // shocked character on the right
  c.save();c.translate(830,1235);c.scale(0.78,0.78);c.translate(-540,-1260);rahul(c,1.2,Object.assign({},MOODS.shocked,{sweat:1}));c.restore();
  // poster fade
  g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(11,22,38,.55)');g.addColorStop(.12,'rgba(11,22,38,.1)');g.addColorStop(.47,'rgba(11,22,38,.25)');g.addColorStop(.6,NAVY);g.addColorStop(1,NAVY);c.fillStyle=g;c.fillRect(0,0,W,H);
  // top row
  c.save();c.font=font(30,800);try{c.letterSpacing='3px'}catch(e){}const bw=c.measureText('INDIAN MARKET UNCOVERED').width+44;c.fillStyle='rgba(11,22,38,.6)';rr(c,70,70,bw,62,8);c.fill();c.strokeStyle=G;c.lineWidth=2;rr(c,70,70,bw,62,8);c.stroke();c.fillStyle=G;c.textBaseline='middle';c.textAlign='left';c.fillText('INDIAN MARKET UNCOVERED',92,103);
  c.font=font(30,600);c.fillStyle='rgba(255,255,255,.9)';c.textAlign='right';c.fillText(P.date||'',1010,103);c.restore();
  // tag + headline + sub (left aligned)
  const L=70;c.save();c.font=font(30,800);try{c.letterSpacing='4px'}catch(e){}const tw=c.measureText(P.tag).width+40;c.fillStyle=P.tagRed?R:G;rr(c,L,P.tagY||1010,tw,50,6);c.fill();c.fillStyle=P.tagRed?'#fff':NAVY;c.textBaseline='middle';c.textAlign='left';c.fillText(P.tag,L+20,(P.tagY||1010)+26);c.restore();
  const hs=P.hs||120;let y=(P.tagY||1010)+50+26+hs*0.55;
  P.lines.forEach(line=>{c.save();c.font=font(hs,800);c.textBaseline='middle';c.textAlign='left';let x=L;String(line).split('*').forEach((seg,i)=>{c.fillStyle=i%2?G:'#fff';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=12;c.fillText(seg,x,y);x+=c.measureText(seg).width});c.restore();y+=hs*1.02});
  y+=10;(P.sub||[]).forEach(s=>{c.save();c.font=font(44,600);c.fillStyle='rgba(255,255,255,.85)';c.textBaseline='middle';c.textAlign='left';c.fillText(s,L,y+22);c.restore();y+=55});
  // bottom bar
  c.save();c.fillStyle=G;c.fillRect(70,1735,940,3);c.font=font(28,600);c.fillStyle='rgba(255,255,255,.75)';c.textBaseline='middle';c.textAlign='left';c.fillText(P.barL||'News only · Not investment advice',70,1780);c.textAlign='right';c.fillText(P.barR||'Real Nifty data',1010,1780);c.restore();
  return cv.toDataURL('image/jpeg',0.93)};

// ===== Part 2 scenes (26 Dec 2026) =====
// friend = same rig, hue-shifted shirt so the two people read as different
function kfriend(c,t,seq,o){const a=SHIRT,b=SHIRT_D;SHIRT='#E8892B';SHIRT_D='#C46F1C';kchar(c,t,seq,o);SHIRT=a;SHIRT_D=b}
// FORK: sold vs held; result mode animates the held value below the sold one
SCN.kfork=(c,t,S)=>{const P=S.P,lt=S.lt,sa=S.A(P.soldAt),qa=P.qAt?S.A(P.qAt):1e9,ca=P.bTo?S.A(P.cmpAt):1e9;kbg(c,t,P.bTo?'255,77,94':'255,197,66');c.save();kcam(c,S,0.04,P.bTo?ca:sa,t);
  kh(c,P.title,540,345,78,{a:eout(lt/0.3)});
  const panel=(x,lab,col,k)=>{c.save();c.translate(x,0);c.globalAlpha=k;c.fillStyle='rgba(12,24,48,.8)';rr(c,-225,440,450,760,34);c.fill();c.strokeStyle=col;c.lineWidth=4;rr(c,-225,440,450,760,34);c.stroke();kpill(c,lab,0,490,{bg:col,fg:'#08101F',sz:38});c.restore()};
  const ka=eout(lt/0.3),kb=eout((lt-0.2)/0.3);panel(295,P.aLab,K6.saff,ka);panel(785,P.bLab,K6.green,kb);
  // sold side: locked value + SOLD stamp
  txt(c,kfmt(P.aVal),295,600,74,K6.txt,{w:800,alpha:ka,stroke:8,sc:'rgba(0,0,0,.5)'});txt(c,P.aSub||'',295,660,28,K6.mute,{w:700,alpha:ka});
  if(t>=sa){const k=1+1.2*(1-eout((t-sa)/0.22));c.save();c.translate(295,770);c.rotate(-0.12);c.scale(k,k);c.globalAlpha=clamp((t-sa)/0.08);c.strokeStyle=K6.saff;c.lineWidth=8;rr(c,-130,-46,260,92,14);c.stroke();txt(c,P.stamp||'SOLD',0,4,58,K6.saff,{w:800});c.restore();S.ev(sa,'stamp',0.8)}
  // held side: value (moves in result mode)
  const q=eio(clamp((t-ca)/0.8)),v=lerp(P.bVal,P.bTo||P.bVal,q),down=q>0.02;
  txt(c,kfmt(v),785,600,74,down?K6.red:K6.txt,{w:800,alpha:kb,stroke:8,sc:'rgba(0,0,0,.5)'});txt(c,down&&q>0.5?(P.bSubTo||''):(P.bSub||''),785,660,28,K6.mute,{w:700,alpha:kb});
  if(P.gap&&t>=ca+0.9){kpill(c,P.gap,785,750,{bg:K6.red,fg:'#fff',sz:44,scale:back((t-ca-0.9)/0.4)});S.ev(ca+0.9,'hit',0.9);shake(c,t,ca+0.9,8)}
  kfriend(c,t,[[S.start,P.bTo?'smug':'neutral']],{x:295,base:1190,sc:0.5});
  kchar(c,t,[[S.start,'thinking'],...(P.bTo?[[ca+0.7,'shocked']]:[])],{x:785,base:1190,sc:0.5});
  if(t>=qa){const k=back((t-qa)/0.35);c.save();c.translate(540,880);c.scale(k,k);c.fillStyle=K6.gold;c.beginPath();c.arc(0,0,78,0,7);c.fill();txt(c,'?',0,6,110,'#08101F',{w:800});c.restore();S.ev(qa,'pop',0.8)}
  c.restore();ksrc(c,S,P.src)};
// PAPER LOSS: app screen, grey dashed loss; SELL pressed -> stamped ASLI LOSS
SCN.kpaper=(c,t,S)=>{const P=S.P,lt=S.lt,pa=S.A(P.paperAt),sa=S.A(P.sellAt);kbg(c,t);c.save();kcam(c,S,0.05,sa,t);kh(c,P.title,540,345,74,{a:eout(lt/0.3)});
  const k=back(lt/0.45);c.save();c.translate(540,800);c.scale(k,k);
  c.fillStyle='#0E1116';rr(c,-270,-380,540,760,56);c.fill();c.strokeStyle='#2A3242';c.lineWidth=10;rr(c,-270,-380,540,760,56);c.stroke();
  txt(c,'MERA PORTFOLIO',0,-300,30,K6.mute,{w:800});txt(c,kfmt(P.val),0,-200,96,K6.txt,{w:800});
  const sold=t>=sa,lc=sold?K6.red:'rgba(200,210,230,.55)';
  c.save();if(!sold){c.setLineDash([12,8])}c.strokeStyle=lc;c.lineWidth=4;rr(c,-210,-120,420,130,24);c.stroke();c.restore();
  txt(c,P.loss,0,-58,70,lc,{w:800});
  if(t>=pa&&!sold){txt(c,'PAPER LOSS · sirf screen par',0,50,30,K6.gold,{w:800,alpha:clamp((t-pa)/0.3)});S.ev(pa,'pop',0.6)}
  // SELL button
  const press=sold?1-0.12*Math.max(0,1-(t-sa)/0.25):1+0.04*Math.sin(t*8);c.save();c.translate(0,230);c.scale(press,press);c.fillStyle=K6.red;rr(c,-180,-55,360,110,55);c.fill();txt(c,'SELL',0,4,56,'#fff',{w:800});c.restore();
  c.restore();
  if(sold){const kk=1+1.3*(1-eout((t-sa-0.15)/0.22));c.save();c.translate(540,850);c.rotate(-0.1);c.scale(kk,kk);c.globalAlpha=clamp((t-sa-0.15)/0.08);c.fillStyle='rgba(255,77,94,.18)';rr(c,-290,-80,580,160,20);c.fill();c.strokeStyle=K6.red;c.lineWidth=10;rr(c,-290,-80,580,160,20);c.stroke();txt(c,P.stamp||'ASLI LOSS',0,6,96,K6.red,{w:800});c.restore();S.ev(sa+0.15,'stamp',1);shake(c,t,sa+0.15,10)}
  c.restore();ksrc(c,S,P.src)};
// PEACE: white flag waves; big green day counter. broken mode: flag greys, NO DEAL stamp
SCN.kpeace=(c,t,S)=>{const P=S.P,lt=S.lt,ua=P.up?S.A(P.upAt):1e9,na=P.note?S.A(P.noteAt):1e9,ba=P.broken?S.A(P.brokenAt):1e9;kbg(c,t,P.broken?'255,77,94':'31,211,138');c.save();kcam(c,S,0.04,Math.min(ua,ba),t);
  kpill(c,P.date,540,300,{bg:P.broken?K6.red:K6.green,fg:P.broken?'#fff':'#04121A',sz:34,scale:back(lt/0.35)});kh(c,P.title,540,385,64,{a:eout(lt/0.3)});
  // flag
  const br=t>=ba,fx=260,fy=470;c.fillStyle='#8B6B4A';rr(c,fx-8,fy,16,560,8);c.fill();
  c.save();c.beginPath();const fw=440,fh=280;for(let i=0;i<=30;i++){const u=i/30,x=fx+8+u*fw,y=fy+20+Math.sin(t*5-u*6)*18*u;i?c.lineTo(x,y):c.moveTo(x,y)}
  for(let i=30;i>=0;i--){const u=i/30,x=fx+8+u*fw,y=fy+20+fh+Math.sin(t*5-u*6)*18*u;c.lineTo(x,y)}c.closePath();c.fillStyle=br?'#5B6577':'#F6F8FC';c.shadowColor='rgba(255,255,255,.4)';c.shadowBlur=br?0:30;c.fill();c.restore();
  txt(c,P.flag||'CEASEFIRE',fx+8+fw/2,fy+20+fh/2,52,br?'#2A3242':'#0E9F6E',{w:800,rot:-0.04});
  if(br){const k=1+1.2*(1-eout((t-ba)/0.22));c.save();c.translate(560,700);c.rotate(-0.12);c.scale(k,k);c.globalAlpha=clamp((t-ba)/0.08);c.fillStyle='rgba(255,77,94,.2)';rr(c,-250,-75,500,150,18);c.fill();c.strokeStyle=K6.red;c.lineWidth=10;rr(c,-250,-75,500,150,18);c.stroke();txt(c,P.stamp||'NO DEAL',0,6,90,K6.red,{w:800});c.restore();S.ev(ba,'stamp',1);shake(c,t,ba,10)}
  if(t>=ua){const q=eio(clamp((t-ua)/1.2)),v=Math.round(P.up*q);txt(c,'+'+v,540,960,190,K6.green,{w:800,stroke:16,sc:'rgba(0,0,0,.6)',scale:back((t-ua)/0.35)});txt(c,P.upSub||'',540,1070,36,K6.mute,{w:700});S.ev(ua,'riser',0.6);if(q>=1)S.ev(ua+1.2,'hit',0.8)}
  if(t>=na){kpill(c,P.note,540,1160,{bg:'rgba(12,24,48,.95)',fg:K6.gold,sz:36,scale:back((t-na)/0.35)});S.ev(na,'pop',0.7)}
  c.restore();ksrc(c,S,P.src)};
// CRUDE: oil barrel + price counter from -> to; optional stamp
SCN.kcrude=(c,t,S)=>{const P=S.P,lt=S.lt,pa=S.A(P.priceAt),sa=P.stamp?S.A(P.stampAt):1e9,dn=P.to<P.from;kbg(c,t,dn?'31,211,138':'255,159,28');c.save();kcam(c,S,0.04,sa<1e9?sa:pa,t);
  kpill(c,P.date,540,300,{bg:dn?K6.green:K6.saff,fg:'#04121A',sz:34,scale:back(lt/0.35)});kh(c,P.title,540,385,64,{a:eout(lt/0.3)});
  if(t>=sa){const k=1+1.2*(1-eout((t-sa)/0.22));c.save();c.translate(540,560);c.rotate(-0.08);c.scale(k,k);c.globalAlpha=clamp((t-sa)/0.08);c.fillStyle=dn?'rgba(31,211,138,.18)':'rgba(255,77,94,.18)';rr(c,-300,-75,600,150,18);c.fill();c.strokeStyle=dn?K6.green:K6.red;c.lineWidth=10;rr(c,-300,-75,600,150,18);c.stroke();txt(c,P.stamp,0,6,84,dn?K6.green:K6.red,{w:800});c.restore();S.ev(sa,'stamp',0.9)}
  const k=back(lt/0.4),bx=290,by=900;c.save();c.translate(bx,by);c.scale(k,k);c.fillStyle='#1E1E1E';rr(c,-90,-130,180,260,28);c.fill();c.fillStyle=K6.saff;[-70,0,70].forEach(y=>c.fillRect(-90,y-7,180,14));txt(c,'OIL',0,-96,34,'#fff',{w:800});c.restore();
  const q=eio(clamp((t-pa)/1.6)),v=lerp(P.from,P.to,q),col=q<0.02?K6.gold:(dn?K6.green:K6.red);
  txt(c,'$'+Math.round(v)+(P.plus&&q>0.99?'+':''),660,880,150,col,{w:800,stroke:14,sc:'rgba(0,0,0,.6)'});txt(c,P.sub||'Brent crude',660,975,32,K6.mute,{w:700});
  if(t>=pa+1.6)txt(c,dn?'▼':'▲',660,1080,80,col,{w:800,scale:back((t-pa-1.6)/0.3)});if(t>=pa)S.ev(pa,dn?'whoosh':'riser',0.6);
  c.restore();ksrc(c,S,P.src)};
// RATES: two rate-hike cards, then money flows from SHARE MARKET to SAFE, then an oil pill
SCN.krates=(c,t,S)=>{const P=S.P,lt=S.lt,fa=S.A(P.fedAt),ra=S.A(P.rbiAt),wa=S.A(P.flowAt),oa=P.oil?S.A(P.oilAt):1e9;kbg(c,t,'255,159,28');c.save();kcam(c,S,0.035,wa,t);
  kh(c,P.title,540,345,76,{a:eout(lt/0.3)});
  const card=(y,at,who,date,big,sub)=>{if(t<at)return;const k=back((t-at)/0.4);c.save();c.translate(540,y);c.scale(k,k);c.fillStyle='rgba(12,24,48,.92)';rr(c,-450,-85,900,170,30);c.fill();c.strokeStyle=K6.red;c.lineWidth=4;rr(c,-450,-85,900,170,30);c.stroke();
    txt(c,who,-410,-22,52,K6.txt,{w:800,align:'left'});txt(c,date,-410,36,30,K6.mute,{w:700,align:'left'});txt(c,'▲',150,0,90,K6.red,{w:800});txt(c,big,300,-10,54,K6.red,{w:800});txt(c,sub,300,40,26,K6.mute,{w:700});c.restore();S.ev(at,'hit',0.7)};
  card(530,fa,'US FED','16 SEP 2026','RATE UP','3 saal mein pehli baar');card(730,ra,'RBI','7 OCT 2026','5.5%','repo rate up');
  if(t>=wa){const k=eout((t-wa)/0.4);c.save();c.globalAlpha=k;const box=(x,lab,col)=>{c.fillStyle='rgba(12,24,48,.92)';rr(c,x-170,880,340,160,26);c.fill();c.strokeStyle=col;c.lineWidth=4;rr(c,x-170,880,340,160,26);c.stroke();txt(c,lab,x,960,40,col,{w:800})};
    box(250,'SHARE MARKET',K6.red);box(830,'SAFE',K6.green);txt(c,'→',540,960,90,K6.gold,{w:800});
    for(let i=0;i<7;i++){const p=((t-wa)*0.8+i/7)%1,x=lerp(380,700,p),y=900+Math.sin(p*Math.PI)*-70+i%2*20;c.save();c.translate(x,y);c.rotate(p*2);c.fillStyle='#3FA66B';rr(c,-34,-18,68,36,6);c.fill();txt(c,'₹',0,2,24,'#fff',{w:800});c.restore()}
    txt(c,'Loan mehenga · paisa safe jagah',540,1090,32,K6.mute,{w:700});c.restore();S.ev(wa,'whoosh',0.6)}
  if(t>=oa){kpill(c,P.oil,540,1170,{bg:K6.red,fg:'#fff',sz:38,scale:back((t-oa)/0.35)});S.ev(oa,'pop',0.8)}
  c.restore();ksrc(c,S,P.src)};
// TYPING + BREAKING: he types to the friend, SEND pulses, a BREAKING banner from America drops in
SCN.ktype=(c,t,S)=>{const P=S.P,lt=S.lt,ta=S.A(P.typeAt),ea=S.A(P.typedAt),na=S.A(P.newsAt);kbg(c,t,'255,197,66');c.save();kcam(c,S,0.05,na,t);
  txt(c,P.title||'',540,330,40,K6.mute,{w:700,alpha:eout(lt/0.3)});
  const k=back(lt/0.45);c.save();c.translate(540,800);c.scale(k,k);if(t>=na)shake(c,t,na,12);
  c.fillStyle='#0E1116';rr(c,-290,-420,580,840,58);c.fill();c.strokeStyle='#2A3242';c.lineWidth=10;rr(c,-290,-420,580,840,58);c.stroke();
  c.fillStyle='#161C26';rr(c,-270,-400,540,104,38);c.fill();c.fillStyle=K6.saff;c.beginPath();c.arc(-200,-348,32,0,7);c.fill();txt(c,'D',-200,-346,38,'#08101F',{w:800});txt(c,P.from,-150,-348,32,K6.txt,{w:800,align:'left'});
  // their old message
  c.font=font(40,800);const ow=c.measureText(P.old).width+60;c.fillStyle='#26303F';rr(c,-250,-260,ow,90,30);c.fill();txt(c,P.old,-250+ow/2,-214,40,'#fff',{w:800});
  // input box with typed text
  const n=Math.floor(P.msg.length*clamp((t-ta)/Math.max(0.5,ea-ta))),s=P.msg.slice(0,n)+(Math.floor(t*3)%2&&t<na?'|':'');
  c.fillStyle='#1E2633';rr(c,-260,250,390,100,50);c.fill();txt(c,s,-240,300,36,'#fff',{w:700,align:'left',maxW:360});
  const pu=1+0.08*Math.sin(t*10);c.save();c.translate(200,300);c.scale(pu,pu);c.fillStyle=K6.green;c.beginPath();c.arc(0,0,52,0,7);c.fill();txt(c,'➤',4,2,46,'#04121A',{w:800});c.restore();
  if(t>=ta&&t<ea&&Math.floor(t*8)%2)S.ev(Math.floor(t*8)/8,'tick',0.2);
  c.restore();
  if(t>=na){const p=eout((t-na)/0.35),y=lerp(120,560,p);c.save();c.translate(540,y);c.fillStyle=K6.red;rr(c,-470,-110,940,220,30);c.fill();
    c.save();rr(c,-470,-110,940,60,30);c.clip();c.fillStyle='#1F3A8A';c.fillRect(-470,-110,940,60);for(let i=0;i<14;i++){txt(c,'★',-440+i*68,-80,30,'#fff',{w:800})}c.restore();
    txt(c,'BREAKING · AMERICA',0,-6,58,'#fff',{w:800});txt(c,P.news,0,62,36,'#FFE3E6',{w:700});c.restore();S.ev(na,'boom',0.9)}
  c.restore();ksrc(c,S,P.src)};
