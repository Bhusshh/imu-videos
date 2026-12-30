// v5 "market terminal" style: navy grid, live-style ticker, real-photo cards, charts drawn from REAL data with source line.
const T5={bg0:'#050B16',bg1:'#0A1730',grid:'rgba(120,160,255,.07)',gold:'#F5C542',red:'#FF4D5E',green:'#22D39A',txt:'#F4F7FB',mute:'#93A3BD',card:'rgba(10,22,44,.88)'};
function tbg(c,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,T5.bg0);g.addColorStop(.5,T5.bg1);g.addColorStop(1,T5.bg0);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle=T5.grid;c.lineWidth=1;const off=(t*12)%60;for(let x=-60+off;x<W;x+=60){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=off;y<H;y+=60){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  glow(c,540,820,760,'60,110,220',0.16);ticker(c,t)}
function ticker(c,t){const L=(window.DATA&&DATA.ticker)||[];if(!L.length)return;const y=250;c.save();c.fillStyle='rgba(3,8,18,.92)';c.fillRect(0,y-30,W,60);c.fillStyle=T5.gold;c.fillRect(0,y+29,W,2);
  c.font=font(28,800);const parts=L.map(s=>'  '+s.t+'  '+s.v+'  ');const ws=L.map(s=>c.measureText(s.t).width+c.measureText((s.up?'▲ ':'▼ ')+s.v).width+110),tot=ws.reduce((a,b)=>a+b,0);let x=-((t*90)%tot);
  for(let r=0;r<3;r++)L.forEach((s,i)=>{c.fillStyle=T5.mute;c.textAlign='left';c.textBaseline='middle';c.fillText(s.t,x+20,y);const w1=c.measureText(s.t).width;c.fillStyle=s.up?T5.green:T5.red;c.fillText((s.up?'▲ ':'▼ ')+s.v,x+34+w1,y);x+=ws[i]});c.restore()}
function hl(c,s,x,y,sz,{col=T5.txt,hi=T5.gold,a=1,align='center',maxW=960}={}){if(a<=0.01)return;const parts=String(s).split('*');c.save();c.globalAlpha*=a;c.font=font(sz,900);c.textBaseline='middle';
  let tw=parts.reduce((w,p)=>w+c.measureText(p).width,0);const sc=tw>maxW?maxW/tw:1;c.translate(x,y);c.scale(sc,sc);let cx=align==='center'?-tw/2:0;
  parts.forEach((p,i)=>{c.fillStyle=i%2?hi:col;c.lineWidth=8;c.strokeStyle='rgba(0,0,0,.55)';c.textAlign='left';c.strokeText(p,cx,0);c.fillText(p,cx,0);cx+=c.measureText(p).width});c.restore()}
function photo(c,name,cx,cy,w,h,lt,dur,{a=1,zoom=0.09,r=26,border=T5.gold,pan=0,fy=0.5,grad=true}={}){const im=IMG[name];if(!im||!im.naturalWidth||a<=0.01)return;c.save();c.globalAlpha*=a;
  c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=50;c.shadowOffsetY=20;c.fillStyle='#000';rr(c,cx-w/2,cy-h/2,w,h,r);c.fill();c.shadowColor='transparent';
  c.save();rr(c,cx-w/2,cy-h/2,w,h,r);c.clip();const k=1+zoom*eio(clamp(lt/dur)),sc=Math.max(w/im.naturalWidth,h/im.naturalHeight)*k,dw=im.naturalWidth*sc,dh=im.naturalHeight*sc;
  c.drawImage(im,cx-dw/2+pan*30*eio(clamp(lt/dur)),cy-dh/2+(dh-h)*(0.5-fy),dw,dh);if(grad){const g=c.createLinearGradient(0,cy,0,cy+h/2);g.addColorStop(0,'rgba(5,11,22,0)');g.addColorStop(1,'rgba(5,11,22,.75)');c.fillStyle=g;c.fillRect(cx-w/2,cy-h/2,w,h);}c.restore();
  c.strokeStyle=border;c.globalAlpha*=0.8;c.lineWidth=3;rr(c,cx-w/2,cy-h/2,w,h,r);c.stroke();c.restore()}
