// v6 "NEWS COLLAGE" style (user, 30 Dec 2026): read-hook first, layered real photos as tilted cut-outs, headline strips,
// marker highlights, stickers, stamps, arrows, count-up numbers, logo cards. Something moves every 1-2 s.
const T6={ink:'#0B0F1A',paper:'#F3EEE3',yel:'#FFD400',red:'#FF3B3B',green:'#18C27A',blue:'#2F6BFF',white:'#FFFFFF',mute:'#C9CFDA'};
// halftone dot pattern (once)
const HT=(()=>{const n=document.createElement('canvas');n.width=36;n.height=36;const x=n.getContext('2d');x.fillStyle='rgba(255,255,255,.09)';x.beginPath();x.arc(9,9,3.2,0,7);x.arc(27,27,3.2,0,7);x.fill();return n})();
function cbg(c,t,P,S){// blurred dark photo + colour wash + halftone + moving light streak
  c.fillStyle=T6.ink;c.fillRect(0,0,W,H);const im=IMG[P.bg||(P.photos&&P.photos[0]&&P.photos[0].img)];
  if(im&&im.naturalWidth){c.save();c.filter='blur(22px) brightness(0.38) saturate(1.3)';const k=1.15+0.05*Math.sin(t*0.3),sc=Math.max(W/im.naturalWidth,H/im.naturalHeight)*k;
    c.drawImage(im,W/2-im.naturalWidth*sc/2,H/2-im.naturalHeight*sc/2,im.naturalWidth*sc,im.naturalHeight*sc);c.restore()}
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,P.wash||'rgba(47,107,255,.28)');g.addColorStop(1,'rgba(255,59,59,.18)');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.fillStyle=c.createPattern(HT,'repeat');c.translate((t*8)%36,0);c.fillRect(-36,0,W+72,H);c.restore();
  // diagonal light streak
  const sx=((t*260)%(W+1400))-700;c.save();c.globalAlpha=0.07;c.fillStyle='#fff';c.beginPath();c.moveTo(sx,0);c.lineTo(sx+160,0);c.lineTo(sx-440,H);c.lineTo(sx-600,H);c.fill();c.restore()}
function polaroid(c,name,x,y,w,h,rot,p,lt,{fy=0.5,from=1,label=''}={}){const im=IMG[name];if(!im||!im.naturalWidth||p<=0.001)return;
  const q=back(p),ox=(1-eout(p))*from*900;c.save();c.translate(x+ox,y);c.rotate(rot*Math.PI/180+(1-q)*0.25*from);const s=0.6+0.4*q;c.scale(s,s);
  c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;c.shadowOffsetY=18;c.fillStyle='#fff';c.fillRect(-w/2-14,-h/2-14,w+28,h+28+(label?56:0));c.shadowColor='transparent';
  c.save();c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();const z=1.06+0.06*clamp(lt/6),sc=Math.max(w/im.naturalWidth,h/im.naturalHeight)*z,dw=im.naturalWidth*sc,dh=im.naturalHeight*sc;
  c.drawImage(im,-dw/2,-dh/2+(dh-h)*(0.5-fy),dw,dh);c.restore();
  if(label){c.fillStyle=T6.ink;c.font=font(34,800);c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,h/2+28)}
  // tape
  c.fillStyle='rgba(255,212,0,.78)';c.save();c.translate(0,-h/2-12);c.rotate(-0.06);c.fillRect(-70,-20,140,40);c.restore();c.restore()}
function strip(c,s,x,y,sz,p,{bg=T6.white,col=T6.ink,hi=T6.yel,align='left',maxW=980,rot=-1.5}={}){if(p<=0.001)return;const parts=String(s).split('*');c.save();c.font=font(sz,900);
  const tw=parts.reduce((a,q)=>a+c.measureText(q).width,0),sc=tw>maxW-40?(maxW-40)/tw:1,bw=tw*sc+40,bh=sz*1.25;const e=eout(p);
  c.translate(align==='left'?x:x-bw/2,y);c.rotate(rot*Math.PI/180);c.translate((1-e)*-600,0);c.fillStyle=bg;c.fillRect(0,-bh/2,bw*Math.min(1,e*1.4),bh);
  c.save();c.beginPath();c.rect(0,-bh/2,bw*Math.min(1,e*1.4),bh);c.clip();c.translate(20,0);c.scale(sc,sc);let cx=0;c.textBaseline='middle';c.textAlign='left';
  parts.forEach((q,i)=>{const w=c.measureText(q).width;if(i%2){c.fillStyle=hi;c.fillRect(cx-6,-sz*0.52,(w+12)*clamp((p-0.35)/0.4),sz*1.04)}c.fillStyle=col;c.fillText(q,cx,sz*0.04);cx+=w});
  c.restore();c.restore()}
