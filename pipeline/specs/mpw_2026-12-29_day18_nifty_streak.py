# DAY 18 — Nifty ka 10 saal ka winning streak tootega? + aaj Sensex kyun gira (29 Dec 2026) — v5 style, real photos (Pexels), real candles. No advice.
# Facts (pages opened 29 Dec 2026):
# - Yearly closes (last close of December) Nifty 50 ^NSEI via Yahoo Finance monthly chart: 2015 7,946.35 · 2016 8,185.80 · 2017 10,530.70 · 2018 10,862.55 ·
#   2019 12,168.45 · 2020 13,981.75 · 2021 17,354.05 · 2022 18,105.30 · 2023 21,731.40 · 2024 23,644.80 · 2025 26,129.60 -> 10 straight up years 2016-2025.
#   Siasat (27 Dec 2026): "For 10 years in a row, the Nifty 50 ended December higher..."; "first losing year since 2015"; record close 26,328.55 on 2 January 2026;
#   low close 22,231.80 on 8 October; FPIs pulled out more than Rs 1.1 lakh crore in March; record FPI buying more than Rs 1.5 lakh crore in November;
#   Brent past USD 110 in March after strikes on Iran began 28 Feb; rupee past 96 per dollar in May (record low); Fed hike 16 Sep, RBI hikes 7 Oct and 4 Dec.
# - CLOSE (DSIJ 4 PM, Upstox): Sensex 82,181.98 (-337.10, -0.41%); Nifty 25,274.85 (-115.80, -0.46%); PSU Bank -1.48%; BEL -3.33%. Yahoo ^BSESN close (81,931.77) was stale -> not used.
# - Today 29 Dec: Nifty/Sensex daily OHLC via Yahoo Finance (^NSEI, ^BSESN); Business Standard live blog (3:10 PM): last monthly-expiry context,
#   losers Tata Consumer, BEL, Asian Paints; PSU Bank, Realty, IT fell most; Auto rose.
#   Sunday Guardian (12:21 PM): final monthly F&O expiry of 2026; Brent +1.3% to $91.4 as attacks on shipping near Strait of Hormuz continued (UKMTO: two tankers struck near Oman Monday);
#   rupee 93.63 per dollar; Wall Street ended lower amid uncertainty after military strikes on Cuba (Dow -0.11%, S&P 500 -0.16%, Nasdaq -0.38%).
#   FinanceFeeds (updated 28 Dec): US military struck a shipyard in the Port of Havana early Monday 28 Dec, "limited operation".
#   HDFC Sky (29 Dec 10:27 AM): FPIs net bought Rs 1,298 crore on Monday 28 Dec (provisional).
# Photos (Pexels free licence): 39368611 (red chart), 41450034 (ticker), 799091 (ship), 4386370 (dollars), 7873553 (phone stocks), 14907338 (coins+notes), 41449998 (screen).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
YAH = 'Source: NSE data via Yahoo Finance · Sensex close: DSIJ (29 Dec 2026)'
# ---- today's close (filled from closing data) ----
N_CLOSE = '25,274.85'; N_CHG = '−115.80 (−0.46%)'; S_CLOSE = '82,181.98'; S_CHG = '−337.10 (−0.41%)'
SPEC = {'slug': 'mpw_2026-12-29_day18_nifty_streak', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p39368611.jpg', 'p41450034.jpg', 'p799091.jpg', 'p4386370.jpg', 'p7873553.jpg', 'p14907338.jpg', 'p41449998.jpg'],
 'keywords': ['nifty', 'sensex', 'record', 'crude', 'cuba', 'expiry', 'rupee', 'fpi', 'twenty twenty six', 'streak'],
 'ticker': [{'t': 'Nifty 50 29 Dec', 'v': N_CLOSE + ' (' + N_CHG + ')', 'up': False}, {'t': 'Sensex 29 Dec', 'v': S_CLOSE + ' (' + S_CHG + ')', 'up': False},
            {'t': 'Nifty end-2025', 'v': '26,129.60', 'up': True}, {'t': 'Nifty 2026 so far', 'v': '−3.3%', 'up': False},
            {'t': 'Brent crude 29 Dec', 'v': '$91.4', 'up': False}, {'t': 'Rupee 29 Dec', 'v': '₹93.63 per $', 'up': False}],
 'beats': [
  {'tts': 'दस साल से एक record चल रहा है, हर साल Nifty पिछले साल से ऊपर बंद हुआ। पर twenty twenty six में ये record टूट सकता है! आज भी Sensex three hundred thirty seven points गिरा, और साल ख़त्म होने में सिर्फ़ दो दिन की trading बची है। Five बातें, आख़िर तक सुनो।',
   'roman': 'Das saal se ek record chal raha hai, har saal Nifty pichhle saal se upar band hua. Par twenty twenty six mein ye record toot sakta hai! Aaj bhi Sensex three hundred thirty seven points gira, aur saal khatam hone mein sirf do din ki trading bachi hai. Five baatein, aakhir tak suno.',
   'scene': {'type': 'tphoto', 'img': 'p39368611', 'fy': 0.5, 'title': "Nifty's *10-year record* in danger", 'sub': 'Tuesday, 29 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Up years in a row', 'text': '10 (2016–2025)', 'col': 'green', 'at': 'das saal', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Sensex today', 'text': S_CHG, 'col': 'red', 'at': 'aaj bhi sensex', 'y': 1190, 'w': 480, 'x': 795}],
             'src': YAH + ' · Siasat (27 Dec 2026) · Photo: Pexels'}},
  sect(1, 'Point number one, ये दस साल का record है क्या?', 'Point number one, ye das saal ka record hai kya?', 'The *10-year* record'),
  {'tts': 'Twenty fifteen के बाद, हर साल Nifty ऊपर बंद हुआ। Twenty seventeen में लगभग twenty nine percent, twenty twenty one में twenty four percent। दस साल में Nifty लगभग eight thousand से twenty six thousand तक पहुँच गया। पर देखो, twenty twenty six का bar अभी लाल है।',
   'roman': 'Twenty fifteen ke baad, har saal Nifty upar band hua. Twenty seventeen mein lagbhag twenty nine percent, twenty twenty one mein twenty four percent. Das saal mein Nifty lagbhag eight thousand se twenty six thousand tak pahunch gaya. Par dekho, twenty twenty six ka bar abhi laal hai.',
   'scene': {'type': 'tbars', 'title': 'Nifty 50: *yearly change* (%)', 'at': 'twenty fifteen ke baad', 'per': 0.32, 'scale': 11, 'mid': 1000, 'monthY': 1235,
             'posLabel': 'Year up', 'negLabel': 'Year down',
             'data': [{'m': '2016', 'm2': '+3%', 'pos': 3.01332944167505, 'neg': 0}, {'m': '2017', 'm2': '+29%', 'pos': 28.645953316403137, 'neg': 0}, {'m': '2018', 'm2': '+3%', 'pos': 3.1512587313302864, 'neg': 0}, {'m': '2019', 'm2': '+12%', 'pos': 12.022042836217572, 'neg': 0}, {'m': '2020', 'm2': '+15%', 'pos': 14.90164955752553, 'neg': 0}, {'m': '2021', 'm2': '+24%', 'pos': 24.11930395873192, 'neg': 0}, {'m': '2022', 'm2': '+4%', 'pos': 4.328960480003197, 'neg': 0}, {'m': '2023', 'm2': '+20%', 'pos': 20.02783413093152, 'neg': 0}, {'m': '2024', 'm2': '+9%', 'pos': 8.804772615806433, 'neg': 0}, {'m': '2025', 'm2': '+11%', 'pos': 10.50885922496505, 'neg': 0}, {'m': '2026', 'm2': '−3%', 'pos': 0, 'neg': 3.271192908246201}], 'src': 'Source: NSE data via Yahoo Finance (last close of each December) · 2026 = till 29 Dec'}},
  sect(2, 'Point number two, twenty twenty six में Nifty अभी कहाँ है?', 'Point number two, twenty twenty six mein Nifty abhi kahaan hai?', '2026: where is *Nifty* now?'),
  {'tts': 'पिछले साल के आख़िर में Nifty twenty six thousand one hundred twenty nine पर था। आज twenty five thousand two hundred seventy five पर बंद हुआ, यानी इस साल अब तक लगभग three point three percent नीचे। मज़े की बात, दो January को ही Nifty ने record close बनाया था, twenty six thousand three hundred twenty eight। और आठ October को साल का low, twenty two thousand two hundred thirty one।',
   'roman': 'Pichhle saal ke aakhir mein Nifty twenty six thousand one hundred twenty nine par tha. Aaj twenty five thousand two hundred seventy five par band hua, yaani is saal ab tak lagbhag three point three percent neeche. Maze ki baat, do January ko hi Nifty ne record close banaya tha, twenty six thousand three hundred twenty eight. Aur aath October ko saal ka low, twenty two thousand two hundred thirty one.',
   'scene': ph('p41450034', '2026: *down so far*', 2, [top('Nifty end-2025 → today', '26,129.60 → ' + N_CLOSE, 'red', 'aaj', '2026 so far: −3.3%'),
             lft('Record close, 2 January', '26,328.55', 'green', 'record close'), rgt('Low close, 8 October', '22,231.80', 'red', 'saal ka low')],
             src='Source: Yahoo Finance (NSE data), Siasat (27 Dec 2026) · Photo: Pexels')},
  sect(3, 'Point number three, आज market क्यों गिरा?', 'Point number three, aaj market kyun gira?', 'Why did it fall *today?*'),
  {'tts': 'पहले Nifty का असली chart देखो। सुबह थोड़ा ऊपर गया, पर दोपहर में फिसल गया, और फिर लाल candle। Sensex three hundred thirty seven points गिरकर eighty two thousand one hundred eighty two पर बंद हुआ।',
   'roman': 'Pehle Nifty ka asli chart dekho. Subah thoda upar gaya, par dopahar mein phisal gaya, aur phir laal candle. Sensex three hundred thirty seven points girkar eighty two thousand one hundred eighty two par band hua.',
   'scene': {'type': 'tcandle', 'title': 'Nifty 50 · *daily candles*', 'at': 'asli chart', 'label': 'Nifty 50 close · 29 Dec', 'dec': 2, 'change': N_CHG, 'step': '3/5', 'section': SEC,
             'candles': [{'l': '21 Dec', 'o': 25730.15, 'h': 25761.15, 'l2': 25532.85, 'c': 25562.55}, {'l': '22 Dec', 'o': 25570.9, 'h': 25609.55, 'l2': 25247.85, 'c': 25465.2}, {'l': '23 Dec', 'o': 25409.6, 'h': 25526.0, 'l2': 25312.4, 'c': 25526.0}, {'l': '24 Dec', 'o': 25490.45, 'h': 25496.25, 'l2': 25253.0, 'c': 25280.4}, {'l': '28 Dec', 'o': 25280.8, 'h': 25390.65, 'l2': 25163.55, 'c': 25390.65}, {'l': '29 Dec', 'o': 25401.3, 'h': 25428.95, 'l2': 25141.8, 'c': 25274.85}], 'src': YAH}},
  {'tts': 'वजह? आज इस साल का आख़िरी monthly F&O expiry था, यानी futures और options के सौदों के हिसाब का दिन, तो उतार-चढ़ाव ज़्यादा। ऊपर से crude oil, Brent, ninety one dollar के पार, क्योंकि Strait of Hormuz के पास tankers पर हमले जारी हैं। India ज़्यादातर तेल बाहर से खरीदता है, तो महंगा तेल मतलब बड़ा bill।',
   'roman': 'Wajah? Aaj is saal ka aakhiri monthly F&O expiry tha, yaani futures aur options ke saudon ke hisaab ka din, to utaar-chadhaav zyaada. Upar se crude oil, Brent, ninety one dollar ke paar, kyunki Strait of Hormuz ke paas tankers par hamle jaari hain. India zyaadatar tel baahar se khareedta hai, to mehnga tel matlab bada bill.',
   'scene': ph('p799091', 'Expiry day + *costly oil*', 3, [top('Today', 'Last monthly F&O expiry of 2026', 'gold', 'aakhiri monthly'),
             mid('Brent crude, 29 Dec', '$91.4 a barrel (+1.3%)', 'red', 'ninety one dollar', 'Attacks on tankers near the Strait of Hormuz')],
             src='Source: Sunday Guardian (29 Dec 2026), UKMTO · Photo: Pexels')},
  {'tts': 'और America ने Monday को Cuba के Havana port में एक shipyard पर strike की। इस डर से Wall Street भी नीचे बंद हुआ। Rupee भी कमज़ोर रहा, लगभग ninety three point six rupaye per dollar। आज PSU bank shares सबसे ज़्यादा गिरे, और BEL का share three percent से ज़्यादा टूटा।',
   'roman': 'Aur America ne Monday ko Cuba ke Havana port mein ek shipyard par strike ki. Is darr se Wall Street bhi neeche band hua. Rupee bhi kamzor raha, lagbhag ninety three point six rupaye per dollar. Aaj PSU bank shares sabse zyaada gire, aur BEL ka share three percent se zyaada toota.',
   'scene': ph('p4386370', 'Global *fear* + weak rupee', 3, [top('Monday, 28 December', 'US strike on a Havana port shipyard', 'red', 'cuba', 'Wall Street ended lower'),
             lft('Rupee, 29 Dec', '₹93.63 per $', 'red', 'ninety three point six'), rgt('Fell most today', 'PSU Bank −1.5% · BEL −3.3%', 'red', 'psu bank')],
             src='Source: FinanceFeeds (28 Dec), Sunday Guardian, DSIJ (29 Dec 2026) · Photo: Pexels')},
  sect(4, 'Point number four, पूरा साल इतना भारी क्यों रहा?', 'Point number four, poora saal itna bhaari kyun raha?', 'Why 2026 was *tough*'),
  {'tts': 'March में Iran पर हमलों के बाद crude one hundred ten dollar के पार गया, और foreign investors ने उसी महीने one lakh crore rupaye से ज़्यादा निकाले। May में rupee ninety six के पार, record low। फिर America के Fed और हमारे RBI, दोनों ने interest rate बढ़ाया। November में foreign investors ने record one point five lakh crore डाले, पर पूरी भरपाई नहीं हुई।',
   'roman': 'March mein Iran par hamlon ke baad crude one hundred ten dollar ke paar gaya, aur foreign investors ne usi mahine one lakh crore rupaye se zyaada nikaale. May mein rupee ninety six ke paar, record low. Phir America ke Fed aur hamaare RBI, dono ne interest rate badhaaya. November mein foreign investors ne record one point five lakh crore daale, par poori bharpaai nahi hui.',
   'scene': ph('p7873553', 'A year of *shocks*', 4, [top('March', 'Crude above $110 · FPIs sold ₹1.1 lakh crore+', 'red', 'march'),
             lft('May', 'Rupee past 96 per $', 'red', 'may mein'), rgt('November', 'Record FPI buying ₹1.5 lakh crore+', 'green', 'november')],
             src='Source: Siasat (27 Dec 2026) · Photo: Pexels')},
  sect(5, 'Point number five, record बचाने के लिए कितना चाहिए?', 'Point number five, record bachaane ke liye kitna chahiye?', 'What saves the *record?*'),
  {'tts': 'Record बचाने के लिए Nifty को twenty six thousand one hundred twenty nine से ऊपर बंद होना होगा। और बचे हैं सिर्फ़ दो दिन, Wednesday तीस December और Thursday इकतीस December। मतलब लगभग three point four percent की तेज़ी, यानी eight hundred fifty से ज़्यादा points। हम कोई prediction नहीं करते, बस हिसाब बता रहे हैं।',
   'roman': 'Record bachaane ke liye Nifty ko twenty six thousand one hundred twenty nine se upar band hona hoga. Aur bache hain sirf do din, Wednesday tees December aur Thursday iktees December. Matlab lagbhag three point four percent ki tezi, yaani eight hundred fifty se zyaada points. Hum koi prediction nahi karte, bas hisaab bata rahe hain.',
   'scene': ph('p41449998', 'The *maths* for 2 days', 5, [top('Nifty must close above', '26,129.60', 'gold', 'upar band'),
             lft('Days left', 'Wed 30 + Thu 31 Dec', 'gold', 'do din'), rgt('Rise needed from today', '+3.4% (855 points)', 'red', 'tezi')],
             src='Source: our calculation from NSE data via Yahoo Finance · Not a prediction · Photo: Pexels')},
  {'tts': 'तो याद रखो, एक साल लाल होने से दस साल की कहानी ख़त्म नहीं होती, पर पुराना return आगे की guarantee भी नहीं है। ये सिर्फ़ information है, कोई advice नहीं। Comment करो, Nifty record बचा पाएगा, yes या no?',
   'roman': 'To yaad rakho, ek saal laal hone se das saal ki kahaani khatam nahi hoti, par puraana return aage ki guarantee bhi nahi hai. Ye sirf information hai, koi advice nahi. Comment karo, Nifty record bacha paayega, yes ya no?',
   'scene': {'type': 'vcta', 'lines': [{'text': 'One red year ≠ *end of the story*', 'y': 480, 'at': 'ek saal', 'size': 66, 'hi': 'amber'},
                                     {'text': 'Past returns are no guarantee', 'y': 640, 'at': 'guarantee', 'size': 54},
                                     {'text': 'Record saved? *Yes or No?*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
