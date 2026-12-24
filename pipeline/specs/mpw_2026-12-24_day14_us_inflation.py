# DAY 14 — US inflation 3.8% + Fed hike darr: Christmas se pehle Sensex kyun gira (24 Dec 2026) — v5 style, real photos (Pexels), real candles. No advice.
# Facts (pages opened 24 Dec 2026):
# - StockAnalysis (BEA "Personal Income and Outlays, November 2026", released 23 Dec): PCE 3.8% y/y Nov (Oct revised 3.9%); core PCE 3.4%, highest since Nov 2023;
#   Fed raised 0.25% to 4.00-4.25% on 9 Dec; next decision 27 Jan.
# - HDFC Sky open report 24 Dec 10:05 AM: PCE 3.8% vs 3.7% expected; CME FedWatch ~85% odds of quarter-point hike at 26-27 Jan meeting; US 10-year yield above 5.02%;
#   FPI inflows slowed to $3.6 bn in December from record $16.7 bn in November; markets shut Friday for Christmas.
# - Univest 24 Dec: NSE, BSE, MCX closed Friday 25 Dec; trading resumes Monday 28 Dec; T+1 -> 24 Dec trades settle Monday 28 Dec;
#   opened lower "on weak global cues, a stronger dollar and elevated US bond yields".
# - Nifty 50 / Sensex / Nifty IT daily OHLC: Yahoo Finance chart data (^NSEI, ^BSESN, ^CNXIT), cross-checked: 23 Dec close 25,526 / 82,965.33 (Kotak Neo, HDFC Sky),
#   23 Dec open 25,409.60 + low 25,312.40 (marketcalls), 24 Dec open 25,490.45 + high 25,496.25 (NewsDrum/PTI).
# - Close 24 Dec (Yahoo ^BSESN/^NSEI/^CNXIT/^CNXFMCG, 15:56 IST): Sensex 82,179.20 (-786.12, -0.95%) = Business Standard 'Sensex tanks 786 pts, Nifty at 25,280';
#   Nifty 25,280.40 (-245.60, -0.96%); Nifty IT 31,582.50 (-2.38%); Nifty FMCG -2.09%.
# Photos (Pexels free licence): 39368611 (red chart), 4386370 (dollars), 41450034 (ticker), 7873553 (phone stocks),
#   14907338 (coins+notes), 41449998 (screen).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
YAH = 'Source: NSE/BSE data via Yahoo Finance (24 Dec 2026)'
SPEC = {'slug': 'mpw_2026-12-24_day14_us_inflation', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p39368611.jpg', 'p4386370.jpg', 'p41450034.jpg', 'p7873553.jpg', 'p14907338.jpg', 'p41449998.jpg'],
 'keywords': ['sensex', 'nifty', 'america', 'inflation', 'fed', 'interest rate', 'dollar', 'it', 'christmas', 'fpi'],
 'ticker': [{'t': 'Sensex 24 Dec', 'v': '82,179.20 (−0.95%)', 'up': False}, {'t': 'Nifty 50 24 Dec', 'v': '25,280.40 (−0.96%)', 'up': False},
            {'t': 'Nifty IT 24 Dec', 'v': '31,582.50 (−2.38%)', 'up': False}, {'t': 'US PCE inflation Nov', 'v': '3.8%', 'up': False},
            {'t': 'US 10-year yield', 'v': 'above 5.02%', 'up': False}],
 'beats': [
  {'tts': 'America में महंगाई का नया data आया, और यहाँ Christmas से ठीक पहले Sensex seven hundred eighty six points गिर गया! IT shares तो two percent से ज़्यादा टूटे। America की महंगाई से आपके portfolio का क्या लेना-देना? Five बातें, आसान भाषा में।',
   'roman': 'America mein mehngaai ka naya data aaya, aur yahaan Christmas se theek pehle Sensex seven hundred eighty six points gir gaya! IT shares to two percent se zyaada toote. America ki mehngaai se aapke portfolio ka kya lena-dena? Five baatein, aasaan bhasha mein.',
   'scene': {'type': 'tphoto', 'img': 'p39368611', 'fy': 0.5, 'title': 'Sensex falls before *Christmas*', 'sub': 'Thursday, 24 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Sensex today', 'text': '−786 points', 'col': 'red', 'at': 'seven hundred eighty six', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Nifty IT today', 'text': '−2.38%', 'col': 'red', 'at': 'it shares', 'y': 1190, 'w': 480, 'x': 795}],
             'src': YAH + ' · Photo: Pexels'}},
  sect(1, 'Point number one, America में महंगाई कितनी है?', 'Point number one, America mein mehngaai kitni hai?', 'US inflation: *how much?*'),
  {'tts': 'America में एक महंगाई का meter है, PCE, जिसे वहाँ का central bank, Fed, सबसे ज़्यादा देखता है। Wednesday को November का data आया, three point eight percent, जबकि market three point seven का अंदाज़ा लगा रहा था। और core महंगाई, यानी खाने और fuel को छोड़कर, three point four percent, November twenty twenty three के बाद सबसे ज़्यादा।',
   'roman': 'America mein ek mehngaai ka meter hai, PCE, jise wahaan ka central bank, Fed, sabse zyaada dekhta hai. Wednesday ko November ka data aaya, three point eight percent, jabki market three point seven ka andaaza laga raha tha. Aur core mehngaai, yaani khaane aur fuel ko chhodkar, three point four percent, November twenty twenty three ke baad sabse zyaada.',
   'scene': ph('p4386370', 'US prices still *hot*', 1, [top('US PCE inflation, November', '3.8% (expected 3.7%)', 'red', 'three point eight'),
             mid('Core PCE (no food, fuel)', '3.4%', 'red', 'three point four', 'Highest since November 2023')],
             src='Source: US BEA via StockAnalysis (23 Dec 2026) · HDFC Sky · Photo: Pexels')},
  sect(2, 'Point number two, अब Fed क्या कर सकता है?', 'Point number two, ab Fed kya kar sakta hai?', 'What can the *Fed* do?'),
  {'tts': 'जब घर में खर्चा बेकाबू हो, तो budget tight किया जाता है। Fed का budget tight करना मतलब interest rate बढ़ाना। Fed ने December nine को rate बढ़ाकर four से four point two five percent किया था। अब market मान रहा है, लगभग eighty five percent chance है कि January twenty seven को Fed फिर से quarter percent बढ़ाए।',
   'roman': 'Jab ghar mein kharcha bekaaboo ho, to budget tight kiya jaata hai. Fed ka budget tight karna matlab interest rate badhaana. Fed ne December nine ko rate badhaakar four se four point two five percent kiya tha. Ab market maan raha hai, lagbhag eighty five percent chance hai ki January twenty seven ko Fed phir se quarter percent badhaaye.',
   'scene': ph('p41449998', 'More *rate hikes?*', 2, [top('Fed interest rate (since 9 Dec)', '4.00% – 4.25%', 'gold', 'four point two five'),
             mid('Odds of a hike on 27 January', 'About 85%', 'red', 'eighty five', 'Market estimate, CME FedWatch')],
             src='Source: StockAnalysis, HDFC Sky (CME FedWatch), 23-24 Dec 2026 · Photo: Pexels')},
  sect(3, 'Point number three, इससे Indian market को क्या फ़र्क?', 'Point number three, isse Indian market ko kya fark?', 'Why *India* feels it'),
  {'tts': 'America में rate बढ़ने का डर, तो वहाँ के सरकारी bond पर interest, यानी yield, five point zero two percent के पार चला गया। सोचो, घर बैठे इतना पक्का return मिले, तो बाहर के investors India में risk क्यों लें? December में foreign investors ने India में सिर्फ़ three point six billion dollar डाले, जबकि November में record sixteen point seven billion।',
   'roman': 'America mein rate badhne ka darr, to wahaan ke sarkaari bond par interest, yaani yield, five point zero two percent ke paar chala gaya. Socho, ghar baithe itna pakka return mile, to baahar ke investors India mein risk kyun lein? December mein foreign investors ne India mein sirf three point six billion dollar daale, jabki November mein record sixteen point seven billion.',
   'scene': ph('p41450034', 'Foreign money *slows*', 3, [top('US 10-year bond yield', 'Above 5.02%', 'red', 'five point zero two'),
             lft('FPI inflow, December', '$3.6 bn', 'red', 'three point six'), rgt('FPI inflow, November', '$16.7 bn (record)', 'green', 'sixteen point seven')],
             src='Source: HDFC Sky (24 Dec 2026) · Photo: Pexels')},
  sect(4, 'Point number four, आज market में क्या हुआ?', 'Point number four, aaj market mein kya hua?', "Today's *market*"),
  {'tts': 'अब Nifty का असली chart देखो। Wednesday को थोड़ी राहत मिली थी, पर आज फिर लंबी लाल candle। Nifty two hundred forty six points गिरकर twenty five thousand two hundred eighty पर बंद हुआ, लगभग one percent नीचे।',
   'roman': 'Ab Nifty ka asli chart dekho. Wednesday ko thodi raahat mili thi, par aaj phir lambi laal candle. Nifty two hundred forty six points girkar twenty five thousand two hundred eighty par band hua, lagbhag one percent neeche.',
   'scene': {'type': 'tcandle', 'title': 'Nifty 50 · *daily candles*', 'at': 'asli chart', 'label': 'Nifty 50 close · 24 Dec', 'dec': 2, 'change': '−245.60 (−0.96%)', 'step': '4/5', 'section': SEC,
             'candles': [{'l': '18 Dec', 'o': 25709.60, 'h': 25819.60, 'l2': 25543.30, 'c': 25728.55},
                         {'l': '21 Dec', 'o': 25730.15, 'h': 25761.15, 'l2': 25532.85, 'c': 25562.55},
                         {'l': '22 Dec', 'o': 25570.90, 'h': 25609.55, 'l2': 25247.85, 'c': 25465.20},
                         {'l': '23 Dec', 'o': 25409.60, 'h': 25526.00, 'l2': 25312.40, 'c': 25526.00},
                         {'l': '24 Dec', 'o': 25490.45, 'h': 25496.25, 'l2': 25253.00, 'c': 25280.40}], 'src': YAH}},
  {'tts': 'सबसे ज़्यादा मार IT shares पर पड़ी, Nifty IT index two point three eight percent गिरा, और FMCG index भी two percent से ज़्यादा नीचे। IT companies के बहुत सारे बड़े clients America में हैं, इसलिए America की ख़बर का असर इन पर जल्दी दिखता है।',
   'roman': 'Sabse zyaada maar IT shares par padi, Nifty IT index two point three eight percent gira, aur FMCG index bhi two percent se zyaada neeche. IT companies ke bahut saare bade clients America mein hain, isliye America ki khabar ka asar in par jaldi dikhta hai.',
   'scene': ph('p7873553', 'IT stocks *hit hardest*', 4, [top('Nifty IT, 24 Dec', '−2.38%', 'red', 'two point three eight'),
             mid('Nifty FMCG, 24 Dec', '−2.09%', 'red', 'fmcg index', 'Sensex close: 82,179.20 (−786 points)')], src=YAH + ' · Photo: Pexels')},
  sect(5, 'Point number five, कल market बंद, फिर आगे क्या?', 'Point number five, kal market band, phir aage kya?', 'Holiday + *what next*'),
  {'tts': 'कल, Friday twenty five December, Christmas की छुट्टी है, NSE, BSE और MCX तीनों बंद। Trading अब Monday twenty eight December को होगी। और ध्यान रहे, आज जो shares खरीदे या बेचे, उनका settlement भी Monday को होगा। आगे बड़ी date, January twenty seven, Fed का फ़ैसला।',
   'roman': 'Kal, Friday twenty five December, Christmas ki chhutti hai, NSE, BSE aur MCX teeno band. Trading ab Monday twenty eight December ko hogi. Aur dhyaan rahe, aaj jo shares khareede ya beche, unka settlement bhi Monday ko hoga. Aage badi date, January twenty seven, Fed ka faisla.',
   'scene': ph('p14907338', 'Market *closed tomorrow*', 5, [top('Friday 25 December', 'NSE · BSE · MCX closed', 'gold', 'chhutti'),
             lft('Trading resumes', 'Monday 28 Dec', 'green', 'twenty eight'), rgt('Next Fed decision', '27 January', 'red', 'aage badi date')],
             src='Source: Univest (24 Dec 2026), StockAnalysis · Photo: Pexels')},
  {'tts': 'तो डर में जल्दबाज़ी मत करो। America की महंगाई, Fed और foreign investors का पैसा, ये तीनों साथ में देखो। ये सिर्फ़ information है, कोई advice नहीं। Comment में बताओ, America का असर आपको market में पहले दिखता है या news में?',
   'roman': 'To darr mein jaldbaazi mat karo. America ki mehngaai, Fed aur foreign investors ka paisa, ye teeno saath mein dekho. Ye sirf information hai, koi advice nahi. Comment mein bataao, America ka asar aapko market mein pehle dikhta hai ya news mein?',
   'scene': {'type': 'vcta', 'lines': [{'text': "Don't act in *panic*", 'y': 480, 'at': 'darr', 'size': 76, 'hi': 'amber'},
                                     {'text': 'Watch: US inflation · Fed · FPI', 'y': 640, 'at': 'teeno', 'size': 54},
                                     {'text': 'Market first or *news first?*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
