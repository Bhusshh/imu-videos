import json, re, subprocess, datetime as D, sys
from num2words import num2words
W = '/home/claude/work18'
SRC = '/home/claude/imu-videos/pipeline/specs/mpw_2026-12-29_day18_nifty_streak.py'
OUT = W + '/spec.py'
IST = D.timezone(D.timedelta(hours=5.5))
def get(sym, rng='1mo', iv='1d'):
    out = subprocess.check_output(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', f'https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range={rng}&interval={iv}'])
    return json.loads(out)['chart']['result'][0]
def rows(r):
    q = r['indicators']['quote'][0]
    return [(D.datetime.fromtimestamp(t, IST).date(), o, h, l, c) for t, o, h, l, c in zip(r['timestamp'], q['open'], q['high'], q['low'], q['close']) if c]
n = rows(get('%5ENSEI')); s = rows(get('%5EBSESN'))
assert n[-1][0] == D.date(2026, 12, 29) and s[-1][0] == D.date(2026, 12, 29)
nc, np_ = round(n[-1][4], 2), round(n[-2][4], 2); sc, sp = round(s[-1][4], 2), round(s[-2][4], 2)
sc, sp = 82181.98, 82519.08  # official close (DSIJ/Upstox 29 Dec); Yahoo ^BSESN close was stale
ndf, sdf = nc - np_, sc - sp
E25 = 26129.60
ytd = (nc / E25 - 1) * 100; need = (E25 / nc - 1) * 100; pts = E25 - nc
w = lambda x: num2words(int(round(x)), lang='en').replace(' and ', ' ').replace(',', '').replace('-', ' ')
dec1 = lambda x: num2words(round(x, 1), lang='en').replace(' and ', ' ').replace('-', ' ')
pts_r = int(pts // 10 * 10)  # "more than X points" -> round down to 10
rep = {
 '__NCLOSE__': f'{nc:,.2f}', '__NCHG__': f'{ndf:+,.2f} ({ndf/np_*100:+.2f}%)'.replace('-', '−'),
 '__SCLOSE__': f'{sc:,.2f}', '__SCHG__': f'{sdf:+,.2f} ({sdf/sp*100:+.2f}%)'.replace('-', '−'),
 '__YTD__': f'{ytd:+.1f}%'.replace('-', '−'), '__NEED__': f'+{need:.1f}%', '__PTS__': f'{pts:,.0f}',
 '__STTS__': w(-sdf), '__SROMAN__': w(-sdf), '__SCLTTS__': w(sc), '__SCLROMAN__': w(sc),
 '__NTTS__': w(nc), '__NROMAN__': w(nc), '__YTDTTS__': dec1(-ytd), '__YTDROMAN__': dec1(-ytd),
 '__NEEDTTS__': dec1(need), '__NEEDROMAN__': dec1(need), '__PTSTTS__': w(pts_r), '__PTSROMAN__': w(pts_r),
}
# yearly bars: last close of each December via monthly data
m = get('%5ENSEI', '15y', '1mo'); mq = m['indicators']['quote'][0]
yc = {}
for t, c in zip(m['timestamp'], mq['close']):
    d = D.datetime.fromtimestamp(t, IST)
    if d.month == 12 and c and 2015 <= d.year <= 2025: yc[d.year] = c
yc[2026] = nc
bars = []
for y in range(2016, 2027):
    p = (yc[y] / yc[y - 1] - 1) * 100
    bars.append({'m': str(y), 'm2': f"{p:+.0f}%".replace('-', '−'), 'pos': max(p, 0), 'neg': max(-p, 0)})
c5 = [{'l': d.strftime('%-d %b'), 'o': round(o, 2), 'h': round(h, 2), 'l2': round(l, 2), 'c': round(c, 2)} for d, o, h, l, c in n[-6:]]
txt = open(SRC).read()
txt = txt.replace("'__BARS__'", repr(bars)).replace("'__CANDLES__'", repr(c5))
for k, v in rep.items(): txt = txt.replace(k, v)
assert '__' not in re.sub(r"__[a-z]+__|__main__", '', txt.split('SPEC =')[1]), re.findall(r'__\w+__', txt)
open(OUT, 'w').write(txt)
print(json.dumps({k: v for k, v in rep.items()}, ensure_ascii=False, indent=0)); print(bars); print(c5)
