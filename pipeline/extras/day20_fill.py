import json, re, subprocess, datetime as D
from num2words import num2words
SRC = '/home/claude/imu-videos/pipeline/specs/mpw_2026-12-31_day20_streak_broken.py'
OUT = '/home/claude/work20/spec.py'
IST = D.timezone(D.timedelta(hours=5.5))
def get(sym, rng='1mo', iv='1d'):
    out = subprocess.check_output(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', f'https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range={rng}&interval={iv}'])
    return json.loads(out)['chart']['result'][0]
def rows(r):
    q = r['indicators']['quote'][0]
    return [(D.datetime.fromtimestamp(t, IST).date(), o, h, l, c) for t, o, h, l, c in zip(r['timestamp'], q['open'], q['high'], q['low'], q['close']) if c]
rn = get('%5ENSEI'); rs = get('%5EBSESN'); n = rows(rn); s = rows(rs)
assert n[-1][0] == D.date(2026, 12, 31) and s[-1][0] == D.date(2026, 12, 31)
print('market time', D.datetime.fromtimestamp(rn['meta']['regularMarketTime'], IST))
nc, np_ = round(n[-1][4], 2), round(n[-2][4], 2); sc, sp = round(s[-1][4], 2), round(s[-2][4], 2)
ndf, sdf = nc - np_, sc - sp
E25 = 26129.60
ytd = (nc / E25 - 1) * 100
w = lambda x: num2words(int(round(x)), lang='en').replace(' and ', ' ').replace(',', '').replace('-', ' ')
dec1 = lambda x: num2words(round(x, 1), lang='en').replace(' and ', ' ').replace('-', ' ')
rep = {
 '__NCLOSE__': f'{nc:,.2f}', '__NCHG__': f'{ndf:+,.2f} ({ndf/np_*100:+.2f}%)'.replace('-', '−'),
 '__NUP__': str(ndf > 0),
 '__YTD__': f'{ytd:+.1f}%'.replace('-', '−'),
 '__NTTS__': w(nc), '__NROMAN__': w(nc), '__YTDTTS__': dec1(-ytd), '__YTDROMAN__': dec1(-ytd),
 '__NDTTS__': w(abs(ndf)), '__NDROMAN__': w(abs(ndf)),
}
m = get('%5ENSEI', '15y', '1mo'); mq = m['indicators']['quote'][0]
yc = {}
for t, c in zip(m['timestamp'], mq['close']):
    d = D.datetime.fromtimestamp(t, IST)
    if d.month == 12 and c and 2014 <= d.year <= 2025: yc[d.year] = c
yc[2026] = nc
bars = []
for y in range(2015, 2027):
    p = (yc[y] / yc[y - 1] - 1) * 100
    bars.append({'m': str(y), 'm2': f"{p:+.0f}%".replace('-', '−'), 'pos': max(p, 0), 'neg': max(-p, 0)})
c6 = [{'l': d.strftime('%-d %b'), 'o': round(o, 2), 'h': round(h, 2), 'l2': round(l, 2), 'c': round(c, 2)} for d, o, h, l, c in n[-6:]]
txt = open(SRC).read()
txt = txt.replace("'__BARS__'", repr(bars)).replace("'__CANDLES__'", repr(c6))
for k, v in rep.items(): txt = txt.replace(k, v)
assert not re.findall(r'__[A-Z]+__', txt), re.findall(r'__[A-Z]+__', txt)
open(OUT, 'w').write(txt)
print(json.dumps(rep, ensure_ascii=False, indent=0)); print(bars); print(c6); print('E25 check', yc[2025])
