// ================= IndianMarketUncovered — newsroom scene library =================
const NC={bg0:'#04060c',bg1:'#0a1426',amber:'#FFB020',red:'#EF4444',green:'#22C55E',cyan:'#22d3ee',blue:'#3B82F6',grid:'rgba(120,160,255,.07)',muted:'#94a3b8'};
const RN1=rnd(11);const PART=[];for(let i=0;i<60;i++)PART.push([RN1()*W,RN1()*H,1+RN1()*2.5,RN1()*6.28,0.2+RN1()*0.6]);
function newsBG(c,t,acc='amber'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,NC.bg0);g.addColorStop(.55,NC.bg1);g.addColorStop(1,NC.bg0);c.fillStyle=g;c.fillRect(0,0,W,H);
  glow(c,540,820,900,hex2rgb(acc),0.10);
  c.save();c.strokeStyle=NC.grid;c.lineWidth=2;const o=(t*18)%90;for(let x=-90+o;x<W+90;x+=90){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=-90+o;y<H+90;y+=90){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore();
  for(const[x,y,r,ph,a]of PART){c.fillStyle=`rgba(180,200,255,${a*0.25*(0.6+0.4*Math.sin(t*1.3+ph))})`;c.beginPath();c.arc(x,(y-t*12*a+H)%H,r,0,7);c.fill()}
  const sw=((t*0.25)%1.6)-0.3;const sg=c.createLinearGradient(sw*W-200,0,sw*W+200,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.035)');sg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sg;c.fillRect(0,0,W,H)}
function kicker(c,lt,text,y=330,col='amber'){if(!text)return;const a=eout(lt/0.35);c.save();c.globalAlpha=a;c.font=font(40,800);const w=c.measureText(text).width+60;c.fillStyle=C(col);rr(c,540-w/2,y-34,w,68,10);c.fill();c.restore();txt(c,text,540,y+2,40,'#0b0f1a',{alpha:a,w:800})}
function headline(c,lt,text,y=440,sz=86,col='#fff'){if(!text)return;txt(c,text,540,y,sz,col,{alpha:eout((lt-0.1)/0.35),scale:0.9+0.1*eout((lt-0.1)/0.35),stroke:8,maxW:980,shadow:20})}
function panelN(c,x,y,w,h,col='rgba(148,163,184,.25)',fill='rgba(10,20,38,.82)'){c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=40;c.fillStyle=fill;rr(c,x,y,w,h,26);c.fill();c.shadowColor='transparent';c.strokeStyle=col;c.lineWidth=3;rr(c,x,y,w,h,26);c.stroke();c.restore()}
function fmtB(v,dec=1){return '$'+v.toFixed(dec)+'B'}
function vault(c,x,y,s,t,crack){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#1e293b';rr(c,-230,-230,460,460,40);c.fill();c.strokeStyle='#475569';c.lineWidth=10;rr(c,-230,-230,460,460,40);c.stroke();
  c.fillStyle='#334155';c.beginPath();c.arc(0,0,170,0,7);c.fill();c.strokeStyle='#64748b';c.lineWidth=12;c.stroke();c.save();c.rotate(t*0.6);c.strokeStyle='#cbd5e1';c.lineWidth=16;c.lineCap='round';for(let i=0;i<3;i++){c.rotate(Math.PI*2/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-120);c.stroke()}c.restore();
  c.fillStyle='#e2e8f0';c.beginPath();c.arc(0,0,36,0,7);c.fill();
  if(crack>0){c.strokeStyle=`rgba(239,68,68,${crack})`;c.lineWidth=8;c.beginPath();c.moveTo(-60,-200);c.lineTo(-10,-90);c.lineTo(-70,-20);c.lineTo(10,60);c.lineTo(-30,140);c.lineTo(40,215);c.stroke()}c.restore()}
function laptop(c,x,y,s,warn){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#1f2937';rr(c,-150,-110,300,190,14);c.fill();c.fillStyle=warn?'#450a0a':'#0ea5e9';rr(c,-134,-96,268,160,8);c.fill();
  c.fillStyle='#374151';c.beginPath();c.moveTo(-190,80);c.lineTo(190,80);c.lineTo(160,110);c.lineTo(-160,110);c.closePath();c.fill();
  if(warn){c.fillStyle=NC.red;c.beginPath();c.moveTo(0,-70);c.lineTo(60,35);c.lineTo(-60,35);c.closePath();c.fill();txt(c,'!',0,8,70,'#fff')}c.restore()}
function nodeBox(c,x,y,w,h,label,col,a=1,sub){c.save();c.globalAlpha*=a;c.fillStyle='rgba(15,23,42,.95)';rr(c,x-w/2,y-h/2,w,h,18);c.fill();c.strokeStyle=C(col);c.lineWidth=4;rr(c,x-w/2,y-h/2,w,h,18);c.stroke();c.restore();
  txt(c,label,x,y-(sub?14:0),34,'#fff',{alpha:a,w:800,maxW:w-20});if(sub)txt(c,sub,x,y+26,26,C(col),{alpha:a,w:700,maxW:w-20})}
function packet(c,x0,y0,x1,y1,p,col){if(p<=0||p>=1)return;const x=lerp(x0,x1,p),y=lerp(y0,y1,p);glow(c,x,y,40,hex2rgb(col),0.6);c.fillStyle=C(col);c.beginPath();c.arc(x,y,9,0,7);c.fill()}
function coinN(c,x,y,r,col,sym){c.save();c.translate(x,y);const g=c.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);g.addColorStop(0,'#fff');g.addColorStop(.25,C(col));g.addColorStop(1,shade(col,-60));c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=r*.06;c.stroke();c.restore();txt(c,sym,x,y+4,r*0.62,'#fff',{w:800,stroke:6,sc:'rgba(0,0,0,.35)'})}

