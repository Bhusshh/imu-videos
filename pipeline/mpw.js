// ===== Money, Policy & World — scene library (IndianMarketUncovered) =====
const ACC='#38bdf8';
function rbiBuilding(c,x,y,s,a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);
  c.fillStyle='#1e293b';c.beginPath();c.moveTo(-330,-150);c.lineTo(0,-300);c.lineTo(330,-150);c.closePath();c.fill();
  c.strokeStyle='#64748b';c.lineWidth=6;c.stroke();
  c.fillStyle='#334155';c.fillRect(-340,-150,680,40);
  for(let i=0;i<6;i++){const px=-275+i*110;const g=c.createLinearGradient(px-22,0,px+22,0);g.addColorStop(0,'#475569');g.addColorStop(.5,'#cbd5e1');g.addColorStop(1,'#475569');c.fillStyle=g;c.fillRect(px-22,-110,44,250)}
  c.fillStyle='#334155';c.fillRect(-360,140,720,34);c.fillRect(-380,174,760,30);
  c.fillStyle=NC.amber;c.beginPath();c.arc(0,-205,34,0,7);c.fill();txt(c,'₹',0,-203,44,'#0b0f1a');
  txt(c,'CENTRAL BANK',0,-128,26,'#e2e8f0',{w:800});c.restore()}
function seriesTag(c,lt){} // reserved
SCN.mhook=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');const pulse=0.5+0.5*Math.sin(t*8);glow(c,540,1000,700,'239,68,68',0.10+0.08*pulse);
  kicker(c,lt,P.kicker,300,'red');
  if(P.icon)txt(c,P.icon,540,1180,300,'#fff',{alpha:clamp(lt/0.4),scale:0.9+0.1*eout(lt/0.6)});else rbiBuilding(c,540,1220,0.9,clamp(lt/0.4));
  const k=eio(clamp((lt-0.5)/1.6));const v=P.from+(P.to-P.from)*k;
  txt(c,v.toFixed(P.dec??2)+(P.unit??'%'),540,560,210,'#fff',{stroke:16,shadow:40,scale:1+0.05*Math.sin(t*10)*(k<1&&k>0?1:0)});
  txt(c,P.label,540,700,52,'#cbd5e1',{w:800,alpha:clamp(lt/0.4)});
  if(k>=1){const b=back((lt-2.1)/0.4);c.save();c.translate(540,800);c.rotate(-0.05);c.scale(b,b);c.fillStyle=NC.red;rr(c,-150,-50,300,100,22);c.fill();c.restore();txt(c,P.badge,540,802,66,'#fff',{scale:b,rot:-0.05})}
  if(P.sub){const at=S.A(P.subAt);txt(c,P.sub,540,1420,84,NC.amber,{alpha:clamp((t-at)/0.3),scale:back((t-at)/0.4),stroke:12,maxW:980})}
  S.ev(S.start+0.1,'riser',0.7);S.ev(S.start+2.1,'hit',1)};
// step chart of policy-rate history (real data points)
SCN.mstep=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'blue');kicker(c,lt,P.kicker,300,'cyan');headline(c,lt,P.title,410,74);
  const x0=150,x1=930,y0=1240,y1=640,pts=P.points,mn=P.min,mx=P.max;const Y=v=>y0-(v-mn)/(mx-mn)*(y0-y1);
  c.save();c.globalAlpha=clamp(lt/0.4);panelN(c,90,520,900,880,'rgba(56,189,248,.35)');
  for(let v=mn;v<=mx+1e-9;v+=P.step){c.strokeStyle='rgba(148,163,184,.18)';c.lineWidth=2;c.beginPath();c.moveTo(x0,Y(v));c.lineTo(x1,Y(v));c.stroke();txt(c,v.toFixed(2)+'%',x0-10,Y(v),26,'#94a3b8',{align:'right',w:700})}
  c.restore();
  const n=pts.length,dx=(x1-x0)/(n);
  pts.forEach((p,i)=>{const st=S.A(p.at);const k=eout((t-st)/0.6);if(t<st)return;const x=x0+dx*(i+0.5),y=Y(p.v);
    const hgt=(y0-y)*k;const g=c.createLinearGradient(0,y0-hgt,0,y0);g.addColorStop(0,C(p.col));g.addColorStop(1,shade(p.col,-90));c.fillStyle=g;rr(c,x-dx*0.32,y0-hgt,dx*0.64,hgt,14);c.fill();
    txt(c,p.v.toFixed(2)+'%',x,y0-hgt-40,58,'#fff',{alpha:k,stroke:6});txt(c,p.label,x,y0+46,32,'#cbd5e1',{w:700,maxW:dx});if(p.sub)txt(c,p.sub,x,y0+90,26,C(p.col),{w:800,maxW:dx});S.ev(st,'whoosh',0.4)});
  if(P.note){const at=S.A(P.note.at),k=eout((t-at)/0.4);if(t>=at){c.save();c.globalAlpha=k;panelN(c,90,1600,900,120,'rgba(239,68,68,.5)');c.restore();txt(c,P.note.text,540,1660,40,'#fde68a',{alpha:k,w:800,maxW:860});S.ev(at,'pop',0.5)}}
  if(P.src)txt(c,P.src,540,1872,24,'rgba(203,213,225,.7)',{w:600})};