function sticker(c,s,x,y,p,{col=T6.red,txtc='#fff',size=54,rot=-8,shape='pill',sub=''}={}){if(p<=0.001)return;const k=back(p);c.save();c.translate(x,y);c.rotate(rot*Math.PI/180);c.scale(k,k);
  c.font=font(size,900);const w=c.measureText(s).width+size*1.1,h=size*(sub?2.2:1.6);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=24;c.shadowOffsetY=10;c.fillStyle=col;
  if(shape==='circle'){c.beginPath();c.arc(0,0,Math.max(w,h)/2,0,7);c.fill()}else{rr(c,-w/2,-h/2,w,h,shape==='box'?14:h/2);c.fill()}c.shadowColor='transparent';
  c.strokeStyle='#fff';c.lineWidth=5;if(shape==='circle'){c.beginPath();c.arc(0,0,Math.max(w,h)/2-8,0,7);c.stroke()}else{rr(c,-w/2+7,-h/2+7,w-14,h-14,shape==='box'?10:h/2-7);c.stroke()}
  c.fillStyle=txtc;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,sub?-size*0.32:size*0.04);if(sub){c.font=font(size*0.48,800);c.fillText(sub,0,size*0.58)}c.restore()}
function stamp(c,s,x,y,p,{col=T6.red,rot=-12,size=86}={}){if(p<=0.001)return;const k=p<1?1+1.6*(1-eout(p)):1;c.save();c.globalAlpha*=clamp(p*2);c.translate(x,y);c.rotate(rot*Math.PI/180);c.scale(k,k);
  c.font=font(size,900);const w=c.measureText(s).width+60,h=size*1.4;c.strokeStyle=col;c.lineWidth=10;rr(c,-w/2,-h/2,w,h,16);c.stroke();c.lineWidth=4;rr(c,-w/2+14,-h/2+14,w-28,h-28,10);c.stroke();
  c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,4);c.restore()}
function arrow(c,x1,y1,x2,y2,p,col=T6.yel){if(p<=0.001)return;const e=eout(p),mx=(x1+x2)/2+(y2-y1)*0.25,my=(y1+y2)/2-(x2-x1)*0.25;c.save();c.strokeStyle=col;c.lineWidth=14;c.lineCap='round';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=12;
  c.beginPath();const N=30;let px=x1,py=y1;c.moveTo(x1,y1);for(let i=1;i<=N*e;i++){const u=i/N;px=(1-u)*(1-u)*x1+2*(1-u)*u*mx+u*u*x2;py=(1-u)*(1-u)*y1+2*(1-u)*u*my+u*u*y2;c.lineTo(px,py)}c.stroke();
  if(e>0.95){const u=0.95,qx=(1-u)*(1-u)*x1+2*(1-u)*u*mx+u*u*x2,qy=(1-u)*(1-u)*y1+2*(1-u)*u*my+u*u*y2,a=Math.atan2(y2-qy,x2-qx);c.translate(x2,y2);c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(-44,-26);c.moveTo(0,0);c.lineTo(-44,26);c.stroke()}c.restore()}