function statCard(c,x,y,w,label,value,col,s,{a=1,sub=''}={}){if(s<=0.01)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(s,s);const h=sub?190:160;
  c.fillStyle=T5.card;rr(c,-w/2,-h/2,w,h,22);c.fill();c.strokeStyle=col;c.lineWidth=4;rr(c,-w/2,-h/2,w,h,22);c.stroke();c.fillStyle=col;c.fillRect(-w/2+22,-h/2,w-44,6);
  txt(c,label,0,-h/2+42,30,T5.mute,{w:800});hl(c,value,0,sub?6:18,66,{col,hi:col,maxW:w-40});if(sub)txt(c,sub,0,h/2-34,26,T5.mute,{w:700});c.restore()}
function srcLine(c,S,text){if(!text)return;const a=clamp((S.lt-0.4)/0.4);c.save();c.globalAlpha=a*0.9;c.font=font(26,700);const w=c.measureText(text).width+56;c.fillStyle='rgba(3,8,18,.85)';rr(c,540-w/2,1452,w,48,24);c.fill();
  c.strokeStyle='rgba(245,197,66,.45)';c.lineWidth=2;rr(c,540-w/2,1452,w,48,24);c.stroke();c.restore();txt(c,text,540,1477,26,T5.gold,{w:700,alpha:a})}
const cnt=(v,dec=0)=>v.toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec});

// PHOTO + headline + up to 2 stat cards
SCN.tphoto=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.025);
  const ka=eout(lt/0.35);hl(c,P.title,540,(P.step?400:370)-(1-ka)*30,P.tsize||74,{a:ka});if(P.sub)txt(c,P.sub,540,450,34,T5.mute,{w:700,alpha:ka});
  const pk=eout((lt-0.1)/0.5);photo(c,P.img,540,P.cy||800,P.w||960,P.h||560,lt,Math.max(3,S.dur),{a:pk,pan:P.pan||0,fy:P.fy===undefined?0.5:P.fy,zoom:P.zoom===undefined?0.09:P.zoom,grad:!P.nograd});
  (P.stats||[]).forEach((st,i)=>{const at=S.A(st.at);if(t<at)return;const q=eout((t-at)/0.9),n=st.num*q;
    statCard(c,st.x||(P.stats.length>1?(i?795:285):540),st.y||1235,st.w||(P.stats.length>1?470:760),st.label,(st.text!==undefined?st.text:(st.pre||'')+cnt(n,st.dec)+(st.unit||'')),st.col==='red'?T5.red:st.col==='green'?T5.green:T5.gold,back((t-at)/0.45),{sub:st.sub});S.ev(at,'pop',0.8)});
  if(P.stamp){const at=S.A(P.stamp.at);if(t>=at){const sb=1+1.4*(1-eout((t-at)/0.22));c.save();c.translate(540,P.stamp.y||800);c.rotate(-0.12);c.scale(sb,sb);c.globalAlpha=clamp((t-at)/0.1);
    const col=P.stamp.col==='green'?T5.green:T5.red;c.fillStyle='rgba(3,8,18,.75)';rr(c,-330,-68,660,136,16);c.fill();c.strokeStyle=col;c.lineWidth=9;rr(c,-330,-68,660,136,16);c.stroke();c.restore();
    hl(c,P.stamp.text,540,(P.stamp.y||800),62,{col:P.stamp.col==='green'?T5.green:T5.red,hi:T5.gold});shake(c,t,at,9);S.ev(at,'stamp',1)}}
  c.restore();srcLine(c,S,P.src)};