// ---------- scenes ----------
SCN.nhook=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');const pulse=0.5+0.5*Math.sin(t*9);glow(c,540,900,700,'239,68,68',0.12+0.12*pulse);
  kicker(c,lt,P.kicker||'BREAKING',300,'red');
  const k=eout((lt-0.2)/(P.countDur||2.6));vault(c,540,1000,0.95,t*(k<1?6:0.4),clamp((lt-1.2)/0.5));
  // timer
  const sec=Math.floor(k*(P.timerTo||1200));const mm=String(Math.floor(sec/60)).padStart(2,'0'),ss=String(sec%60).padStart(2,'0');panelN(c,340,560,400,110,'rgba(239,68,68,.6)');txt(c,'⏱ '+mm+':'+ss+' MIN',540,617,62,NC.red,{w:800});
  txt(c,fmtB(P.value*k),540,450,190,'#fff',{stroke:16,shadow:40,scale:1+0.04*Math.sin(t*12)*(k<1?1:0)});
  if(P.sub){const at=S.A(P.subAt);txt(c,P.sub,540,1420,72,NC.amber,{alpha:clamp((t-at)/0.3),scale:back((t-at)/0.4),stroke:10,maxW:980})}
  S.ev(S.start+0.15,'riser',0.7);S.ev(S.start+0.2+(P.countDur||2.6),'hit',1);S.ev(S.start+1.2,'buzz',0.5)};
SCN.nbars=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');kicker(c,lt,P.kicker,300);headline(c,lt,P.title,420,78);
  const items=P.items,n=items.length,mx=P.max||Math.max(...items.map(i=>i[1])),bw=260,base=1300,hmax=640;
  items.forEach(([lab,v,col,at],i)=>{const st=at?S.A(at):S.start+0.4+i*0.6;const k=eout((t-st)/0.9);const x=540+(i-(n-1)/2)*380;const h=hmax*v/mx*k;
    const g=c.createLinearGradient(0,base-h,0,base);g.addColorStop(0,C(col));g.addColorStop(1,shade(col,-80));c.fillStyle=g;rr(c,x-bw/2,base-h,bw,h,18);c.fill();glow(c,x,base-h,180,hex2rgb(col),0.25*k);
    txt(c,'$'+(v*k).toFixed(1)+'B',x,base-h-60,84,'#fff',{alpha:k,stroke:8});txt(c,lab,x,base+60,44,'#cbd5e1',{w:700,maxW:360});if(k>0)S.ev(st,'whoosh',0.4)});
  c.fillStyle='rgba(255,255,255,.25)';c.fillRect(140,base,800,4);
  if(P.badge){const at=S.A(P.badgeAt);const b=back((t-at)/0.45);c.save();c.translate(800,640);c.rotate(-0.12);c.scale(b,b);c.fillStyle=NC.red;rr(c,-150,-70,300,140,24);c.fill();c.restore();txt(c,P.badge,800,640,84,'#fff',{scale:b,rot:-0.12});S.ev(at,'stamp',0.8)}};