function bigNum(c,B,t,S){const at=S.A(B.at);if(t<at)return;const p=clamp((t-at)/(B.dur||1.1)),e=eout(p);let s=B.text;
  if(B.num!==undefined){const v=B.num*e;s=(B.pre||'')+v.toLocaleString('en-IN',{minimumFractionDigits:B.dec||0,maximumFractionDigits:B.dec||0})+(B.unit||'')}
  const k=back(clamp((t-at)/0.35));c.save();c.translate(B.x||540,B.y||900);c.rotate((B.rot||0)*Math.PI/180);c.scale(k,k);c.font=font(B.size||170,900);const w=c.measureText(s).width;
  const sc=w>(B.maxW||980)?(B.maxW||980)/w:1;c.scale(sc,sc);c.textAlign='center';c.textBaseline='middle';c.lineWidth=18;c.strokeStyle=T6.ink;c.strokeText(s,0,0);c.fillStyle=B.col||T6.yel;c.fillText(s,0,0);c.restore();
  if(B.label)strip(c,B.label,B.x||540,(B.y||900)+(B.size||170)*0.72,40,clamp((t-at-0.3)/0.4),{align:'center',bg:T6.ink,col:'#fff',rot:0});if(p<0.05)S.ev(at,'pop',0.9)}
function logoCard(c,name,x,y,p,{w=280,h=150}={}){const im=IMG[name];if(!im||!im.naturalWidth||p<=0.001)return;const k=back(p);c.save();c.translate(x,y);c.rotate(4*Math.PI/180);c.scale(k,k);
  c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=30;c.fillStyle='#fff';rr(c,-w/2,-h/2,w,h,22);c.fill();c.shadowColor='transparent';const s=Math.min((w-40)/im.naturalWidth,(h-36)/im.naturalHeight);
  c.drawImage(im,-im.naturalWidth*s/2,-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s);c.restore()}
// main collage scene. P: photos[{img,x,y,w,h,rot,at,fy,from,label}], tag, lines[{text,at,y,size,bg,col,align,x}], big{...}, stickers[{text,at,x,y,col,rot,size,shape,sub}],
// stamps[{text,at,x,y,col,rot}], arrows[{x1,y1,x2,y2,at}], logos[{img,at,x,y}], src, shake(at list)
SCN.ccollage=(c,t,S)=>{const P=S.P,lt=S.lt;cbg(c,t,P,S);c.save();
  // camera: slow push + small shake after hits
  let sh=0;(P.hits||[]).forEach(h=>{const at=S.A(h),d=t-at;if(d>0&&d<0.25)sh=Math.max(sh,(1-d/0.25)*14)});
  const z=1+0.035*clamp(lt/Math.max(3,S.dur));c.translate(540,960);c.scale(z,z);c.translate(-540+Math.sin(t*90)*sh,-960+Math.cos(t*77)*sh);
  (P.photos||[]).forEach(ph=>{const at=S.A(ph.at);polaroid(c,ph.img,ph.x,ph.y,ph.w||560,ph.h||420,ph.rot||0,clamp((t-at)/0.55),t-at,{fy:ph.fy,from:ph.from===undefined?1:ph.from,label:ph.label});if(t>=at&&t-at<0.05)S.ev(at,'whoosh',0.6)});
  (P.logos||[]).forEach(L=>{const at=S.A(L.at);logoCard(c,L.img,L.x,L.y,clamp((t-at)/0.45),{w:L.w,h:L.h})});
  if(P.tag){const p=clamp(lt/0.35);sticker(c,P.tag,P.tagX||250,P.tagY||330,p,{col:P.tagCol||T6.red,size:44,rot:-4,shape:'box'});const bl=(Math.floor(t*2.5)%2)?1:0.35;c.save();c.globalAlpha=bl;c.fillStyle=T6.red;c.beginPath();c.arc((P.tagX||250)-120,(P.tagY||330),0,0,7);c.restore()}
  (P.lines||[]).forEach(L=>{const at=S.A(L.at);strip(c,L.text,L.x||70,L.y,L.size||74,clamp((t-at)/0.45),{bg:L.bg||T6.white,col:L.col||T6.ink,hi:L.hi||T6.yel,align:L.align||'left',rot:L.rot===undefined?-1.5:L.rot})});
  (P.arrows||[]).forEach(A=>{const at=S.A(A.at);arrow(c,A.x1,A.y1,A.x2,A.y2,clamp((t-at)/0.45),A.col)});
  if(P.big)bigNum(c,P.big,t,S);(P.bigs||[]).forEach(B=>bigNum(c,B,t,S));
  (P.stickers||[]).forEach(s=>{const at=S.A(s.at);sticker(c,s.text,s.x,s.y,clamp((t-at)/0.35),{col:s.col||T6.red,rot:s.rot===undefined?-8:s.rot,size:s.size||54,shape:s.shape||'pill',sub:s.sub||'',txtc:s.txtc||'#fff'});if(t>=at&&t-at<0.05)S.ev(at,'pop',0.7)});
  (P.stamps||[]).forEach(s=>{const at=S.A(s.at);stamp(c,s.text,s.x||540,s.y||1000,clamp((t-at)/0.3),{col:s.col||T6.red,rot:s.rot===undefined?-12:s.rot,size:s.size||86});if(t>=at&&t-at<0.05)S.ev(at,'boom',0.6)});
  c.restore();if(P.src){const a=clamp((lt-0.5)/0.4);c.save();c.globalAlpha=a*0.92;c.font=font(25,700);const w=c.measureText(P.src).width+48;c.fillStyle='rgba(0,0,0,.7)';rr(c,540-w/2,1456,w,44,10);c.fill();c.restore();txt(c,P.src,540,1478,25,'#fff',{w:700,alpha:a})}};
