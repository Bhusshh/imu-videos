import json,sys,re
from playwright.sync_api import sync_playwright
P=json.load(open(sys.argv[1]))
CSS=open('/home/claude/imu-videos/pipeline/poster/template.html').read().split('<style>')[1].split('</style>')[0]
CSS+=".logo .nm{font-weight:800;font-size:64px;color:#0b1626;line-height:1;padding:4px 6px}.logos{display:flex;gap:22px}"
def html(p):
    h=re.sub(r'\*(.+?)\*',r'<b>\1</b>',p['title'])
    logos=''
    if p.get('logos'):
        logos='<div class="logos">'+''.join(f'<div class="logo">'+((f'<img src="{l[4:]}" style="height:auto;width:{p.get("lw",200)}px;margin:-40px 0">' if l.split(':')[-1] in ('oyo.svg','binance.svg','nvidia.svg') else f'<img src="{l[4:]}">') if l.startswith('img:') else f'<div class="nm" style="color:{p.get("lc","#0b1626")}">{l}</div>')+'</div>' for l in p['logos'])+'</div>'
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS}
.ph{{background-image:url(ph/{p["photo"]});background-position:center {p.get("py","40%")}}}</style></head><body>
<div class="ph"></div><div class="fade"></div>
<div class="top"><div class="brand">INDIAN MARKET UNCOVERED</div><div class="date">{p["date"]}</div></div>
<div class="mid" id="mid">{logos}<div class="tag">{p["tag"]}</div><h1 id="h">{h}</h1><div class="sub">{p["sub"]}</div></div>
<div class="bar"><span>News only · Not investment advice</span><span>Photo: {p["credit"]}</span></div></body></html>'''
with sync_playwright() as pw:
    b=pw.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    for p in P:
        open('_t.html','w').write(html(p)); pg.goto('file:///home/claude/posters/_t.html'); pg.wait_for_timeout(400)
        # fit: mid block must end above 1560; shrink headline if needed
        fs=112
        while pg.evaluate("document.getElementById('mid').getBoundingClientRect().bottom")>1560 and fs>80:
            fs-=4; pg.evaluate(f"document.getElementById('h').style.fontSize='{fs}px'")
        # anchor block so its bottom sits ~1540 (keeps text in IG grid crop)
        bot=pg.evaluate("document.getElementById('mid').getBoundingClientRect().bottom")
        pg.evaluate(f"document.getElementById('mid').style.top=(760+{1540-bot})+'px'")
        pg.screenshot(path=f"out/{p['id']}.jpg",type='jpeg',quality=92); print(p['id'],fs)
    b.close()