SCN.ndate=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'blue');kicker(c,lt,P.kicker||'TIMELINE',300,'cyan');
  const a=back((lt-0.1)/0.5);c.save();c.translate(540,640);c.scale(a,a);panelN(c,-380,-200,760,400,'rgba(34,211,238,.6)');c.restore();
  txt(c,P.date,540,600,130,'#fff',{scale:a,stroke:6});txt(c,P.sub,540,730,56,NC.cyan,{scale:a,w:800});
  const at=S.A(P.laptopAt);const k=back((t-at)/0.5);if(t>at){laptop(c,540,1180,1.25*k,t>at+0.4);txt(c,P.laptopLabel||'ENTRY POINT',540,1420,52,NC.red,{alpha:clamp((t-at-0.4)/0.3),w:800});S.ev(at,'pop',0.8);S.ev(at+0.4,'buzz',0.6)}
  S.ev(S.start+0.1,'tick',0.6)};
SCN.nnetwork=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');kicker(c,lt,P.kicker||'HOW IT HAPPENED',300,'red');headline(c,lt,P.title,410,70);
  const A1=S.start+0.2,A2=P.at2?S.A(P.at2):S.start+1.4,A3=P.at3?S.A(P.at3):S.start+2.6;
  const L=[540,560],M=[540,860];
  laptop(c,540,560,0.7*back((t-A1)/0.4),true);
  if(t>A1+0.3){c.strokeStyle='rgba(239,68,68,.6)';c.lineWidth=5;c.setLineDash([14,10]);c.lineDashOffset=-t*60;c.beginPath();c.moveTo(540,650);c.lineTo(540,800);c.stroke();c.setLineDash([])}
  for(let i=0;i<3;i++)packet(c,540,650,540,800,((t-A1-0.3)*1.2+i/3)%1,'red');
  nodeBox(c,540,860,420,110,P.mid||'INTERNAL SYSTEM','red',clamp((t-A2+0.3)/0.3),P.midSub);
  const n=P.chains||10;for(let i=0;i<n;i++){const ang=Math.PI*(0.12+0.76*i/(n-1));const x=540-Math.cos(ang)*420,y=1000+Math.sin(ang)*380;const st=A3+i*0.08;const a=clamp((t-st)/0.25);
    if(a>0){c.strokeStyle=`rgba(239,68,68,${0.5*a})`;c.lineWidth=3;c.beginPath();c.moveTo(540,915);c.lineTo(x,y);c.stroke();packet(c,540,915,x,y,((t-st)*1.1)%1,'amber');
      c.fillStyle=C('amber');c.beginPath();c.arc(x,y,30*back((t-st)/0.3),0,7);c.fill();txt(c,'#'+(i+1),x,y+2,24,'#111',{alpha:a})}}
  if(t>A3+0.9){const k=back((t-A3-0.9)/0.4);txt(c,P.label||'10 BLOCKCHAINS',540,1480,80,NC.amber,{scale:k,stroke:10})}
  S.ev(A2,'pop',0.6);S.ev(A3,'whoosh',0.7);S.ev(A3+0.9,'hit',0.7)};