// inflation gauge: tolerance band + reading
SCN.mgauge=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');kicker(c,lt,P.kicker,300,'red');headline(c,lt,P.title,410,74);
  const x0=120,x1=960,y=900,mn=P.min,mx=P.max,X=v=>x0+(v-mn)/(mx-mn)*(x1-x0);const a=clamp(lt/0.4);
  c.save();c.globalAlpha=a;c.fillStyle='rgba(148,163,184,.25)';rr(c,x0,y-30,x1-x0,60,30);c.fill();
  c.fillStyle='rgba(34,197,94,.45)';c.fillRect(X(P.lo),y-30,X(P.hi)-X(P.lo),60);c.restore();
  for(let v=mn;v<=mx;v++){txt(c,v+'%',X(v),y+80,32,'#94a3b8',{alpha:a,w:700})}
  txt(c,'TOLERANCE BAND '+P.lo+'–'+P.hi+'%',(X(P.lo)+X(P.hi))/2,y-80,32,NC.green,{alpha:a,w:800});
  c.save();c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=5;c.setLineDash([10,8]);c.beginPath();c.moveTo(X(P.target),y-40);c.lineTo(X(P.target),y+40);c.stroke();c.restore();txt(c,'TARGET '+P.target+'%',X(P.target),y+130,28,'#fff',{alpha:a,w:800});
  const st=S.A(P.at);const k=eio(clamp((t-st)/1.2));if(t>=st){const v=mn+(P.value-mn)*k,x=X(v);glow(c,x,y,160,'239,68,68',0.5);c.fillStyle=NC.red;c.beginPath();c.moveTo(x,y-50);c.lineTo(x-26,y-100);c.lineTo(x+26,y-100);c.closePath();c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,22,0,7);c.fill();c.fillStyle=NC.red;c.beginPath();c.arc(x,y,14,0,7);c.fill();
    txt(c,v.toFixed(1)+'%',x,y-170,120,NC.red,{stroke:10,shadow:30});S.ev(st,'whoosh',0.5);S.ev(st+1.2,'hit',0.8)}
  if(P.badge){const at=S.A(P.badge.at),b=back((t-at)/0.45);if(t>=at){c.save();c.translate(540,1230);c.scale(b,b);panelN(c,-420,-70,840,140,'rgba(239,68,68,.7)');c.restore();txt(c,P.badge.text,540,1232,52,'#fff',{scale:b,w:800,maxW:800});S.ev(at,'pop',0.6)}}
  if(P.src)txt(c,P.src,540,1872,24,'rgba(203,213,225,.7)',{w:600})};
// flow: RBI -> Banks -> You
SCN.mflow=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'blue');kicker(c,lt,P.kicker,300,'cyan');headline(c,lt,P.title,410,74);
  const nodes=P.nodes,ys=[620,960,1300];
  nodes.forEach((nd,i)=>{const st=S.A(nd.at);const k=back((t-st)/0.45);if(t<st)return;const y=ys[i];c.save();c.translate(540,y);c.scale(k,k);panelN(c,-360,-110,720,220,C(nd.col),'rgba(8,14,28,.94)');c.restore();
    txt(c,nd.label,540,y-30,60,'#fff',{scale:k,w:800});txt(c,nd.sub,540,y+44,40,C(nd.col),{scale:k,w:800,maxW:680});S.ev(st,'pop',0.5);
    if(i>0){const pa=clamp((t-st+0.3)/0.3);c.strokeStyle=`rgba(56,189,248,${0.6*pa})`;c.lineWidth=6;c.setLineDash([16,12]);c.lineDashOffset=-t*80;c.beginPath();c.moveTo(540,ys[i-1]+112);c.lineTo(540,y-112);c.stroke();c.setLineDash([]);
      for(let q=0;q<3;q++){const p=((t-st)*1.1+q/3)%1;const yy=lerp(ys[i-1]+112,y-112,p);glow(c,540,yy,40,'255,176,32',0.6);c.fillStyle=NC.amber;c.beginPath();c.arc(540,yy,12,0,7);c.fill()}}});
  if(P.side){const at=S.A(P.side.at),k=eout((t-at)/0.4);if(t>=at)txt(c,P.side.text,540,1500,44,'#fde68a',{alpha:k,w:800,maxW:960})}};