// DIVERGING MONTHLY BARS from real data: neg (red, down) vs pos (green, up)
SCN.tbars=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.02);const ka=eout(lt/0.35);hl(c,P.title,540,370,P.tsize||66,{a:ka});
  const D=P.data,n=D.length,x0=110,x1=990,mid=P.mid||860,sc=(P.scale||0.0018),bw=(x1-x0)/n;const st=S.A(P.at),per=P.per||0.28;
  c.fillStyle=T5.card;rr(c,60,470,960,800,26);c.fill();c.strokeStyle='rgba(120,160,255,.18)';c.lineWidth=2;rr(c,60,470,960,800,26);c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(x0-10,mid);c.lineTo(x1+10,mid);c.stroke();
  // legend
  const lg=(x,col,s)=>{c.fillStyle=col;rr(c,x,500,26,26,6);c.fill();txt(c,s,x+40,514,28,T5.txt,{align:'left',w:800})};lg(110,T5.green,P.posLabel||'DII (Indian funds) ne khareeda')
  if(P.negLabel!=='none')lg(600,T5.red,P.negLabel||'FII ne becha');
  D.forEach((d,i)=>{const p=eout((t-st-i*per)/0.5);if(p<=0)return;const cx=x0+bw*(i+0.5),w=bw*0.36;
    const hp=d.pos*sc*p,hn=d.neg*sc*p;c.fillStyle=T5.green;rr(c,cx-w-2,mid-hp,w,hp,6);c.fill();c.fillStyle=T5.red;rr(c,cx+2,mid,w,hn,6);c.fill();
    txt(c,d.m,cx,P.monthY||1235,24,T5.mute,{w:800,alpha:p});if(d.m2)txt(c,d.m2,cx,(P.monthY||1235)+34,26,d.neg>0?T5.red:T5.green,{w:800,alpha:p});if(p>0.9&&p<1)S.ev(st+i*per,'tick',0.35)});
  if(P.totals){const at=S.A(P.totals.at);if(t>=at){const q=eout((t-at)/1.0);
    statCard(c,285,1385,470,P.totals.negLabel,'-₹'+cnt(P.totals.neg*q,2)+' L Cr',T5.red,back((t-at)/0.45));
    statCard(c,795,1385,470,P.totals.posLabel,'+₹'+cnt(P.totals.pos*q,2)+' L Cr',T5.green,back((t-at-0.15)/0.45));S.ev(at,'riser',0.5)}}
  c.restore();if(!P.totals||t<S.A(P.totals.at))srcLine(c,S,P.src);else{txt(c,P.src,540,1505,24,T5.gold,{w:700,alpha:0.9})}};

// progress pill "3/8 · STOCK MARKET" (Sunday weekly format) — set P.step="3/8", P.section="STOCK MARKET"
function stepPill(c,S){const P=S.P;if(!P.step)return;const a=eout(S.lt/0.3);c.save();c.globalAlpha=a;c.font=font(28,900);const t1=P.step,t2=P.section||'';
  const w1=c.measureText(t1).width+36,w2=t2?c.measureText(t2).width+40:0,x=540-(w1+w2+10)/2,y=318;
  c.fillStyle=T5.gold;rr(c,x,y-24,w1,48,24);c.fill();c.fillStyle='#071225';c.textAlign='center';c.textBaseline='middle';c.fillText(t1,x+w1/2,y+1);
  if(t2){c.fillStyle='rgba(10,22,44,.95)';rr(c,x+w1+10,y-24,w2,48,24);c.fill();c.strokeStyle='rgba(245,197,66,.6)';c.lineWidth=2;rr(c,x+w1+10,y-24,w2,48,24);c.stroke();c.fillStyle=T5.gold;c.fillText(t2,x+w1+10+w2/2,y+1)}c.restore()}