SCN.nwallet=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');kicker(c,lt,P.kicker||'ON-CHAIN',300);headline(c,lt,P.title,410,70);
  const a=back((lt-0.1)/0.5);c.save();c.translate(540,640);c.scale(a,a);panelN(c,-200,-150,400,300,'rgba(255,176,32,.7)');c.restore();coinN(c,540,600,80*a,'amber','₿');
  const k=eout((lt-0.4)/1.4);txt(c,Math.round((P.btc||18270)*k).toLocaleString('en-IN')+' BTC',540,730,52,'#fff',{alpha:a,w:800});txt(c,P.walletLabel||'COLD WALLET',540,560-140,0,'#fff');
  const st=P.splitAt?S.A(P.splitAt):S.start+1.5;const n=P.n||19;for(let i=0;i<n;i++){const col=i%5,row=Math.floor(i/5);const x=540+(col-2)*175,y=1020+row*150;const s=st+i*0.06;const b=back((t-s)/0.35);if(t<s)continue;
    c.strokeStyle='rgba(255,176,32,.35)';c.lineWidth=2;c.beginPath();c.moveTo(540,790);c.lineTo(x,y-50);c.stroke();packet(c,540,790,x,y-50,((t-s)*0.9)%1,'amber');
    c.save();c.translate(x,y);c.scale(b,b);c.fillStyle='rgba(15,23,42,.95)';rr(c,-75,-50,150,100,14);c.fill();c.strokeStyle=i<(P.full||17)?NC.amber:'#64748b';c.lineWidth=3;rr(c,-75,-50,150,100,14);c.stroke();c.restore();
    txt(c,i<(P.full||17)?'1,000':'···',x,y+2,34,i<(P.full||17)?'#fff':NC.muted,{scale:b,w:800})}
  if(t>st+1.4){const b=back((t-st-1.4)/0.4);txt(c,P.label||'19 NEW WALLETS',540,1660,64,NC.amber,{scale:b,stroke:8})}
  S.ev(st,'whoosh',0.5);S.ev(st+1.4,'coin',0.7)};
SCN.nsuspect=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');kicker(c,lt,P.kicker||'WHO?',300,'red');
  const a=eout((lt-0.1)/0.5);c.save();c.globalAlpha=a;c.translate(0,(1-a)*80);panelN(c,110,420,860,820,'rgba(239,68,68,.55)','rgba(20,10,14,.9)');
  c.fillStyle='#1f2937';rr(c,160,480,260,320,16);c.fill();c.fillStyle='#0b0f1a';c.beginPath();c.arc(290,600,70,0,7);c.fill();c.beginPath();c.ellipse(290,760,110,70,0,Math.PI,0);c.fill();txt(c,'?',290,605,90,NC.red);
  c.restore();
  (P.fields||[]).forEach(([k,v,at],i)=>{const st=at?S.A(at):S.start+0.5+i*0.5;const b=clamp((t-st)/0.3);txt(c,k,460,520+i*120,32,NC.muted,{alpha:b,align:'left',w:700});txt(c,v,460,565+i*120,48,'#fff',{alpha:b,align:'left',w:800,maxW:480});if(b>0)S.ev(st,'click',0.6)});
  const sa=S.A(P.stampAt);const sb=t>sa?1+2*(1-eout((t-sa)/0.25)):0;if(t>sa){c.save();c.translate(540,1080);c.rotate(-0.14);c.scale(sb,sb);c.strokeStyle=NC.red;c.lineWidth=10;rr(c,-300,-70,600,140,16);c.stroke();c.restore();txt(c,P.stamp||'SUSPECTED',540,1080,96,NC.red,{rot:-0.14,scale:sb,w:800});S.ev(sa,'stamp',1)}
  if(P.note){const na=S.A(P.noteAt);txt(c,P.note,540,1400,54,'#e2e8f0',{alpha:clamp((t-na)/0.3),maxW:960,w:700})}};
