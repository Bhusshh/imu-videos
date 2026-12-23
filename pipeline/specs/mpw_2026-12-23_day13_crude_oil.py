# DAY 13 — Crude oil $93 ke paar: Sensex, rupee aur aapke investments par 5 asar (23 Dec 2026) — v5 style, real photos (Pexels), real candles. No advice.
# Facts (pages opened 23 Dec 2026):
# - ETV Bharat/PTI 22 Dec: Sensex -446.26 (0.54%) to 82,831.56, intraday low 82,152.71 (down 1,125.11); Nifty -97.35 (0.38%) to 25,465.20;
#   21 Dec Sensex -376.58 to 83,277.82, Nifty -166 to 25,562.55; reason "rising crude oil prices, which remained above the USD 90 per barrel level".
# - Open Magazine 23 Dec (Reuters, Business Standard): Brent +3.6% Tuesday, settled $93.90; after "attacks on energy infrastructure and commercial shipping
#   in the Middle East, including incidents involving tankers around the Strait of Hormuz"; India crude import dependence 88.7% in 2025-26;
#   rupee closed 92.79/$ on 22 Dec (prev 92.38), weakest close since 4 Dec; "petrol and diesel prices do not automatically rise every time ... crude becomes more expensive".
# - Tapetide FII/DII Dec 2026 (provisional NSE): 21 Dec FII -9,429.67 cr, DII +7,654.64 cr; 22 Dec FII -2,534.31 cr, DII +3,331.44 cr.
# - Nifty 50 OHLC 17-22 Dec: EquityPandit historical data (22 Dec open matches Anand Rathi, high matches Angel One, close matches HDFC Sky).
# - Lapaas Voice 22 Dec: paints (resins, solvents, packaging crude-linked), tyres (synthetic rubber, carbon black), airlines (ATF) — cost exposure;
#   "No specific stock move is attributed solely to crude prices."
# - Angel One 22 Dec: Asian Paints top Nifty loser -2.55%; Nifty Media -2.40%; Nifty Pharma +0.75%.
# - HDFC Sky 23 Dec: US PCE inflation data at 7 pm IST Wednesday 23 Dec.
# Photos (Pexels free licence): 1716008 (oil rig), 799091 (ship), 4386370 (dollars), 41450034 (ticker), 247763 (industrial plant),
#   2382848 (aircraft), 2479433 (fuel station), 3855962 (refinery, poster).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
SPEC = {'slug': 'mpw_2026-12-23_day13_crude_oil', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p1716008.jpg', 'p799091.jpg', 'p4386370.jpg', 'p41450034.jpg', 'p247763.jpg', 'p2382848.jpg', 'p2479433.jpg'],
 'keywords': ['crude', 'oil', 'sensex', 'nifty', 'rupee', 'dollar', 'fii', 'petrol', 'paint', 'tyre'],
 'ticker': [{'t': 'Brent crude 22 Dec', 'v': '$93.90 (+3.6%)', 'up': True}, {'t': 'Sensex 22 Dec', 'v': '82,831.56 (−0.54%)', 'up': False},
            {'t': 'Nifty 50 22 Dec', 'v': '25,465.20 (−0.38%)', 'up': False}, {'t': 'USD/INR 22 Dec', 'v': '92.79', 'up': False},
            {'t': 'FII net 22 Dec', 'v': '−₹2,534 cr', 'up': False}],
 'beats': [
  {'tts': 'Crude oil फिर से ninety three dollar के पार! और Sensex दो दिन में eight hundred twenty three points नीचे। Tuesday को तो एक वक़्त eleven hundred points तक गिर गया था। आपके investments पर इसका क्या असर? Five बातें, आसान भाषा में।',
   'roman': 'Crude oil phir se ninety three dollar ke paar! Aur Sensex do din mein eight hundred twenty three points neeche. Tuesday ko to ek waqt eleven hundred points tak gir gaya tha. Aapke investments par iska kya asar? Five baatein, aasaan bhasha mein.',
   'scene': {'type': 'tphoto', 'img': 'p1716008', 'fy': 0.35, 'title': 'Crude oil above *$93*', 'sub': 'Brent, Tuesday 22 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Sensex in 2 days', 'text': '−823 points', 'col': 'red', 'at': 'sensex do din', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Tuesday intraday fall', 'text': '−1,125 points', 'col': 'red', 'at': 'eleven hundred', 'y': 1190, 'w': 480, 'x': 795}],
             'src': 'Source: PTI via ETV Bharat (22 Dec 2026) · Reuters via Open Magazine · Photo: Pexels'}},
  sect(1, 'Point number one, crude oil अचानक महंगा क्यों हुआ?', 'Point number one, crude oil achaanak mehenga kyun hua?', 'Why is oil *costlier?*'),
  {'tts': 'Crude oil मतलब कच्चा तेल, जिससे petrol, diesel और बहुत सारी चीज़ें बनती हैं। Tuesday को Brent crude three point six percent उछलकर ninety three point nine dollar पर बंद हुआ। वजह, Middle East में तेल के ठिकानों और ships पर हमले, खासकर Strait of Hormuz के पास, वो पतला समुद्री रास्ता जहाँ से tankers तेल लेकर निकलते हैं।',
   'roman': 'Crude oil matlab kachcha tel, jisse petrol, diesel aur bahut saari cheezein banti hain. Tuesday ko Brent crude three point six percent uchhalkar ninety three point nine dollar par band hua. Wajah, Middle East mein tel ke thikaanon aur ships par hamle, khaaskar Strait of Hormuz ke paas, wo patla samudri raasta jahaan se tankers tel lekar nikalte hain.',
   'scene': ph('p799091', 'Tension at *sea*', 1, [top('Brent crude, Tuesday close', '$93.90 (+3.6%)', 'red', 'three point six'),
             mid('Reason', 'Attacks near Strait of Hormuz', 'gold', 'hamle', 'Energy sites + ships in the Middle East')], src='Source: Reuters via Open Magazine (23 Dec 2026) · Photo: Pexels')},
  sect(2, 'Point number two, India को इतना फ़र्क क्यों पड़ता है?', 'Point number two, India ko itna fark kyun padta hai?', 'Why India *feels it*'),
  {'tts': 'क्योंकि India अपनी ज़रूरत का eighty eight point seven percent crude बाहर से खरीदता है। सोचो, घर के दस में से नौ राशन के डिब्बे बाहर से आते हों, और दाम बढ़ जाएँ। तेल dollar में खरीदा जाता है, तो ज़्यादा dollar चाहिए, और rupee कमज़ोर होता है। Tuesday को rupee ninety two point seven nine पर बंद हुआ, December four के बाद सबसे कमज़ोर।',
   'roman': 'Kyunki India apni zaroorat ka eighty eight point seven percent crude baahar se khareedta hai. Socho, ghar ke das mein se nau raashan ke dibbe baahar se aate hon, aur daam badh jaayein. Tel dollar mein khareeda jaata hai, to zyaada dollar chahiye, aur rupee kamzor hota hai. Tuesday ko rupee ninety two point seven nine par band hua, December four ke baad sabse kamzor.',
   'scene': ph('p4386370', 'Oil is paid in *dollars*', 2, [top('Crude India imports (2025-26)', '88.7%', 'gold', 'eighty eight'),
             mid('Rupee close, 22 Dec', '₹92.79 per $', 'red', 'ninety two point', 'Weakest close since 4 December')], src='Source: Govt data in Parliament, Business Standard via Open Magazine · Photo: Pexels')},
  sect(3, 'Point number three, stock market पर असर।', 'Point number three, stock market par asar.', 'Hit to the *market*'),
  {'tts': 'अब Nifty का असली chart देखो, seventeen से twenty two December तक। लगातार दो लाल candles। Tuesday को Nifty twenty five thousand four hundred sixty five पर बंद हुआ।',
   'roman': 'Ab Nifty ka asli chart dekho, seventeen se twenty two December tak. Lagaataar do laal candles. Tuesday ko Nifty twenty five thousand four hundred sixty five par band hua.',
   'scene': {'type': 'tcandle', 'title': 'Nifty 50 · *daily candles*', 'at': 'asli chart', 'label': 'Nifty 50 close · 22 Dec', 'dec': 2, 'change': '−97.35 (−0.38%)', 'step': '3/5', 'section': SEC,
             'candles': [{'l': '17 Dec', 'o': 25596.20, 'h': 25679.65, 'l2': 25455.90, 'c': 25660.25},
                         {'l': '18 Dec', 'o': 25709.60, 'h': 25819.60, 'l2': 25543.30, 'c': 25728.55},
                         {'l': '21 Dec', 'o': 25730.15, 'h': 25761.15, 'l2': 25532.85, 'c': 25562.55},
                         {'l': '22 Dec', 'o': 25570.90, 'h': 25609.55, 'l2': 25247.85, 'c': 25465.20}],
             'src': 'Source: NSE daily data via EquityPandit, HDFC Sky (22 Dec 2026)'}},
  {'tts': 'और foreign investors, यानी FII, बेच रहे हैं। Monday को nine thousand four hundred thirty crore rupees के shares बेचे, Tuesday को two thousand five hundred thirty four crore। पर Indian funds, यानी DII, ने दोनों दिन खरीदारी की, Monday को seven thousand six hundred fifty five crore की।',
   'roman': 'Aur foreign investors, yaani FII, bech rahe hain. Monday ko nine thousand four hundred thirty crore rupees ke shares beche, Tuesday ko two thousand five hundred thirty four crore. Par Indian funds, yaani DII, ne dono din khareedaari ki, Monday ko seven thousand six hundred fifty five crore ki.',
   'scene': ph('p41450034', 'Who sold, *who bought*', 3, [dict(lft('FII net, Monday 21 Dec', '−₹9,430 cr', 'red', 'nine thousand'), y=1040),
             dict(rgt('FII net, Tuesday 22 Dec', '−₹2,534 cr', 'red', 'two thousand five'), y=1040),
             mid('DII net, Monday 21 Dec', '+₹7,655 cr', 'green', 'seven thousand', 'Tuesday: +₹3,331 cr')],
             src='Source: NSE provisional data via Tapetide · Photo: Pexels')},
  sect(4, 'Point number four, किन sectors पर नज़र रहती है?', 'Point number four, kin sectors par nazar rehti hai?', 'Sectors that *feel oil*'),
  {'tts': 'जिनका कच्चा माल तेल से जुड़ा है। Paint companies के solvents और resins, tyre companies का synthetic rubber और carbon black, और airlines का jet fuel। Tuesday को Nifty का सबसे बड़ा loser Asian Paints था, minus two point five five percent। पर याद रखो, हर गिरावट सिर्फ़ crude की वजह से नहीं होती।',
   'roman': 'Jinka kachcha maal tel se juda hai. Paint companies ke solvents aur resins, tyre companies ka synthetic rubber aur carbon black, aur airlines ka jet fuel. Tuesday ko Nifty ka sabse bada loser Asian Paints tha, minus two point five five percent. Par yaad rakho, har giraawat sirf crude ki wajah se nahi hoti.',
   'scene': ph('p247763', 'Oil-linked *costs*', 4, [dict(lft('Paints', 'Solvents, resins', 'gold', 'paint companies'), y=1040),
             dict(rgt('Tyres', 'Rubber, carbon black', 'gold', 'tyre companies'), y=1040),
             mid('Nifty top loser, Tuesday', 'Asian Paints −2.55%', 'red', 'sabse bada loser', 'Not only because of crude')],
             src='Source: Lapaas Voice, Angel One (22 Dec 2026) · Photo: Pexels')},
  {'tts': 'Airlines के लिए fuel सबसे बड़े खर्चों में से एक है। और उसी दिन pharma index हरे में बंद हुआ, जबकि media index two point four percent गिरा। मतलब हर sector पर असर एक जैसा नहीं होता।',
   'roman': 'Airlines ke liye fuel sabse bade kharchon mein se ek hai. Aur usi din pharma index hare mein band hua, jabki media index two point four percent gira. Matlab har sector par asar ek jaisa nahi hota.',
   'scene': ph('p2382848', 'Not every sector *falls*', 4, [top('Airlines', 'Jet fuel = big cost', 'gold', 'airlines'),
             lft('Nifty Pharma, Tuesday', '+0.75%', 'green', 'pharma'), rgt('Nifty Media, Tuesday', '−2.40%', 'red', 'media index')],
             src='Source: Angel One (22 Dec 2026) · Lapaas Voice · Photo: Pexels')},
  sect(5, 'Point number five, petrol pump और आगे क्या?', 'Point number five, petrol pump aur aage kya?', 'Petrol pump + *what next*'),
  {'tts': 'Crude महंगा होते ही petrol diesel के दाम automatically नहीं बढ़ते। पर तेल लंबे समय तक महंगा रहे, तो import का bill और महंगाई, दोनों पर दबाव आता है। आज रात seven PM पर America का PCE inflation data आएगा, उस पर भी market की नज़र है।',
   'roman': 'Crude mehenga hote hi petrol diesel ke daam automatically nahi badhte. Par tel lambe samay tak mehenga rahe, to import ka bill aur mehngaai, dono par dabaav aata hai. Aaj raat seven PM par America ka PCE inflation data aayega, us par bhi market ki nazar hai.',
   'scene': ph('p2479433', 'Pump price: *not automatic*', 5, [top('Petrol, diesel', 'No automatic price rise', 'green', 'automatically'),
             mid('Watch tonight, 23 Dec', 'US PCE inflation data · 7 PM IST', 'gold', 'seven pm')], src='Source: Open Magazine, HDFC Sky (23 Dec 2026) · Photo: Pexels')},
  {'tts': 'तो डर के मारे कोई जल्दबाज़ी मत करो। Crude, rupee और FII, ये तीन चीज़ें साथ में देखो। ये सिर्फ़ information है, कोई advice नहीं। Comment में बताओ, crude का असर आपको सबसे पहले कहाँ दिखता है, petrol pump पर या portfolio में?',
   'roman': 'To darr ke maare koi jaldbaazi mat karo. Crude, rupee aur FII, ye teen cheezein saath mein dekho. Ye sirf information hai, koi advice nahi. Comment mein bataao, crude ka asar aapko sabse pehle kahaan dikhta hai, petrol pump par ya portfolio mein?',
   'scene': {'type': 'vcta', 'lines': [{'text': "Don't act in *panic*", 'y': 480, 'at': 'darr', 'size': 76, 'hi': 'amber'},
                                     {'text': 'Watch: crude · rupee · FII', 'y': 640, 'at': 'teen cheezein', 'size': 58},
                                     {'text': 'Petrol pump or *portfolio?*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