// quiz with options and reveal
SCN.mquiz=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');kicker(c,lt,'QUICK QUIZ',300,'amber');
  const qa=eout(lt/0.4);c.save();c.globalAlpha=qa;panelN(c,70,380,940,260,'rgba(255,176,32,.6)');c.restore();txt(c,P.q,540,510,52,'#fff',{alpha:qa,w:800,maxW:880});
  const rv=S.A(P.revealAt);const rk=clamp((t-rv)/0.3);
  P.options.forEach((o,i)=>{const st=S.A(o.at);const k=back((t-st)/0.4);if(t<st)return;const y=760+i*190;const ok=i===P.correct;
    const col=rk>0?(ok?NC.green:'rgba(148,163,184,.35)'):'rgba(255,176,32,.55)';const fill=rk>0&&ok?'rgba(34,197,94,.22)':'rgba(8,14,28,.92)';
    c.save();c.translate(540,y);c.scale(k,k);c.globalAlpha=rk>0&&!ok?1-0.5*rk:1;panelN(c,-450,-75,900,150,col,fill);
    c.fillStyle=rk>0&&ok?NC.green:NC.amber;c.beginPath();c.arc(-370,0,44,0,7);c.fill();c.restore();
    txt(c,'ABC'[i],170,y+2,48,'#0b0f1a',{scale:k});txt(c,o.text,250,y+2,50,rk>0&&!ok?'#64748b':'#fff',{align:'left',w:800,maxW:680});
    if(rk>0&&ok){txt(c,'✓',920,y+2,70,NC.green,{w:800})}S.ev(st,'tick',0.4)});
  // countdown ring before reveal
  const cd0=rv-1.5;if(t>cd0&&t<rv){const p=(t-cd0)/1.5;const n=3-Math.floor(p*3);c.strokeStyle=NC.amber;c.lineWidth=12;c.beginPath();c.arc(540,1400,70,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-p));c.stroke();txt(c,String(n),540,1404,80,'#fff');}
  if(rk>0){txt(c,P.answer,540,1330,64,NC.green,{alpha:rk,scale:back((t-rv)/0.4),stroke:8,w:800,maxW:960});S.ev(rv,'hit',0.8)}};
// EMI before/after (illustrative)
SCN.memi=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');kicker(c,lt,P.kicker,300,'amber');headline(c,lt,P.title,410,70);
  const a=clamp(lt/0.4);c.save();c.globalAlpha=a;c.fillStyle='rgba(255,176,32,.18)';rr(c,300,470,480,56,28);c.fill();c.restore();txt(c,P.tag,540,499,30,NC.amber,{alpha:a,w:800});
  const cards=[[P.before,'#94a3b8',P.beforeAt],[P.after,NC.red,P.afterAt]];
  cards.forEach(([d,col,at],i)=>{const st=S.A(at);const k=back((t-st)/0.45);if(t<st)return;const x=i?770:310,y=820;c.save();c.translate(x,y);c.scale(k,k);panelN(c,-210,-200,420,400,col,'rgba(8,14,28,.94)');c.restore();
    txt(c,d.rate,x,y-110,60,col,{scale:k,w:800});txt(c,'EMI / महीना',x,y-30,30,'#94a3b8',{scale:k,w:700});const cnt=eout((t-st)/1);txt(c,'₹'+Math.round(d.emi*cnt).toLocaleString('en-IN'),x,y+60,74,'#fff',{scale:k,stroke:6});S.ev(st,'pop',0.5)});
  if(t>S.A(P.afterAt)+0.2){const k=eout((t-S.A(P.afterAt)-0.2)/0.4);txt(c,'→',540,820,90,NC.amber,{alpha:k})}
  if(P.diff){const at=S.A(P.diff.at),b=back((t-at)/0.45);if(t>=at){c.save();c.translate(540,1150);c.scale(b,b);c.fillStyle=NC.red;rr(c,-330,-70,660,140,28);c.fill();c.restore();txt(c,P.diff.text,540,1152,64,'#fff',{scale:b,w:800});S.ev(at,'hit',0.8)}}
  if(P.foot)txt(c,P.foot,540,1300,30,'#94a3b8',{w:700,maxW:960,alpha:a})};