SCN.nfreeze=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'cyan');kicker(c,lt,P.kicker||'COUNTER-ATTACK',300,'cyan');headline(c,lt,P.title,410,70);
  const fa=S.A(P.freezeAt);(P.coins||[['USDT','green','₮'],['USDC','blue','$']]).forEach(([nm,col,sym],i)=>{const x=540+(i-0.5)*380,y=760;const b=back((lt-0.2-i*0.2)/0.4);coinN(c,x,y,140*b,col,sym);txt(c,nm,x,y+200,48,'#fff',{alpha:b,w:800});
    const f=clamp((t-fa-i*0.15)/0.8);if(f>0){c.save();c.globalAlpha=0.75*f;const g=c.createRadialGradient(x,y,20,x,y,170);g.addColorStop(0,'rgba(186,230,253,.2)');g.addColorStop(1,'rgba(186,230,253,.85)');c.fillStyle=g;c.beginPath();c.arc(x,y,165*f,0,7);c.fill();
      c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;for(let k=0;k<6;k++){const an=k*Math.PI/3+0.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*150*f,y+Math.sin(an)*150*f);c.stroke()}c.restore()}});
  if(t>fa)S.ev(fa,'lock',0.9);
  const ca=S.A(P.totalAt);const k=eout((t-ca)/1.2);if(t>ca){panelN(c,190,1120,700,230,'rgba(34,211,238,.7)');txt(c,'≈ '+fmtB((P.total||3)*k,1),540,1210,120,NC.cyan,{stroke:8});txt(c,P.totalLabel||'FROZEN',540,1305,46,'#e2e8f0',{w:800});S.ev(ca,'hit',0.6)}
  if(P.sub)txt(c,P.sub,540,1000,50,'#e2e8f0',{alpha:clamp((t-fa-0.6)/0.3),w:700})};
SCN.nsplit=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');kicker(c,lt,P.kicker||'STATUS',300);headline(c,lt,P.title,410,70);
  [P.left,P.right].forEach((D,i)=>{const st=D.at?S.A(D.at):S.start+0.3+i*0.8;const b=back((t-st)/0.45);if(t<st)return;const x=i?810:270;c.save();c.translate(x,900);c.scale(b,b);panelN(c,-235,-330,470,660,C(D.color));
    c.restore();const ic=D.icon;c.save();c.translate(x,760);c.scale(b,b);c.fillStyle=C(D.color);c.beginPath();c.arc(0,0,90,0,7);c.fill();if(ic==='check')check(c,0,4,2.4,'#fff');else if(ic==='pause'){c.fillStyle='#fff';c.fillRect(-36,-45,24,90);c.fillRect(12,-45,24,90)}else cross(c,0,0,2.4,'#fff');c.restore();
    txt(c,D.title,x,920,50,'#fff',{scale:b,w:800,maxW:420});(D.lines||[]).forEach((l,j)=>txt(c,l,x,1010+j*70,38,'#cbd5e1',{scale:b,w:700,maxW:420}));S.ev(st,'pop',0.7)})};
SCN.nprice=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'red');kicker(c,lt,P.kicker||'MARKET IMPACT',300,'red');headline(c,lt,P.title,410,76);
  const d=P.data,n=d.length,mn=Math.min(...d)*0.995,mx=Math.max(...d)*1.005,x0=110,x1=970,y0=560,y1=1180;panelN(c,80,520,920,700);
  const k=eout((lt-0.2)/(P.speed||2.2)),m=Math.max(1,Math.floor(k*(n-1)));const X=i=>lerp(x0,x1,i/(n-1)),Y=v=>lerp(y1,y0,(v-mn)/(mx-mn));
  c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=2;for(let g=0;g<5;g++){const y=lerp(y0,y1,g/4);c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke()}
  const gr=c.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,'rgba(239,68,68,.35)');gr.addColorStop(1,'rgba(239,68,68,0)');c.fillStyle=gr;c.beginPath();c.moveTo(X(0),y1);for(let i=0;i<=m;i++)c.lineTo(X(i),Y(d[i]));c.lineTo(X(m),y1);c.closePath();c.fill();
  c.strokeStyle=NC.red;c.lineWidth=7;c.lineJoin='round';c.beginPath();for(let i=0;i<=m;i++){i?c.lineTo(X(i),Y(d[i])):c.moveTo(X(i),Y(d[i]))}c.stroke();glow(c,X(m),Y(d[m]),70,'239,68,68',0.6);c.fillStyle='#fff';c.beginPath();c.arc(X(m),Y(d[m]),12,0,7);c.fill();
  txt(c,P.name||'BTC / USD',150,600,40,'#e2e8f0',{align:'left',w:800});
  if(k>=1){const b=back((lt-0.2-(P.speed||2.2))/0.4);c.save();c.translate(700,1120);c.scale(b,b);c.fillStyle=NC.red;rr(c,-260,-60,520,120,18);c.fill();c.restore();txt(c,P.end,700,1122,56,'#fff',{scale:b,w:800,maxW:500});S.ev(S.start+0.2+(P.speed||2.2),'hit',0.8)}
  (P.chips||[]).forEach(([txt1,at],i)=>{const st=S.A(at);const b=back((t-st)/0.4);if(t<st)return;c.save();c.translate(540,1330+i*120);c.scale(b,b);panelN(c,-400,-48,800,96,'rgba(239,68,68,.6)');c.restore();txt(c,txt1,540,1332+i*120,46,'#fff',{scale:b,w:800,maxW:760});S.ev(st,'pop',0.6)});
  S.ev(S.start+0.2,'fail',0.5)};