// HOOK: lines slam in one by one (big, readable before the voice gets there), photo collage behind, flashing BREAKING bar
SCN.chook=(c,t,S)=>{const P=S.P,lt=S.lt;cbg(c,t,P,S);c.save();let sh=0;(P.lines||[]).forEach((L,i)=>{const at=L.t!==undefined?S.start+L.t:S.A(L.at),d=t-at;if(d>0&&d<0.22)sh=Math.max(sh,(1-d/0.22)*18)});
  c.translate(Math.sin(t*90)*sh,Math.cos(t*70)*sh);
  (P.photos||[]).forEach(ph=>{const at=ph.t!==undefined?S.start+ph.t:S.A(ph.at);polaroid(c,ph.img,ph.x,ph.y,ph.w||520,ph.h||380,ph.rot||0,clamp((t-at)/0.5),t-at,{fy:ph.fy,from:ph.from===undefined?1:ph.from,label:ph.label})});
  // breaking bar
  const bp=eout(clamp(lt/0.3));c.save();c.fillStyle=T6.red;c.fillRect(0,300,W*bp,92);c.fillStyle='#fff';c.font=font(50,900);c.textBaseline='middle';c.textAlign='left';
  const msg=P.bar||'BREAKING · STOCK MARKET';const mw=c.measureText(msg).width+80;let x=W-((t*220)%mw)-mw;c.save();c.beginPath();c.rect(0,300,W*bp,92);c.clip();for(;x<W;x+=mw)c.fillText(msg,x,348);c.restore();c.restore();
  (P.lines||[]).forEach((L,i)=>{const at=L.t!==undefined?S.start+L.t:S.A(L.at);if(t<at)return;const p=clamp((t-at)/0.28),k=1+0.9*(1-eout(p));c.save();c.translate(540,L.y);c.rotate((L.rot||0)*Math.PI/180);c.scale(k,k);c.globalAlpha=clamp(p*3);
    const parts=String(L.text).split('*');c.font=font(L.size||118,900);const tw=parts.reduce((a,q)=>a+c.measureText(q).width,0),sc=tw>960?960/tw:1;c.scale(sc,sc);
    if(L.box){c.fillStyle=L.box;rr(c,-tw/2-30,-(L.size||118)*0.62,tw+60,(L.size||118)*1.24,16);c.fill()}let cx=-tw/2;c.textBaseline='middle';c.textAlign='left';
    parts.forEach((q,j)=>{c.lineWidth=16;c.strokeStyle=T6.ink;if(!L.box)c.strokeText(q,cx,4);c.fillStyle=j%2?(L.hi||T6.yel):(L.col||'#fff');c.fillText(q,cx,4);cx+=c.measureText(q).width});c.restore();if(p<0.05)S.ev(at,'boom',0.7)});
  (P.stickers||[]).forEach(s=>{const at=s.t!==undefined?S.start+s.t:S.A(s.at);sticker(c,s.text,s.x,s.y,clamp((t-at)/0.35),{col:s.col||T6.red,rot:s.rot===undefined?-8:s.rot,size:s.size||54,shape:s.shape||'pill',sub:s.sub||''})});
  c.restore()};
