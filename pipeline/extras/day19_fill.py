# Fill DAY 19 Nifty placeholders from Yahoo Finance ^NSEI (NSE data). Usage: python3 day19_fill.py [--any]  (--any allows intraday for still checks)
import json, subprocess, datetime as D, sys
from num2words import num2words
W = '/home/claude/work19'
SRC = '/home/claude/imu-videos/pipeline/specs/mpw_2026-12-30_day19_ipo_record_2026.py'
IST = D.timezone(D.timedelta(hours=5.5))
out = subprocess.check_output(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', 'https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?range=1mo&interval=1d'])
r = json.loads(out)['chart']['result'][0]; m = r['meta']
last = D.datetime.fromtimestamp(m['regularMarketTime'], IST)
print('Yahoo last trade', last, m['regularMarketPrice'])
if '--any' not in sys.argv: assert last.date() == D.date(2026, 12, 30) and last.hour * 60 + last.minute >= 15 * 60 + 29, 'not closed yet'
nc = round(m['regularMarketPrice'], 2); E25 = 26129.60
ytd = (nc / E25 - 1) * 100
dec1 = lambda x: num2words(round(x, 1), lang='en').replace(' and ', ' ').replace('-', ' ')
rep = {'__NCLOSE__': f'{nc:,.2f}', '__NYTD__': f'{ytd:+.1f}%'.replace('-', '−'), '__NYTDTTS__': dec1(-ytd), '__NYTDROMAN__': dec1(-ytd)}
s = open(SRC).read()
for k, v in rep.items(): s = s.replace(k, v)
open(W + '/spec.py', 'w').write(s); print(rep)
