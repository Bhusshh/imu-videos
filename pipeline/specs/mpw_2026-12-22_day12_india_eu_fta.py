# DAY 12 — India-EU FTA sign ho gaya: Indian stock market ke liye 5 baatein (22 Dec 2026) — v5 style, real photos (Pexels), real candles. No advice.
# Facts (pages opened 22 Dec 2026):
# - Signed Wednesday 16 Dec 2026 in Brussels by Piyush Goyal and EU Trade Commissioner Maros Sefcovic (Univest, Upstox 17 Dec, BusinessToday 16 Dec).
# - Entry into force date not fixed; needs European Parliament consent + ratification; tariff cuts apply only from entry into force (Univest).
# - PIB factsheet (PRID 2219146): 70.4% tariff lines covering 90.7% of India's exports -> immediate duty elimination; preferential access 97% lines / 99.5% trade value.
#   Textiles/apparel up to 12% -> 0; leather & footwear up to 17% -> 0; marine up to 26%; engineering up to 22%; chemicals up to 12.8% (97.5% of basket zero).
#   India offers 92.1% of tariff lines (97.5% of EU exports); 49.6% immediate, 39.5% phased over 5, 7, 10 years; TRQs for cars.
# - PIB joint statement (PRID 2219065): goods trade 2024-25 INR 11.5 lakh crore (USD 136.54 bn); dairy & sensitive agri: no market access;
#   mobility: 37 CSS + 17 independent-professional sub-sectors; EU 144 services subsectors (PIB factsheet).
# - Univest: cars 110% -> as low as 10% gradually; wine 150% -> 20-30%; olive oil 45% -> 0; "auto stocks fell when the deal was first announced in January";
#   cheaper EU cars, wine, machinery "will pressure some Indian producers".
# - JM Financial 17 Dec 2026: "the agreement does not provide automatic work visas".
# - Nifty 50 daily OHLC 16-21 Dec 2026: 5paisa, Ansaar, EquityPandit historical data (all three agree). 16 Dec fall tied to crude/global tech, not FTA (Univest).
# Photos (Pexels free licence): 36279694 (EU flag), 3057960 (port), 799091 (ship), 5894255 (sewing), 210019 (car), 41450034 (ticker), 7873553 (phone), 14907338 (notes).
SEC = 'STOCK MARKET'
PIB = 'Source: PIB, Commerce Ministry factsheet · Photo: Pexels'
UNI = 'Source: Univest (16 Dec 2026) · Photo: Pexels'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src=PIB, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
SPEC = {'slug': 'mpw_2026-12-22_day12_india_eu_fta', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p36279694.jpg', 'p3057960.jpg', 'p799091.jpg', 'p5894255.jpg', 'p210019.jpg', 'p41450034.jpg', 'p7873553.jpg', 'p14907338.jpg'],
 'keywords': ['europe', 'eu', 'deal', 'duty', 'nifty', 'textile', 'car', 'wine', 'export', 'stocks'],
 'ticker': [{'t': 'India-EU FTA signed', 'v': '16 Dec 2026', 'up': True}, {'t': 'India-EU goods trade 2024-25', 'v': '$136.54 bn', 'up': True},
            {'t': 'Nifty 50 21 Dec', 'v': '25,562.55 (−0.65%)', 'up': False}, {'t': 'Nifty 50 18 Dec', 'v': '25,728.55 (+0.27%)', 'up': True}],
 'beats': [
  {'tts': 'India और Europe ने आख़िर वो deal sign कर दी, जिसे सब कह रहे हैं, mother of all deals! पर सवाल ये है, Indian stock market और आपके investments पर इसका क्या असर? Five बातें, आसान भाषा में।',
   'roman': 'India aur Europe ne aakhir wo deal sign kar di, jise sab keh rahe hain, mother of all deals! Par sawaal ye hai, Indian stock market aur aapke investments par iska kya asar? Five baatein, aasaan bhasha mein.',
   'scene': {'type': 'tphoto', 'img': 'p36279694', 'fy': 0.4, 'title': 'India + EU *trade deal*', 'sub': 'Signed in Brussels, 16 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'What it means for', 'text': 'Your investments?', 'col': 'gold', 'at': 'stock market', 'y': 1190, 'w': 820, 'x': 540}],
             'src': 'Source: Univest, Upstox · Photo: Pexels'}},
  sect(1, 'Point number one, deal है क्या?', 'Point number one, deal hai kya?', 'What is the *deal?*'),
  {'tts': 'FTA मतलब free trade agreement, यानी दोनों तरफ़ एक-दूसरे के सामान पर import duty, मतलब border का tax, कम या zero। Sixteen December को Brussels में sign हुई। India और EU के बीच सामान का trade, एक साल में eleven point five lakh crore rupees का है।',
   'roman': 'FTA matlab free trade agreement, yaani dono taraf ek-doosre ke saamaan par import duty, matlab border ka tax, kam ya zero. Sixteen December ko Brussels mein sign hui. India aur EU ke beech saamaan ka trade, ek saal mein eleven point five lakh crore rupees ka hai.',
   'scene': ph('p3057960', 'Less *border tax*', 1, [top('FTA = Free Trade Agreement', 'Import duty: cut or zero', 'gold', 'import duty'),
             mid('India-EU goods trade, 2024-25', '₹11.5 lakh crore', 'green', 'eleven point', 'About $136.54 billion')], src='Source: PIB, 27 Jan 2026 · Univest · Photo: Pexels')},
  sect(2, 'Point number two, Indian exporters को क्या मिला?', 'Point number two, Indian exporters ko kya mila?', 'Win for *exporters*'),
  {'tts': 'Government के factsheet के हिसाब से, India से Europe जाने वाले ninety point seven percent सामान पर duty, deal लागू होते ही zero। कपड़ों पर अभी twelve percent तक duty है, leather और जूतों पर seventeen percent तक, seafood पर twenty six percent तक। ये सब zero की तरफ़। जैसे दुकान का किराया हट जाए, तो वही माल सस्ता बिकेगा।',
   'roman': 'Government ke factsheet ke hisaab se, India se Europe jaane waale ninety point seven percent saamaan par duty, deal laagu hote hi zero. Kapdon par abhi twelve percent tak duty hai, leather aur jooton par seventeen percent tak, seafood par twenty six percent tak. Ye sab zero ki taraf. Jaise dukaan ka kiraaya hat jaaye, to wahi maal sasta bikega.',
   'scene': ph('p5894255', 'Zero duty in *Europe*', 2, [top('Indian exports with zero duty from day one', '90.7%', 'green', 'ninety point'),
             lft('Textiles: duty up to', '12% → 0', 'gold', 'twelve percent'), rgt('Leather, footwear: up to', '17% → 0', 'gold', 'seventeen percent', 'Seafood: up to 26%')])},
  {'tts': 'इसीलिए market में textile, leather, seafood, chemicals और engineering वाले exporters की चर्चा है। पर याद रखो, चर्चा होना और profit होना, दोनों अलग बातें हैं।',
   'roman': 'Isiliye market mein textile, leather, seafood, chemicals aur engineering waale exporters ki charcha hai. Par yaad rakho, charcha hona aur profit hona, dono alag baatein hain.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p799091', 'title': 'Sectors *in focus*', 'cy': 680, 'h': 400, 'step': '2/5', 'section': SEC,
             'stats': [top('Exporters in the news', 'Textile · Leather · Seafood', 'gold', 'textile'),
                       mid('Talk ≠ profit', 'News only, not a tip', 'red', 'charcha hona')],
             'src': 'Source: Upstox (17 Dec 2026) · Photo: Pexels'}},
  sect(3, 'Point number three, Europe को क्या मिला?', 'Point number three, Europe ko kya mila?', 'What *Europe* gets'),
  {'tts': 'India भी duty घटाएगा। European cars पर duty, one hundred ten percent से धीरे-धीरे ten percent तक, वो भी quota के साथ। Wine पर one fifty percent से twenty से thirty percent। तो premium cars बनाने वाली Indian companies के लिए competition बढ़ सकता है। January में जब deal announce हुई थी, तब auto stocks गिरे थे। और हाँ, dairy और sensitive farm products इस deal से बाहर रखे गए हैं।',
   'roman': 'India bhi duty ghataayega. European cars par duty, one hundred ten percent se dheere-dheere ten percent tak, wo bhi quota ke saath. Wine par one fifty percent se twenty se thirty percent. To premium cars banaane waali Indian companies ke liye competition badh sakta hai. January mein jab deal announce hui thi, tab auto stocks gire the. Aur haan, dairy aur sensitive farm products is deal se baahar rakhe gaye hain.',
   'scene': ph('p210019', 'Cheaper *European cars*', 3, [dict(top('Car import duty, step by step', '110% → 10%', 'red', 'one hundred ten', 'With a quota'), x=285, w=480),
             dict(top('Wine duty', '150% → 20-30%', 'gold', 'wine par'), x=795, w=480),
             mid('Kept out of the deal', 'Dairy + sensitive farm items', 'green', 'dairy')], src='Source: Univest · PIB · Photo: Pexels')},
  sect(4, 'Point number four, IT और jobs वालों के लिए।', 'Point number four, IT aur jobs waalon ke liye.', 'IT, jobs and *visas*'),
  {'tts': 'Europe ने IT जैसी one hundred forty four services में रास्ता खोला है। Professionals के short-term काम के rules आसान होंगे। पर ध्यान दो, ये automatic work visa नहीं है। अगर कोई बोले, deal हो गई, अब Europe का visa पक्का, तो वो गलत है।',
   'roman': 'Europe ne IT jaisi one hundred forty four services mein raasta khola hai. Professionals ke short-term kaam ke rules aasaan honge. Par dhyaan do, ye automatic work visa nahi hai. Agar koi bole, deal ho gayi, ab Europe ka visa pakka, to wo galat hai.',
   'scene': ph('p7873553', 'Services: *door opens*', 4, [top('Services opened by the EU', '144 sub-sectors', 'green', 'one hundred forty'),
             mid('But remember', 'No automatic work visa', 'red', 'automatic work')], src='Source: PIB factsheet · JM Financial (17 Dec 2026) · Photo: Pexels')},
  sect(5, 'Point number five, फ़ायदा कब से?', 'Point number five, faayda kab se?', 'When does it *start?*'),
  {'tts': 'सबसे ज़रूरी बात। Duty अभी नहीं घटी है। Deal पहले European Parliament से पास होगी, फिर ratify होगी, और लागू होने की date अभी तय नहीं है। Duty cuts उसी दिन से शुरू होंगे।',
   'roman': 'Sabse zaroori baat. Duty abhi nahi ghati hai. Deal pehle European Parliament se paas hogi, phir ratify hogi, aur laagu hone ki date abhi tay nahi hai. Duty cuts usi din se shuru honge.',
   'scene': ph('p41450034', 'Duty cut *not yet*', 5, [top('Next step', 'European Parliament + ratification', 'gold', 'european parliament'),
             mid('Start date', 'Not fixed yet', 'red', 'date abhi')], src=UNI)},
  {'tts': 'अब Nifty का असली chart देखो, sixteen से twenty one December तक। Deal वाले दिन Nifty zero point nine percent गिरा था, पर वजह crude oil और global tech stocks थे, deal नहीं। Monday को Nifty twenty five thousand five hundred sixty two पर बंद हुआ। मतलब, deal का असर एक दिन में नहीं, धीरे-धीरे companies की कमाई में दिखेगा।',
   'roman': 'Ab Nifty ka asli chart dekho, sixteen se twenty one December tak. Deal waale din Nifty zero point nine percent gira tha, par wajah crude oil aur global tech stocks the, deal nahi. Monday ko Nifty twenty five thousand five hundred sixty two par band hua. Matlab, deal ka asar ek din mein nahi, dheere-dheere companies ki kamaai mein dikhega.',
   'scene': {'type': 'tcandle', 'title': 'Nifty 50 · *daily candles*', 'at': 'asli chart', 'label': 'Nifty 50 close · 21 Dec', 'dec': 2, 'change': '−166.00 (−0.65%)', 'step': '5/5', 'section': SEC,
             'candles': [{'l': '16 Dec', 'o': 25791.15, 'h': 25880.40, 'l2': 25637.00, 'c': 25666.70},
                         {'l': '17 Dec', 'o': 25596.20, 'h': 25679.65, 'l2': 25455.90, 'c': 25660.25},
                         {'l': '18 Dec', 'o': 25709.60, 'h': 25819.60, 'l2': 25543.30, 'c': 25728.55},
                         {'l': '21 Dec', 'o': 25730.15, 'h': 25761.15, 'l2': 25532.85, 'c': 25562.55}],
             'src': 'Source: NSE daily data via 5paisa, Ansaar · Univest (16 Dec 2026)'}},
  {'tts': 'तो headline देखकर किसी stock के पीछे मत भागो। पहले देखो, company की Europe में sale कितनी है, और deal लागू कब होगी। ये सिर्फ़ information है, कोई advice नहीं। Comment में बताओ, आपको सबसे पहले क्या सस्ता चाहिए, European car या कुछ और?',
   'roman': 'To headline dekhkar kisi stock ke peechhe mat bhaago. Pehle dekho, company ki Europe mein sale kitni hai, aur deal laagu kab hogi. Ye sirf information hai, koi advice nahi. Comment mein bataao, aapko sabse pehle kya sasta chahiye, European car ya kuch aur?',
   'scene': {'type': 'vcta', 'lines': [{'text': "Don't chase *headlines*", 'y': 480, 'at': 'headline', 'size': 76, 'hi': 'amber'},
                                     {'text': 'Check Europe sales + start date', 'y': 640, 'at': 'pehle dekho', 'size': 58},
                                     {'text': 'What should get *cheaper?*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
