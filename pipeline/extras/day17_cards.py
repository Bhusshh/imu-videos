# DAY 17 cards: January 2027 month calendar + "dates to remember" list. Output -> /home/claude/work28/img/
from playwright.sync_api import sync_playwright
F='file:///home/claude/imu-videos/pipeline/fonts/'
CSS=f"""@font-face{{font-family:M;font-weight:600;src:url({F}mukta-latin-600-normal.woff2)}}
@font-face{{font-family:M;font-weight:800;src:url({F}mukta-latin-800-normal.woff2)}}
*{{margin:0;box-sizing:border-box}}body{{font-family:M;color:#fff;background:#0f1f38;padding:36px 40px 60px}}"""
cal=CSS+""".mh{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:56px;margin-bottom:14px}
.mh small{font-size:30px;color:#f5b335}.g{display:grid;grid-template-columns:repeat(7,1fr);row-gap:6px}
.wd{text-align:center;font-weight:800;font-size:28px;color:#9fb3d1;height:48px}.c{height:84px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:38px;color:#c9d6ea}
.c span{width:74px;height:74px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.hit span{background:#e23b3b;color:#fff;font-weight:800}
.lg{margin-top:22px;text-align:center;font-weight:600;font-size:30px}.lg i{display:inline-block;width:26px;height:26px;border-radius:50%;vertical-align:-4px;margin-right:10px;background:#e23b3b}"""
h='<div class="mh">January 2027<small>new money rules</small></div><div class="g">'+''.join(f'<div class="wd">{w}</div>' for w in 'Mon Tue Wed Thu Fri Sat Sun'.split())
h+='<div class="c"></div>'*4  # 1 Jan 2027 = Friday
for d in range(1,32):
    h+=f'<div class="c{" hit" if d in (1,2,7,15) else ""}"><span>{d}</span></div>'
h+='</div><div class="lg"><i></i>A rule changes on this date</div>'
rows=[('1','JAN','Friday','HDFC: no SMS for UPI up to ₹500 · RBI recovery rules','Fraud help: 85% or ₹25,000 · revised ITR now has a fee','#e23b3b'),
      ('2','JAN','Saturday','SBI: yearly charge on some RuPay debit cards','₹800 / ₹1,200 + GST (salary account turned regular)','#f5b335'),
      ('7','JAN','Thursday','ICICI Bank: no SMS for UPI up to ₹500','Check your bank app and email alerts','#9fb3d1'),
      ('15','JAN','Friday','Axis Bank: no SMS for UPI up to ₹500','Check your bank app and email alerts','#9fb3d1')]
dc=CSS+""".t{font-weight:800;font-size:54px;text-align:center;margin-bottom:22px}.t b{color:#f5b335}
.r{display:flex;gap:26px;align-items:center;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.12)}
.cal{width:136px;border-radius:14px;overflow:hidden;background:#fff;text-align:center;flex:none}.cal .m{color:#fff;font-weight:800;font-size:26px;letter-spacing:2px;height:36px;line-height:38px}
.cal .d{color:#0b1626;font-weight:800;font-size:60px;line-height:70px}.cal .y{color:#0b1626;font-weight:600;font-size:21px;line-height:24px;padding-bottom:6px}
.x b{display:block;font-weight:800;font-size:36px;line-height:1.15}.x span{font-weight:600;font-size:29px;color:#c9d6ea}"""
d='<div class="t">January 2027: <b>dates to remember</b></div>'+''.join(f'<div class="r"><div class="cal"><div class="m" style="background:{c}">{m}</div><div class="d">{n}</div><div class="y">{y}</div></div><div class="x"><b>{a}</b><span>{b}</span></div></div>' for n,m,y,a,b,c in rows)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':800})
    for name,css,body in (('jan_cal',cal,h),('jan_dates',dc,d)):
        open(f'/home/claude/work28/cards/{name}.html','w').write(f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{body}</body></html>');pg.goto(f'file:///home/claude/work28/cards/{name}.html');pg.wait_for_timeout(500);pg.evaluate('document.fonts.ready');assert pg.evaluate("document.fonts.check('800 40px M')")
        hh=pg.evaluate('document.body.scrollHeight');pg.set_viewport_size({'width':960,'height':hh});pg.screenshot(path=f'/home/claude/work28/img/{name}.png');print(name,hh)
    b.close()
