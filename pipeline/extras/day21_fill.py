import json, re, subprocess, datetime as D
from num2words import num2words
SRC = '/home/claude/imu-videos/pipeline/specs/mpw_2027-01-01_day21_oil_first_day.tpl.py'
OUT = '/home/claude/imu-videos/pipeline/specs/mpw_2027-01-01_day21_oil_first_day.py'
IST = D.timezone(D.timedelta(hours=5.5))
def get(sym, rng='1mo', iv='1d'):
    out = subprocess.check_output(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', f'https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range={rng}&interval={iv}'])
    return json.loads(out)['chart']['result'][0]
def rows(r):
    q = r['indicators']['quote'][0]
    return [(D.datetime.fromtimestamp(t, IST), o, h, l, c) for t, o, h, l, c in zip(r['timestamp'], q['open'], q['high'], q['low'], q['close']) if c]
rn = get('%5ENSEI'); rs = get('%5EBSESN'); n = rows(rn); s = rows(rs)
print('market time', D.datetime.fromtimestamp(rn['meta']['regularMarketTime'], IST), D.datetime.fromtimestamp(rs['meta']['regularMarketTime'], IST))
assert n[-1][0].date() == D.date(2027, 1, 1) and s[-1][0].date() == D.date(2027, 1, 1)
NP, SP = 25309.90, 82249.19
nc, sc = round(n[-1][4], 2), round(s[-1][4], 2); nl, sl = round(n[-1][3], 2), round(s[-1][3], 2)
nd, sd = nc - NP, sc - SP
w = lambda x: num2words(int(round(x)), lang='en').replace(' and ', ' ').replace(',', '').replace('-', ' ')
pct = lambda d, p: f'{d:+,.2f} ({d/p*100:+.2f}%)'.replace('-', '−')
iv = rows(get('%5ENSEI', '1d', '5m'))
series = [[x[0].strftime('%Y-%m-%d %H:%M'), round(x[4], 2)] for x in iv if x[0].date() == D.date(2027, 1, 1)]
tlow = min(series, key=lambda z: z[1])[0]
# recovery sentence
if abs(nd) < 20:
    rec_t = 'Nifty लगभग वहीं बंद हुआ जहाँ Thursday को था।'; rec_r = 'Nifty lagbhag wahin band hua jahan Thursday ko tha.'
elif nd < 0:
    rec_t = f'Nifty का ज़्यादातर नुकसान भर गया, बस {w(-nd)} points नीचे बंद हुआ।'; rec_r = f'Nifty ka zyaadatar nuksaan bhar gaya, bas {w(-nd)} points neeche band hua.'
else:
    rec_t = f'Nifty उल्टा {w(nd)} points ऊपर बंद हुआ।'; rec_r = f'Nifty ulta {w(nd)} points upar band hua.'
c6 = [{'l': d.strftime('%-d %b'), 'o': round(o, 2), 'h': round(h, 2), 'l2': round(l, 2), 'c': round(c, 2)} for d, o, h, l, c in n[-6:]]
rep = {'__NCLOSE__': f'{nc:,.2f}', '__NCHG__': pct(nd, NP), '__NUP__': str(nd > 0), '__SCLOSE__': f'{sc:,.2f}', '__SCHG__': pct(sd, SP), '__SUP__': str(sd > 0),
       '__SDROP__': w(SP - sl), '__NLOWW__': w(nl), '__NLOW__': f'{nl:,.2f}', '__TLOW__': tlow, '__NCLOSEW__': w(nc), '__RECOV__': rec_t, '__RECOVR__': rec_r}
txt = open(SRC).read().replace("'__SERIES__'", repr(series)).replace("'__CANDLES__'", repr(c6))
for k, v in rep.items(): txt = txt.replace(k, v)
txt=txt
assert not re.findall(r'__[A-Z]+__', txt), re.findall(r'__[A-Z]+__', txt)
open(OUT, 'w').write(txt)
print(json.dumps(rep, ensure_ascii=False, indent=0)); print(c6); print(len(series), series[0], series[-1], 'sensex low', sl, 'close', sc)