// END: follow card, collage style
SCN.cend=(c,t,S)=>{const P=S.P,lt=S.lt;cbg(c,t,P,S);const k=back(clamp(lt/0.45));c.save();c.translate(540,760);c.scale(k,k);c.rotate(-0.05);c.fillStyle=T6.red;rr(c,-130,-130,260,260,60);c.fill();
  c.strokeStyle='#fff';c.lineWidth=8;rr(c,-116,-116,232,232,50);c.stroke();txt(c,'IMU',0,8,104,'#fff',{w:800});c.restore();
  strip(c,'Indian Market *Uncovered*',540,980,72,clamp((lt-0.25)/0.4),{align:'center',rot:-2});
  strip(c,P.tagline||'Market news · *60 second mein*',540,1100,46,clamp((lt-0.45)/0.4),{align:'center',bg:T6.ink,col:'#fff',rot:1});
  sticker(c,'+ FOLLOW',380,1260,clamp((lt-0.7)/0.35)*(1+0.04*Math.sin(t*8)),{col:T6.blue,size:56,rot:-6});sticker(c,'SAVE',730,1260,clamp((lt-0.85)/0.35),{col:T6.yel,txtc:T6.ink,size:56,rot:6});S.ev(S.start+0.1,'boom',0.6)};
// LINE CHART on a paper card, revealing real daily closes up to P.upto with event pins.
// P.series [[isoDate, close]...], P.from/P.upto iso dates, P.drawAt anchor, P.pins [{d,label,col,at,dy}], P.title, P.lines/stickers/stamps/bigs like ccollage, P.src
SCN.cline=(c,t,S)=>{const P=S.P,lt=S.lt;cbg(c,t,P,S);c.save();const z=1+0.03*clamp(lt/Math.max(3,S.dur));c.translate(540,960);c.scale(z,z);c.translate(-540,-960);
  const D=P.series,n=D.length,X0=110,X1=980,Y0=P.cardY||470,Y1=(P.cardY||470)+(P.cardH||700);const ce=back(clamp(lt/0.45));
  c.save();c.translate(540,(Y0+Y1)/2);c.rotate(-0.012);c.scale(ce,ce);c.translate(-540,-(Y0+Y1)/2);c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=40;c.fillStyle=T6.paper;rr(c,60,Y0-90,960,Y1-Y0+170,18);c.fill();c.shadowColor='transparent';
  if(P.title){c.fillStyle=T6.ink;c.font=font(46,900);c.textAlign='left';c.textBaseline='middle';const parts=P.title.split('*');let cx=90;parts.forEach((q,i)=>{const w=c.measureText(q).width;if(i%2){c.fillStyle=T6.yel;c.fillRect(cx-4,Y0-82,w+8,52)}c.fillStyle=T6.ink;c.fillText(q,cx,Y0-55);cx+=w})}
  const vals=D.map(d=>d[1]),lo=(P.min||Math.min(...vals))*0.985,hi=(P.max||Math.max(...vals))*1.012,xi=i=>X0+(X1-X0)*i/(n-1),yv=v=>Y1-(Y1-Y0)*(v-lo)/(hi-lo);
  c.strokeStyle='rgba(11,15,26,.12)';c.lineWidth=2;for(let k=0;k<=4;k++){const v=lo+(hi-lo)*k/4,y=yv(v);c.beginPath();c.moveTo(X0,y);c.lineTo(X1,y);c.stroke();c.fillStyle='rgba(11,15,26,.55)';c.font=font(22,700);c.textAlign='right';c.fillText(Math.round(v).toLocaleString('en-IN'),X0-8+60,y-14)}
  const MN=['J','F','M','A','M','J','J','A','S','O','N','D'];let lastM=-1;D.forEach((d,i)=>{const m=+d[0].slice(5,7)-1;if(m!==lastM&&d[0]>='2026'){lastM=m;c.fillStyle='rgba(11,15,26,.6)';c.font=font(24,800);c.textAlign='center';c.fillText(MN[m],xi(i)+14,Y1+34)}});
  if(P.base){const y=yv(P.base);c.save();c.setLineDash([12,10]);c.strokeStyle='rgba(11,15,26,.5)';c.lineWidth=3;c.beginPath();c.moveTo(X0,y);c.lineTo(X1,y);c.stroke();c.restore();c.fillStyle=T6.ink;c.font=font(24,800);c.textAlign='right';c.fillText(P.baseLabel||'',X1,y-16)}
  const idx=dd=>{let k=0;D.forEach((d,i)=>{if(d[0]<=dd)k=i});return k};const i0=P.from?idx(P.from):0,i1=P.upto?idx(P.upto):n-1,da=S.A(P.drawAt||0.3),pr=eio(clamp((t-da)/(P.drawDur||2.2))),ie=i0+(i1-i0)*pr;
  const endV=D[Math.floor(ie)][1],col=endV>=(P.base||D[0][1])?T6.green:T6.red;
  c.save();c.beginPath();c.moveTo(xi(0),yv(D[0][1]));for(let i=1;i<=ie;i++)c.lineTo(xi(i),yv(D[i][1]));c.lineTo(xi(Math.floor(ie)),Y1);c.lineTo(xi(0),Y1);c.closePath();const g=c.createLinearGradient(0,Y0,0,Y1);g.addColorStop(0,col==T6.green?'rgba(24,194,122,.35)':'rgba(255,59,59,.30)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fill();c.restore();
  c.strokeStyle=T6.ink;c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(xi(0),yv(D[0][1]));for(let i=1;i<=ie;i++)c.lineTo(xi(i),yv(D[i][1]));c.stroke();
  c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(xi(0),yv(D[0][1]));for(let i=1;i<=ie;i++)c.lineTo(xi(i),yv(D[i][1]));c.stroke();
  const ex=xi(Math.floor(ie)),ey=yv(endV);c.fillStyle=col;c.beginPath();c.arc(ex,ey,12+3*Math.sin(t*8),0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.stroke();
  (P.pins||[]).forEach(pn=>{const at=S.A(pn.at),k=idx(pn.d);if(t<at||k>ie+0.5)return;const p=clamp((t-at)/0.35),x=xi(k),y=yv(D[k][1]),dy=pn.dy||-130;c.save();c.strokeStyle=pn.col||T6.ink;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+dy*eout(p));c.stroke();
    c.fillStyle=pn.col||T6.ink;c.beginPath();c.arc(x,y,10,0,7);c.fill();c.restore();sticker(c,pn.label,clamp(x+(pn.dx||0),230,850),y+dy,p,{col:pn.col||T6.ink,size:pn.size||34,rot:pn.rot||0,shape:'box',sub:pn.sub||''});if(p<0.05)S.ev(at,'pop',0.7)});
  c.restore();
  (P.photos||[]).forEach(ph=>{const at=S.A(ph.at);polaroid(c,ph.img,ph.x,ph.y,ph.w||300,ph.h||220,ph.rot||0,clamp((t-at)/0.55),t-at,{fy:ph.fy,from:ph.from===undefined?1:ph.from,label:ph.label})});
  (P.lines||[]).forEach(L=>{const at=S.A(L.at);strip(c,L.text,L.x||70,L.y,L.size||74,clamp((t-at)/0.45),{bg:L.bg||T6.white,col:L.col||T6.ink,hi:L.hi||T6.yel,align:L.align||'left',rot:L.rot===undefined?-1.5:L.rot})});
  (P.bigs||[]).forEach(B=>bigNum(c,B,t,S));
  (P.stickers||[]).forEach(s=>{const at=S.A(s.at);sticker(c,s.text,s.x,s.y,clamp((t-at)/0.35),{col:s.col||T6.red,rot:s.rot===undefined?-8:s.rot,size:s.size||54,shape:s.shape||'pill',sub:s.sub||'',txtc:s.txtc||'#fff'})});
  (P.stamps||[]).forEach(s=>{const at=S.A(s.at);stamp(c,s.text,s.x||540,s.y||1000,clamp((t-at)/0.3),{col:s.col||T6.red,rot:s.rot===undefined?-12:s.rot,size:s.size||86})});
  c.restore();if(P.src){const a=clamp((lt-0.5)/0.4);c.save();c.globalAlpha=a*0.92;c.font=font(25,700);const w=c.measureText(P.src).width+48;c.fillStyle='rgba(0,0,0,.7)';rr(c,540-w/2,1456,w,44,10);c.fill();c.restore();txt(c,P.src,540,1478,25,'#fff',{w:700,alpha:a})}};
