# DAY 20 — Nifty ka 10 saal ka winning streak toota: 2026 ka report card (31 Dec 2026) — v5 style, real photos (Pexels), real candles. No advice.
# Facts (pages opened 31 Dec 2026):
# - Nifty 50 / Sensex daily OHLC + 31 Dec close, yearly December closes: Yahoo Finance ^NSEI / ^BSESN (NSE/BSE data), fetched after the 3:30 PM close.
# - Siasat (27 Dec 2026): "first losing year since 2015"; record close 26,328.55 on 2 January 2026; low close 22,231.80 on 8 October ("nearly 16 per cent below");
#   domestic institutions bought more than Rs 5 lakh crore in 2026; Brent past $110 in March; rupee past 96 per dollar in May (record low).
# - ANI via Devdiscourse (29 Dec 2026): Nifty Pharma ~38.8% (as of 28 Dec), Nifty Healthcare ~30.9%; Nifty IT ~-15.9%, Nifty FMCG ~-14%;
#   FII net equity outflow Rs 1.06 lakh crore as of 24 Dec (depository data), second straight year of selling.
# - Trak.in (citing BusinessLine, data to 24 Dec): Nifty 2015 fell 4.06%; Nifty Smallcap 100 +11.51% in 2026.
# - The Week (31 Dec 2026): Wednesday 30 Dec Nifty slid 196 points; FIIs sold Rs 369.08 crore on 30 Dec.
# Photos (Pexels free licence): 39368611 (red chart), 41450034 (ticker), 208512 (medicine strips), 1181244 (laptop code), 4386370 (dollars), 3943723 (piggy bank), 7947742 (stock report).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
YAH = 'Source: NSE data via Yahoo Finance (31 Dec 2026 close)'
N_CLOSE = '25,260.40'; N_CHG = '+181.75 (+0.72%)'
SPEC = {'slug': 'mpw_2026-12-31_day20_streak_broken', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p39368611.jpg', 'p41450034.jpg', 'p208512.jpg', 'p1181244.jpg', 'p4386370.jpg', 'p3943723.jpg', 'p7947742.jpg'],
 'keywords': ['nifty', 'pharma', 'record', 'streak', 'smallcap', 'foreign investors', 'twenty twenty six', 'red'],
 'ticker': [{'t': 'Nifty 50 31 Dec', 'v': N_CLOSE + ' (' + N_CHG + ')', 'up': True}, {'t': 'Nifty Smallcap 100 2026 (to 24 Dec)', 'v': '+11.5%', 'up': True},
            {'t': 'Nifty end-2025', 'v': '26,129.60', 'up': True}, {'t': 'Nifty in 2026', 'v': '−3.3%', 'up': False},
            {'t': 'Nifty Pharma 2026 (to 28 Dec)', 'v': '+38.8%', 'up': True}, {'t': 'Nifty IT 2026 (to 28 Dec)', 'v': '−15.9%', 'up': False}],
 'beats': [
  {'tts': 'दस साल में पहली बार! आज twenty twenty six का आख़िरी trading दिन था, और Nifty का ten year winning streak officially टूट गया। Nifty पूरे साल में लाल रहा। तो इस साल किसने कमाया, और किसने गँवाया? Five बातें, आख़िर तक सुनो।',
   'roman': 'Das saal mein pehli baar! Aaj twenty twenty six ka aakhiri trading din tha, aur Nifty ka ten year winning streak officially toot gaya. Nifty poore saal mein laal raha. To is saal kisne kamaaya, aur kisne gawaaya? Five baatein, aakhir tak suno.',
   'scene': {'type': 'tphoto', 'img': 'p39368611', 'fy': 0.5, 'title': "Nifty's *10-year streak* is over", 'sub': 'Thursday, 31 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Up years in a row', 'text': '10 (2016–2025)', 'col': 'green', 'at': 'das saal', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Nifty in 2026', 'text': '−3.3%', 'col': 'red', 'at': 'laal raha', 'y': 1190, 'w': 480, 'x': 795}],
             'src': YAH + ' · Siasat (27 Dec 2026) · Photo: Pexels'}},
  sect(1, 'Point number one, final score क्या रहा?', 'Point number one, final score kya raha?', 'The *final score*'),
  {'tts': 'पिछले साल इकतीस December को Nifty twenty six thousand one hundred twenty nine पर था। आज Nifty twenty five thousand two hundred sixty पर बंद हुआ, यानी पूरे साल में लगभग three point three percent नीचे। Twenty fifteen के बाद ये पहला लाल साल है। तब Nifty लगभग four percent गिरा था।',
   'roman': 'Pichhle saal iktees December ko Nifty twenty six thousand one hundred twenty nine par tha. Aaj Nifty twenty five thousand two hundred sixty par band hua, yaani poore saal mein lagbhag three point three percent neeche. Twenty fifteen ke baad ye pehla laal saal hai. Tab Nifty lagbhag four percent gira tha.',
   'scene': {'type': 'tbars', 'title': 'Nifty 50: *yearly change* (%)', 'at': 'pichhle saal', 'per': 0.3, 'scale': 11, 'mid': 1000, 'monthY': 1235,
             'posLabel': 'Year up', 'negLabel': 'Year down', 'data': [{'m': '2015', 'm2': '−4%', 'pos': 0, 'neg': 4.060874952912141}, {'m': '2016', 'm2': '+3%', 'pos': 3.01332944167505, 'neg': 0}, {'m': '2017', 'm2': '+29%', 'pos': 28.645953316403137, 'neg': 0}, {'m': '2018', 'm2': '+3%', 'pos': 3.1512587313302864, 'neg': 0}, {'m': '2019', 'm2': '+12%', 'pos': 12.022042836217572, 'neg': 0}, {'m': '2020', 'm2': '+15%', 'pos': 14.90164955752553, 'neg': 0}, {'m': '2021', 'm2': '+24%', 'pos': 24.11930395873192, 'neg': 0}, {'m': '2022', 'm2': '+4%', 'pos': 4.328960480003197, 'neg': 0}, {'m': '2023', 'm2': '+20%', 'pos': 20.02783413093152, 'neg': 0}, {'m': '2024', 'm2': '+9%', 'pos': 8.804772615806433, 'neg': 0}, {'m': '2025', 'm2': '+11%', 'pos': 10.50885922496505, 'neg': 0}, {'m': '2026', 'm2': '−3%', 'pos': 0, 'neg': 3.326494176600925}],
             'src': 'Source: NSE data via Yahoo Finance (last close of each December, 2026 = 31 Dec close)'}},
  sect(2, 'Point number two, साल का आख़िरी हफ़्ता कैसा रहा?', 'Point number two, saal ka aakhiri hafta kaisa raha?', 'The *last week* of 2026'),
  {'tts': 'ये है Nifty का असली chart, आख़िरी छह दिनों का। Wednesday को Nifty लगभग two hundred points गिरा। और आज साल के आख़िरी दिन थोड़ा संभला, one hundred eighty two points ऊपर। पर साल का घाटा पूरा नहीं भर पाया।',
   'roman': 'Ye hai Nifty ka asli chart, aakhiri chhe dinon ka. Wednesday ko Nifty lagbhag two hundred points gira. Aur aaj saal ke aakhiri din thoda sambhla, one hundred eighty two points upar. Par saal ka ghaata poora nahi bhar paaya.',
   'scene': {'type': 'tcandle', 'title': 'Nifty 50 · *daily candles*', 'at': 'asli chart', 'label': 'Nifty 50 close · 31 Dec', 'dec': 2, 'change': N_CHG, 'step': '2/5', 'section': SEC,
             'candles': [{'l': '23 Dec', 'o': 25409.6, 'h': 25526.0, 'l2': 25312.4, 'c': 25526.0}, {'l': '24 Dec', 'o': 25490.45, 'h': 25496.25, 'l2': 25253.0, 'c': 25280.4}, {'l': '28 Dec', 'o': 25280.8, 'h': 25390.65, 'l2': 25163.55, 'c': 25390.65}, {'l': '29 Dec', 'o': 25401.3, 'h': 25428.95, 'l2': 25141.8, 'c': 25274.85}, {'l': '30 Dec', 'o': 25322.3, 'h': 25496.3, 'l2': 25027.25, 'c': 25078.65}, {'l': '31 Dec', 'o': 25113.45, 'h': 25275.6, 'l2': 25045.1, 'c': 25260.4}], 'src': YAH}},
  sect(3, 'Point number three, इस साल किसने कमाया?', 'Point number three, is saal kisne kamaaya?', 'Who *gained* in 2026?'),
  {'tts': 'सबसे बड़ा winner, pharma, यानी दवाई बनाने वाली companies। Nifty Pharma index लगभग thirty nine percent ऊपर। Healthcare भी लगभग thirty one percent ऊपर। और छोटी companies वाला Smallcap one hundred index, लगभग eleven percent ऊपर। मतलब Nifty नीचे था, पर पूरा market नीचे नहीं था।',
   'roman': 'Sabse bada winner, pharma, yaani dawaai banaane waali companies. Nifty Pharma index lagbhag thirty nine percent upar. Healthcare bhi lagbhag thirty one percent upar. Aur chhoti companies waala Smallcap one hundred index, lagbhag eleven percent upar. Matlab Nifty neeche tha, par poora market neeche nahi tha.',
   'scene': ph('p208512', '2026 *winners*', 3, [top('Nifty Pharma (till 28 Dec)', '+38.8%', 'green', 'nifty pharma'),
             lft('Nifty Healthcare (till 28 Dec)', '+30.9%', 'green', 'healthcare'), rgt('Nifty Smallcap 100 (till 24 Dec)', '+11.5%', 'green', 'smallcap')],
             src='Source: ANI (29 Dec 2026), Trak.in / BusinessLine (data to 24 Dec) · Photo: Pexels')},
  sect(4, 'Point number four, किसने गँवाया, और क्यों?', 'Point number four, kisne gawaaya, aur kyun?', 'Who *lost*, and why?'),
  {'tts': 'सबसे ज़्यादा मार IT पर पड़ी। Nifty IT लगभग sixteen percent नीचे। FMCG, यानी साबुन, biscuit, toothpaste बनाने वाली companies, लगभग fourteen percent नीचे।',
   'roman': 'Sabse zyaada maar IT par padi. Nifty IT lagbhag sixteen percent neeche. FMCG, yaani saabun, biscuit, toothpaste banaane waali companies, lagbhag fourteen percent neeche.',
   'scene': ph('p1181244', '2026 *losers*', 4, [top('Nifty IT (till 28 Dec)', '−15.9%', 'red', 'nifty it'),
             mid('Nifty FMCG (till 28 Dec)', '−14%', 'red', 'fmcg', 'Soap, biscuits, toothpaste makers')],
             src='Source: ANI (29 Dec 2026) · Photo: Pexels')},
  {'tts': 'बड़ी वजह? Foreign investors ने इस साल Indian shares से लगभग one point zero six lakh crore rupaye निकाले, चौबीस December तक। पर Indian funds और institutions ने five lakh crore से ज़्यादा के shares ख़रीदे। ऊपर से March में crude oil one hundred ten dollar के पार गया, और May में rupee record low पर।',
   'roman': 'Badi wajah? Foreign investors ne is saal Indian shares se lagbhag one point zero six lakh crore rupaye nikaale, chaubees December tak. Par Indian funds aur institutions ne five lakh crore se zyaada ke shares khareede. Upar se March mein crude oil one hundred ten dollar ke paar gaya, aur May mein rupee record low par.',
   'scene': ph('p4386370', 'Why Nifty *fell*', 4, [top('Foreign investors (FII) 2026, till 24 Dec', '₹1.06 lakh crore pulled out', 'red', 'foreign investors'),
             lft('Indian institutions (DII)', '₹5 lakh crore+ bought', 'green', 'indian funds'), rgt('March · May', 'Crude $110+ · Rupee past 96', 'red', 'march mein')],
             src='Source: ANI / depository data (29 Dec), Siasat (27 Dec 2026) · Photo: Pexels')},
  sect(5, 'Point number five, आपके लिए इसका मतलब?', 'Point number five, aapke liye iska matlab?', 'What it *means* for you'),
  {'tts': 'इस साल Nifty ने बड़ा झूला झूला। दो January को record close, twenty six thousand three hundred twenty eight। फिर आठ October तक लगभग sixteen percent गिरकर साल का low। ऐसे उतार-चढ़ाव market का हिस्सा हैं, और पुराना return आगे की guarantee नहीं है।',
   'roman': 'Is saal Nifty ne bada jhoola jhoola. Do January ko record close, twenty six thousand three hundred twenty eight. Phir aath October tak lagbhag sixteen percent girkar saal ka low. Aise utaar-chadhaav market ka hissa hain, aur puraana return aage ki guarantee nahi hai.',
   'scene': ph('p3943723', 'The 2026 *roller-coaster*', 5, [top('Record close · 2 January', '26,328.55', 'green', 'record close'),
             lft('Low close · 8 October', '22,231.80', 'red', 'saal ka low'), rgt('Fall from the top', 'about −16%', 'red', 'sixteen percent')],
             src='Source: Siasat (27 Dec 2026), NSE data · Photo: Pexels', fy=0.4)},
  {'tts': 'ये सिर्फ़ information है, कोई advice नहीं। Comment करो, twenty twenty seven में Nifty का streak फिर शुरू होगा, yes या no? और ये reel उस दोस्त को भेजो जो market follow करता है।',
   'roman': 'Ye sirf information hai, koi advice nahi. Comment karo, twenty twenty seven mein Nifty ka streak phir shuru hoga, yes ya no? Aur ye reel us dost ko bhejo jo market follow karta hai.',
   'scene': {'type': 'vcta', 'lines': [{'text': 'One red year in *ten*', 'y': 480, 'at': 'information', 'size': 66, 'hi': 'amber'},
                                     {'text': 'Past returns are no guarantee', 'y': 640, 'at': 'advice', 'size': 54},
                                     {'text': '2027: new streak? *Yes or No?*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'bhejo', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