SCN.nlist=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'green');kicker(c,lt,P.kicker||'INDIA ANGLE',300,'green');headline(c,lt,P.title,420,78);
  (P.items||[]).forEach(([s,at,ic],i)=>{const st=at?S.A(at):S.start+0.5+i*0.8;const b=eout((t-st)/0.4);if(t<st)return;const y=620+i*230;c.save();c.translate((1-b)*-300,0);c.globalAlpha=b;panelN(c,90,y-90,900,180,'rgba(34,197,94,.55)');
    c.fillStyle=C(ic==='warn'?'amber':'green');c.beginPath();c.arc(190,y,52,0,7);c.fill();if(ic==='warn')txt(c,'!',190,y+4,70,'#111');else check(c,190,y+4,1.5,'#fff');c.restore();
    txt(c,s,600,y,50,'#fff',{alpha:b,w:800,maxW:700});S.ev(st,'ding',0.4)})};
SCN.nquote=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');
  (P.lines||[]).forEach((L,i)=>{const st=L.at?S.A(L.at):S.start+0.2+i*0.7;const b=back((t-st)/0.45);txt(c,L.text,540,L.y,L.size||110,C(L.color||'white'),{scale:b,stroke:12,shadow:30,maxW:1000});if(t>st)S.ev(st,i?'hit':'whoosh',0.7)})};
SCN.nend=(c,t,S)=>{const P=S.P,lt=S.lt;newsBG(c,t,'amber');const b=back((lt-0.1)/0.5);
  c.save();c.translate(540,760);c.scale(b,b);c.fillStyle=NC.red;rr(c,-130,-130,260,260,40);c.fill();txt(c,'IMU',0,6,110,'#fff');c.restore();
  txt(c,P.brand||'IndianMarketUncovered',540,1000,76,'#fff',{scale:b,stroke:8,maxW:980});txt(c,P.tag||'Global markets · Indian investors · आसान भाषा',540,1090,40,NC.amber,{alpha:clamp((lt-0.5)/0.3),w:700,maxW:980});
  const fb=back((lt-0.9)/0.5);c.save();c.translate(540,1270);c.scale(fb*(1+0.04*Math.sin(t*7)),fb*(1+0.04*Math.sin(t*7)));c.fillStyle=NC.amber;rr(c,-240,-66,480,132,66);c.fill();txt(c,'FOLLOW करो',0,4,60,'#1a1203');c.restore();
  S.ev(S.start+0.1,'whoosh',0.6);S.ev(S.start+0.9,'ding',0.6)};
// ---------- persistent overlay: brand bar ----------
window.OVERLAY=(c,t)=>{c.save();c.fillStyle='rgba(4,6,12,.72)';c.fillRect(0,150,W,84);c.fillStyle=NC.red;c.fillRect(0,150,12,84);
  c.fillStyle=NC.red;rr(c,40,166,92,52,10);c.fill();txt(c,'IMU',86,193,34,'#fff');txt(c,'IndianMarketUncovered',150,193,34,'#fff',{align:'left',w:700});
  const tag=(window.DATA&&DATA.tag)||'BREAKING';c.font=font(30,800);const tw=c.measureText(tag).width+56;const pa=0.75+0.25*Math.sin(t*6);c.globalAlpha=pa;c.fillStyle=NC.red;rr(c,W-40-tw,170,tw,46,23);c.fill();c.globalAlpha=1;txt(c,tag,W-40-tw/2,194,30,'#fff');c.restore()};