// LINE CHART from real closes: P.points=[{l:'Mon',v:25800},...], P.label, P.unit, P.dec, P.at
SCN.tline=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.02);hl(c,P.title,540,400,P.tsize||64,{a:eout(lt/0.35)});
  const X0=130,X1=950,Y0=560,Y1=1060,pts=P.points,n=pts.length,vs=pts.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),pad=(mx-mn)*0.25||1;
  const px=i=>X0+(X1-X0)*i/(n-1),py=v=>Y1-(Y1-Y0)*(v-(mn-pad))/((mx+pad)-(mn-pad));const up=vs[n-1]>=vs[0],col=up?T5.green:T5.red;
  c.fillStyle=T5.card;rr(c,70,480,940,700,26);c.fill();c.strokeStyle='rgba(120,160,255,.18)';c.lineWidth=2;rr(c,70,480,940,700,26);c.stroke();
  if(P.logo&&IMG[P.logo]&&IMG[P.logo].naturalWidth){const im=IMG[P.logo],s=Math.min(150/im.naturalWidth,70/im.naturalHeight);c.fillStyle='#fff';rr(c,100,500,180,90,14);c.fill();c.drawImage(im,190-im.naturalWidth*s/2,545-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s)}
  const st=S.A(P.at),p=eio(clamp((t-st)/1.6)),seg=p*(n-1);c.save();c.beginPath();for(let i=0;i<=Math.floor(seg);i++){i?c.lineTo(px(i),py(vs[i])):c.moveTo(px(i),py(vs[i]))}
  const fi=Math.floor(seg),fr=seg-fi;let ex=px(fi),ey=py(vs[fi]);if(fi<n-1){ex=lerp(px(fi),px(fi+1),fr);ey=lerp(py(vs[fi]),py(vs[fi+1]),fr);c.lineTo(ex,ey)}
  c.strokeStyle=col;c.lineWidth=8;c.lineJoin='round';c.shadowColor=col;c.shadowBlur=18;c.stroke();c.shadowBlur=0;c.lineTo(ex,Y1+40);c.lineTo(px(0),Y1+40);c.closePath();
  const g=c.createLinearGradient(0,Y0,0,Y1+40);g.addColorStop(0,up?'rgba(34,211,154,.28)':'rgba(255,77,94,.28)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fill();c.restore();
  if(t>=st){c.fillStyle='#fff';c.beginPath();c.arc(ex,ey,12,0,7);c.fill();c.strokeStyle=col;c.lineWidth=5;c.stroke()}
  pts.forEach((q,i)=>txt(c,q.l,px(i),1120,26,T5.mute,{w:800}));
  if(t>=st){const cur=lerp(vs[0],vs[n-1],p);statCard(c,540,1320,760,P.label||'',(P.pre||'')+cnt(cur,P.dec||0)+(P.unit||''),col,back((t-st)/0.45),{sub:P.change||''})}
  c.restore();srcLine(c,S,P.src)};
// LOGO NEWS CARD: P.logo (image name), P.img optional real photo, P.title, P.stats like tphoto
SCN.tlogo=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.02);hl(c,P.title,540,400,P.tsize||64,{a:eout(lt/0.35)});
  if(P.img)photo(c,P.img,540,780,960,520,lt,Math.max(3,S.dur),{a:eout((lt-0.1)/0.5),fy:P.fy===undefined?0.5:P.fy});
  if(P.logo&&IMG[P.logo]&&IMG[P.logo].naturalWidth){const im=IMG[P.logo],k=back((lt-0.25)/0.5),bw=300,bh=170,s=Math.min((bw-40)/im.naturalWidth,(bh-40)/im.naturalHeight);
    c.save();c.translate(540,P.img?560:760);c.scale(k,k);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;c.fillStyle='#fff';rr(c,-bw/2,-bh/2,bw,bh,24);c.fill();c.shadowBlur=0;
    c.drawImage(im,-im.naturalWidth*s/2,-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s);c.restore()}
  (P.stats||[]).forEach((st,i)=>{const at=S.A(st.at);if(t<at)return;const q=eout((t-at)/0.9),n=st.num*q;
    statCard(c,st.x||(P.stats.length>1?(i?795:285):540),st.y||1235,st.w||(P.stats.length>1?470:760),st.label,(st.text!==undefined?st.text:(st.pre||'')+cnt(n,st.dec)+(st.unit||'')),st.col==='red'?T5.red:st.col==='green'?T5.green:T5.gold,back((t-at)/0.45),{sub:st.sub});S.ev(at,'pop',0.8)});
  c.restore();srcLine(c,S,P.src)};

// SECTION card in terminal style: P.n, P.title, P.sub
SCN.tsect=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.06);const k=back(lt/0.45);
  c.save();c.translate(540,760);c.scale(k,k);c.fillStyle=T5.card;rr(c,-200,-200,400,400,48);c.fill();c.strokeStyle=T5.gold;c.lineWidth=6;rr(c,-200,-200,400,400,48);c.stroke();
  c.restore();hl(c,'#'+P.n,540,760,230,{col:T5.gold,hi:T5.gold,a:clamp(lt/0.2)});hl(c,P.title,540,1080,P.tsize||76,{a:eout((lt-0.15)/0.4)});
  if(P.sub)txt(c,P.sub,540,1170,36,T5.mute,{w:700,alpha:eout((lt-0.3)/0.4)});S.ev(S.start+0.05,'whoosh',0.6);c.restore()};