// two-column impact
SCN.msplit=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'green');kicker(c,lt,P.kicker,300,'green');headline(c,lt,P.title,410,74);
  P.cols.forEach((col,i)=>{const st=S.A(col.at);const k=back((t-st)/0.45);if(t<st)return;const x=i?775:305;c.save();c.translate(x,880);c.scale(k,k);panelN(c,-225,-330,450,660,C(col.col),'rgba(8,14,28,.94)');c.restore();
    txt(c,col.icon,x,640,90,'#fff',{scale:k});txt(c,col.title,x,760,50,C(col.col),{scale:k,w:800,maxW:420});
    col.lines.forEach((l,j)=>txt(c,l,x,860+j*80,38,'#fff',{alpha:clamp((t-st-0.3-j*0.2)/0.3),w:700,maxW:410}));S.ev(st,'pop',0.5)});
  if(P.foot){const at=S.A(P.foot.at),k=eout((t-at)/0.4);if(t>=at)txt(c,P.foot.text,540,1300,36,'#fde68a',{alpha:k,w:800,maxW:960})}};
// stat tiles
SCN.mtiles=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,P.accent||'green');kicker(c,lt,P.kicker,300,P.accent||'green');headline(c,lt,P.title,410,74);
  const n=P.tiles.length,h=n>2?250:300,gap=40,top=560;
  P.tiles.forEach((tl,i)=>{const st=S.A(tl.at);const k=back((t-st)/0.45);if(t<st)return;const y=top+i*(h+gap)+h/2;c.save();c.translate(540,y);c.scale(k,k);panelN(c,-430,-h/2,860,h,C(tl.col),'rgba(8,14,28,.94)');c.restore();
    txt(c,tl.label,540,y-h/2+56,34,'#94a3b8',{scale:k,w:800,maxW:800});txt(c,tl.value,540,y+20,tl.size||100,C(tl.col),{scale:k,stroke:6,maxW:800});if(tl.sub)txt(c,tl.sub,540,y+h/2-40,30,'#cbd5e1',{scale:k,w:700,maxW:800});S.ev(st,'pop',0.5)});
  if(P.src)txt(c,P.src,540,1872,24,'rgba(203,213,225,.7)',{w:600})};
// question / CTA card
SCN.mask=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'cyan');kicker(c,lt,P.kicker||'AAPKI BAARI',300,'cyan');
  P.lines.forEach((L,i)=>{const at=S.A(L.at);const k=back((t-at)/0.45);if(t<at)return;txt(c,L.text,540,L.y,L.size||90,C(L.col||'white'),{scale:k,stroke:10,shadow:20,maxW:980});S.ev(at,'pop',0.5)});
  if(P.chips){P.chips.forEach((ch,i)=>{const at=S.A(ch.at);const k=back((t-at)/0.4);if(t<at)return;const x=i?740:340;c.save();c.translate(x,1250);c.scale(k,k);panelN(c,-170,-70,340,140,C(ch.col),'rgba(8,14,28,.94)');c.restore();txt(c,ch.text,x,1252,52,C(ch.col),{scale:k,w:800})})}};

window.renderCoverMPW=(P)=>{const c=ctx;c.setTransform(1,0,0,1,0,0);newsBG(c,3,'red');glow(c,540,1000,700,'239,68,68',0.18);
  rbiBuilding(c,540,1190,0.9,1);
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(4,6,12,.2)');g.addColorStop(.75,'rgba(4,6,12,0)');g.addColorStop(1,'rgba(4,6,12,.9)');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle=NC.red;rr(c,60,300,960,80,14);c.fill();txt(c,P.kicker,540,341,40,'#fff',{w:800,maxW:920});
  (P.lines||[]).forEach(L=>txt(c,L.text,540,L.y,L.size,C(L.col||'white'),{stroke:16,shadow:30,maxW:1000}));
  if(P.sticker){c.save();c.translate(860,890);c.rotate(-0.08);c.fillStyle=NC.amber;rr(c,-170,-60,340,120,24);c.fill();c.restore();txt(c,P.sticker,860,892,72,'#111',{rot:-0.08})}
  if(P.badge){c.fillStyle='rgba(0,0,0,.65)';rr(c,120,1620,840,100,50);c.fill();txt(c,P.badge,540,1671,44,'#e2e8f0',{w:800,maxW:800})}
  window.OVERLAY&&OVERLAY(c,1);return cv.toDataURL('image/jpeg',0.93)};