// CANDLESTICK CHART from REAL OHLC data (trading-terminal look): P.candles=[{l:'Mon',o:..,h:..,l2:..,c:..}], P.label, P.dec, P.at, P.change
SCN.tcandle=(c,t,S)=>{const P=S.P,lt=S.lt;tbg(c,t);stepPill(c,S);c.save();push(c,S,0.02);hl(c,P.title,540,400,P.tsize||64,{a:eout(lt/0.35)});
  const C=P.candles,n=C.length,X0=150,X1=940,Y0=560,Y1=1060,lo=Math.min(...C.map(k=>k.l2)),hi=Math.max(...C.map(k=>k.h)),pad=(hi-lo)*0.12||1;
  const py=v=>Y1-(Y1-Y0)*(v-(lo-pad))/((hi+pad)-(lo-pad)),bw=(X1-X0)/n,st=S.A(P.at);
  c.fillStyle=T5.card;rr(c,70,480,940,700,26);c.fill();c.strokeStyle='rgba(120,160,255,.18)';c.lineWidth=2;rr(c,70,480,940,700,26);c.stroke();
  // price grid + right-axis labels
  c.font=font(22,700);for(let g=0;g<=4;g++){const v=(lo-pad)+((hi+pad)-(lo-pad))*g/4,y=py(v);c.strokeStyle='rgba(255,255,255,.07)';c.beginPath();c.moveTo(X0-40,y);c.lineTo(X1+10,y);c.stroke();
    c.fillStyle=T5.mute;c.textAlign='right';c.textBaseline='middle';c.fillText((P.axisDec?v.toFixed(P.axisDec):Math.round(v).toLocaleString('en-IN'))+(P.axisUnit||''),X1+75,y)}
  if(P.ref){const y=py(P.ref.v),ra=clamp((lt-0.3)/0.4);c.save();c.globalAlpha=ra;c.setLineDash([14,10]);c.strokeStyle='#8FB4FF';c.lineWidth=3;c.beginPath();c.moveTo(X0-40,y);c.lineTo(X1-20,y);c.stroke();c.restore();txt(c,P.ref.text,X0-36,y+24,24,'#8FB4FF',{align:'left',w:800,alpha:ra})}
  C.forEach((k,i)=>{const p=eout((t-st-i*0.28)/0.45);if(p<=0)return;const cx=X0+bw*(i+0.5),up=k.c>=k.o,col=up?T5.green:T5.red,w=Math.min(bw*0.5,P.wmax||1e9);
    const mid=py((k.o+k.c)/2);c.save();c.globalAlpha=p;c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(cx,lerp(mid,py(k.h),p));c.lineTo(cx,lerp(mid,py(k.l2),p));c.stroke();
    const yt=lerp(mid,py(Math.max(k.o,k.c)),p),yb=lerp(mid,py(Math.min(k.o,k.c)),p);c.fillStyle=col;c.fillRect(cx-w/2,yt,w,Math.max(3,yb-yt));c.restore();
    txt(c,k.l,cx,1120,24,T5.mute,{w:800,alpha:p});if(p>0.05&&p<0.2)S.ev(st+i*0.28,'tick',0.3)});
  const last=C[n-1];if(!P.stats&&t>=st+n*0.28){const y=py(last.c);c.setLineDash([10,8]);c.strokeStyle=T5.gold;c.lineWidth=2;c.beginPath();c.moveTo(X0-40,y);c.lineTo(X1+10,y);c.stroke();c.setLineDash([])}
  (P.stats||[]).forEach((q,i)=>{const at=S.A(q.at);if(t<at)return;statCard(c,q.x||(i?795:285),q.y||1320,q.w||470,q.label,q.text,q.col==='red'?T5.red:q.col==='green'?T5.green:T5.gold,back((t-at)/0.45),{sub:q.sub});S.ev(at,'pop',0.8)});
  if(!P.stats&&t>=st){const q=eout((t-st)/1.2);statCard(c,540,1320,760,P.label||'',(P.pre||'')+cnt(lerp(C[0].o,last.c,q),P.dec||0)+(P.unit||''),last.c>=C[0].o?T5.green:T5.red,back((t-st)/0.45),{sub:P.change||''})}
  c.restore();srcLine(c,S,P.src)};
