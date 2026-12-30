# DAY 19 — 2026: IPO ka record saal (₹1.97 lakh crore), par market neeche aur har IPO fayde waala nahi (30 Dec 2026) — v5 style, real photos (Pexels), Jio logo (Simple Icons), NSE name card. No advice.
# Facts (pages opened 30 Dec 2026):
# - Business Today (28 Dec 2026, Pawan Kumar Nahar): "India raised a record Rs 1.97 lakh crore through 138 IPOs in 2026"; up from ₹1.76 lakh crore in 2025 and ₹1.6 lakh crore in 2024;
#   average IPO size exceeded ₹1,400 crore; Jio Platforms ₹30,213 crore, NSE ₹22,569 crore (together ₹52,782 crore); SBI Funds Management ₹9,795 crore, Manipal Health ₹9,275 crore,
#   Mahanadi Coalfields ₹8,998 crore; fresh issues and OFS roughly equal shares, excluding Jio fresh share ~40%; Samvat 2082 average listing-day gain 14.29%, but 37 of 128 listings
#   tracked through 19 December closed day one below issue price; Shoonya: IPOs subscribed ≥100x median listing gain 34%, under 3x opened flat; Tradejini: individuals ₹45,803 crore,
#   MFs ₹37,535 crore, FPIs ₹34,676 crore; end-November 124 companies had SEBI approval to raise more than ₹2.02 lakh crore, 104 awaiting clearance (~₹1.54 lakh crore);
#   SME: 208 companies raised ₹9,946 crore in 2026.
# - Business Standard (28 Dec 2026): ₹1.98 trillion via 141 mainboard IPOs (IPOMatrix/Prime Database); OFS 51% of mainboard funds (63% in 2025). Univest (28 Dec 2026): Jio Rs 30,213 crore is
#   India's largest IPO, above Hyundai's Rs 27,870 crore (2024).
# - Nifty 50 30 Dec close + end-2025 close (26,129.60): Yahoo Finance ^NSEI (NSE data), fetched 30 Dec after close.
# Photos (Pexels free licence): 41450034 (ticker), 7947742 (stock report), 5831339 (trading screen), 14907338 (coins+notes), 7873553 (phone stocks), 33813215 (hands rupees), 41450026 (algo screen).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
BT = 'Source: Business Today (28 Dec 2026)'
# ---- Nifty (filled after close) ----
N_CLOSE = '__NCLOSE__'; N_YTD = '__NYTD__'
SPEC = {'slug': 'mpw_2026-12-30_day19_ipo_record_2026', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p41450034.jpg', 'p7947742.jpg', 'p5831339.jpg', 'p14907338.jpg', 'p7873553.jpg', 'p33813215.jpg', 'p41450026.jpg', 'jio.png', 'nse.png'],
 'keywords': ['ipo', 'jio', 'nse', 'record', 'listing', 'ofs', 'sebi', 'lakh crore', 'nifty', 'twenty twenty six'],
 'ticker': [{'t': 'IPO money 2026', 'v': '₹1.97 lakh crore (record)', 'up': True}, {'t': 'IPOs in 2026', 'v': '138', 'up': True},
            {'t': 'Jio Platforms IPO', 'v': '₹30,213 crore', 'up': True}, {'t': 'NSE IPO', 'v': '₹22,569 crore', 'up': True},
            {'t': 'Nifty 50 end-2025', 'v': '26,129.60', 'up': True}, {'t': 'Nifty 2026 till 30 Dec', 'v': 'about −4%', 'up': False}],
 'beats': [
  {'tts': 'इस साल stock market का mood ख़राब रहा, Nifty अभी भी साल की शुरुआत से लगभग four percent नीचे है। फिर भी companies ने IPO से record, one point nine seven lakh crore rupaye उठा लिए! पर क्या IPO में पैसा लगाने वालों को भी फ़ायदा हुआ? Five बातें, आख़िर तक सुनो।',
   'roman': 'Is saal stock market ka mood kharaab raha, Nifty abhi bhi saal ki shuruaat se lagbhag four percent neeche hai. Phir bhi companies ne IPO se record, one point nine seven lakh crore rupaye utha liye! Par kya IPO mein paisa lagaane waalon ko bhi faayda hua? Five baatein, aakhir tak suno.',
   'scene': {'type': 'tphoto', 'img': 'p41450034', 'fy': 0.5, 'title': '2026: *record IPO year*', 'sub': 'Wednesday, 30 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Nifty 50 in 2026', 'text': 'about −4%', 'col': 'red', 'at': 'nifty abhi', 'sub': 'end-2025 → 30 Dec close', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Raised via IPOs', 'text': '₹1.97 lakh crore', 'col': 'green', 'at': 'record', 'y': 1190, 'w': 480, 'x': 795}],
             'src': BT + ' · Nifty: NSE data via Yahoo Finance (30 Dec) · Photo: Pexels'}},
  sect(1, 'Point number one, ये record कितना बड़ा है?', 'Point number one, ye record kitna bada hai?', 'How big is the *record?*'),
  {'tts': 'Twenty twenty four में IPO से one point six lakh crore आए, twenty twenty five में one point seven six lakh crore, और twenty twenty six में one point nine seven lakh crore। इस साल one hundred thirty eight companies आईं, और एक IPO का average size fourteen hundred crore से भी ज़्यादा।',
   'roman': 'Twenty twenty four mein IPO se one point six lakh crore aaye, twenty twenty five mein one point seven six lakh crore, aur twenty twenty six mein one point nine seven lakh crore. Is saal one hundred thirty eight companies aayin, aur ek IPO ka average size fourteen hundred crore se bhi zyaada.',
   'scene': {'type': 'tbars', 'title': 'IPO money raised (*₹ lakh crore*)', 'at': 'twenty twenty four', 'per': 1.6, 'scale': 30, 'mid': 1150, 'monthY': 1205,
             'posLabel': 'Raised through IPOs in the year', 'negLabel': 'none',
             'data': [{'m': '2024', 'm2': '₹1.60', 'pos': 16.0, 'neg': 0}, {'m': '2025', 'm2': '₹1.76', 'pos': 17.6, 'neg': 0}, {'m': '2026', 'm2': '₹1.97', 'pos': 19.7, 'neg': 0}],
             'src': BT + ' · mainboard IPOs, calendar year'}},
  sect(2, 'Point number two, दो giant IPOs ने खेल बदल दिया।', 'Point number two, do giant IPOs ne khel badal diya.', 'Two *giant* IPOs'),
  {'tts': 'सबसे बड़ा, Jio Platforms, thirty thousand two hundred thirteen crore rupaye। ये India का अब तक का सबसे बड़ा IPO है। पहले record Hyundai का था, twenty seven thousand eight hundred seventy crore।',
   'roman': 'Sabse bada, Jio Platforms, thirty thousand two hundred thirteen crore rupaye. Ye India ka ab tak ka sabse bada IPO hai. Pehle record Hyundai ka tha, twenty seven thousand eight hundred seventy crore.',
   'scene': {'type': 'tlogo', 'logo': 'jio', 'img': 'p5831339', 'fy': 0.45, 'step': '2/5', 'section': SEC, 'title': 'Jio Platforms: *India\'s biggest IPO*',
             'stats': [{'label': 'Jio Platforms IPO', 'text': '₹30,213 crore', 'col': 'green', 'at': 'thirty thousand', 'x': 285, 'y': 1235, 'w': 470},
                       {'label': 'Old record: Hyundai (2024)', 'text': '₹27,870 crore', 'col': 'gold', 'at': 'hyundai', 'x': 795, 'y': 1235, 'w': 470}],
             'src': BT + ', Univest (28 Dec 2026) · Logo only for identification · not a recommendation · Photo: Pexels'}},
  {'tts': 'दूसरा, NSE, वही stock exchange जहाँ हम shares ख़रीदते-बेचते हैं, twenty two thousand five hundred sixty nine crore। सिर्फ़ इन दो ने मिलकर पूरे साल के IPO पैसे का quarter से ज़्यादा उठा लिया।',
   'roman': 'Doosra, NSE, wahi stock exchange jahaan hum shares khareedte-bechte hain, twenty two thousand five hundred sixty nine crore. Sirf in do ne milkar poore saal ke IPO paise ka quarter se zyaada utha liya.',
   'scene': {'type': 'tlogo', 'logo': 'nse', 'img': 'p41450026', 'fy': 0.5, 'step': '2/5', 'section': SEC, 'title': 'NSE: the *exchange* listed',
             'stats': [{'label': 'NSE IPO', 'text': '₹22,569 crore', 'col': 'green', 'at': 'twenty two thousand', 'x': 285, 'y': 1235, 'w': 470},
                       {'label': 'Jio + NSE together', 'text': '₹52,782 crore', 'col': 'gold', 'at': 'quarter', 'x': 795, 'y': 1235, 'w': 470, 'sub': 'more than a quarter of the year'}],
             'src': BT + ', Business Standard (28 Dec 2026) · Name only for identification · not a recommendation · Photo: Pexels'}},
  {'tts': 'उसके बाद आए SBI Funds Management, लगभग nine thousand eight hundred crore, Manipal Health, nine thousand two hundred seventy five crore, और Mahanadi Coalfields, लगभग nine thousand crore।',
   'roman': 'Uske baad aaye SBI Funds Management, lagbhag nine thousand eight hundred crore, Manipal Health, nine thousand two hundred seventy five crore, aur Mahanadi Coalfields, lagbhag nine thousand crore.',
   'scene': ph('p7947742', 'Next *biggest* IPOs', 2, [top('SBI Funds Management', '₹9,795 crore', 'gold', 'sbi funds'),
             lft('Manipal Health', '₹9,275 crore', 'gold', 'manipal'), rgt('Mahanadi Coalfields', '₹8,998 crore', 'gold', 'mahanadi')],
             src=BT + ' · Names only for identification · not a recommendation · Photo: Pexels')},
  sect(3, 'Point number three, पैसा किसकी जेब में गया?', 'Point number three, paisa kiski jeb mein gaya?', 'Whose *pocket* got the money?'),
  {'tts': 'IPO के दो हिस्से होते हैं। Fresh issue, यानी नए shares, पैसा company के पास जाता है, business बढ़ाने के लिए। और OFS, offer for sale, यानी पुराने मालिक अपने shares बेचते हैं, पैसा उनकी जेब में, company को कुछ नहीं। जैसे दुकान का पुराना partner अपना हिस्सा बेचकर निकल जाए।',
   'roman': 'IPO ke do hisse hote hain. Fresh issue, yaani naye shares, paisa company ke paas jaata hai, business badhaane ke liye. Aur OFS, offer for sale, yaani puraane maalik apne shares bechte hain, paisa unki jeb mein, company ko kuch nahi. Jaise dukaan ka puraana partner apna hissa bechkar nikal jaaye.',
   'scene': ph('p33813215', 'Fresh issue vs *OFS*', 3, [lft('Fresh issue', 'Money goes to the company', 'green', 'fresh issue', 'new shares'),
             rgt('OFS (offer for sale)', 'Money goes to old owners', 'red', 'offer for sale', 'existing shares sold')],
             src='Simple explanation · Photo: Pexels')},
  {'tts': 'Twenty twenty six में लगभग आधा पैसा OFS वाला था। और Jio को हटा दो, तो company के पास जाने वाला नया पैसा सिर्फ़ forty percent के आसपास।',
   'roman': 'Twenty twenty six mein lagbhag aadha paisa OFS waala tha. Aur Jio ko hata do, to company ke paas jaane waala naya paisa sirf forty percent ke aaspaas.',
   'scene': ph('p14907338', 'Half the money: *OFS*', 3, [top('2026 IPO money', 'About half was OFS', 'red', 'aadha paisa', 'Business Standard: OFS 51% (63% in 2025)'),
             mid('Without Jio', 'Fresh money only ~40%', 'gold', 'jio ko hata')],
             src=BT + ', Business Standard (28 Dec 2026) · Photo: Pexels')},
  sect(4, 'Point number four, listing के दिन क्या हुआ?', 'Point number four, listing ke din kya hua?', 'What happened on *listing day?*'),
  {'tts': 'Listing के दिन average fourteen point three percent का फ़ायदा दिखा। पर रुको, उन्नीस December तक की one hundred twenty eight listings में से thirty seven, पहले ही दिन issue price से नीचे बंद हुईं। यानी लगभग thirty percent IPO पहले दिन ही लाल।',
   'roman': 'Listing ke din average fourteen point three percent ka faayda dikha. Par ruko, unnees December tak ki one hundred twenty eight listings mein se thirty seven, pehle hi din issue price se neeche band huin. Yaani lagbhag thirty percent IPO pehle din hi laal.',
   'scene': ph('p7873553', 'Listing day: *not always green*', 4, [top('Average listing-day gain', '+14.29%', 'green', 'average fourteen', 'Samvat 2082 mainboard listings'),
             mid('Closed day one below issue price', '37 of 128 IPOs', 'red', 'thirty seven', 'listings tracked till 19 December')],
             src=BT + ' · Photo: Pexels')},
  {'tts': 'और एक pattern दिखा। जिन IPOs में shares से hundred गुना ज़्यादा माँग थी, उनका median listing gain thirty four percent रहा। और जिनमें three गुना से कम माँग थी, वो लगभग flat खुले। पर याद रहे, ये इस साल का हिसाब है, आगे की guarantee नहीं।',
   'roman': 'Aur ek pattern dikha. Jin IPOs mein shares se hundred guna zyaada maang thi, unka median listing gain thirty four percent raha. Aur jinmein three guna se kam maang thi, wo lagbhag flat khule. Par yaad rahe, ye is saal ka hisaab hai, aage ki guarantee nahi.',
   'scene': ph('p41450034', 'Demand vs *listing gain*', 4, [lft('Subscribed 100x or more', 'Median gain 34%', 'green', 'hundred guna'),
             rgt('Subscribed under 3x', 'Opened about flat', 'gold', 'three guna'), {'label': 'Past data', 'text': 'Not a guarantee', 'col': 'red', 'at': 'guarantee', 'x': 540, 'y': 1040, 'w': 820}],
             src=BT + ' (Shoonya data) · Photo: Pexels')},
  sect(5, 'Point number five, पैसा किसने लगाया, और twenty twenty seven में क्या?', 'Point number five, paisa kisne lagaaya, aur twenty twenty seven mein kya?', 'Who invested, and *2027?*'),
  {'tts': 'आप जैसे individual investors ने forty five thousand eight hundred crore लगाए, mutual funds ने thirty seven thousand five hundred crore, और foreign investors ने thirty four thousand seven hundred crore। यानी इस बार desi investors आगे थे।',
   'roman': 'Aap jaise individual investors ne forty five thousand eight hundred crore lagaaye, mutual funds ne thirty seven thousand five hundred crore, aur foreign investors ne thirty four thousand seven hundred crore. Yaani is baar desi investors aage the.',
   'scene': ph('p5831339', 'Desi investors *led*', 5, [top('Individual investors', '₹45,803 crore', 'green', 'individual'),
             lft('Mutual funds', '₹37,535 crore', 'green', 'mutual funds'), rgt('Foreign investors (FPIs)', '₹34,676 crore', 'gold', 'foreign')],
             src=BT + ' (Tradejini data) · Photo: Pexels')},
  {'tts': 'और line अभी लंबी है। November के end तक one hundred twenty four companies को SEBI की approval मिल चुकी थी, two lakh crore से ज़्यादा के IPO के लिए। और one hundred four companies अभी approval का wait कर रही हैं।',
   'roman': 'Aur line abhi lambi hai. November ke end tak one hundred twenty four companies ko SEBI ki approval mil chuki thi, two lakh crore se zyaada ke IPO ke liye. Aur one hundred four companies abhi approval ka wait kar rahi hain.',
   'scene': ph('p41450026', '2027: a *long queue*', 5, [top('SEBI approval in hand (end of November)', '124 companies · ₹2.02 lakh crore+', 'gold', 'approval mil'),
             mid('Still waiting for approval', '104 companies · about ₹1.54 lakh crore', 'gold', 'wait kar')],
             src=BT + ' · Photo: Pexels')},
  {'tts': 'तो याद रखो, record IPO साल का मतलब ये नहीं कि हर IPO फ़ायदे वाला है। Apply करने से पहले देखो, पैसा company में जा रहा है या पुराने मालिकों की जेब में। ये सिर्फ़ information है, कोई advice नहीं। Comment करो, इस साल आपको कोई IPO मिला, yes या no?',
   'roman': 'To yaad rakho, record IPO saal ka matlab ye nahi ki har IPO faayde waala hai. Apply karne se pehle dekho, paisa company mein jaa raha hai ya puraane maalikon ki jeb mein. Ye sirf information hai, koi advice nahi. Comment karo, is saal aapko koi IPO mila, yes ya no?',
   'scene': {'type': 'vcta', 'lines': [{'text': 'Record year ≠ *every IPO wins*', 'y': 480, 'at': 'record ipo', 'size': 64, 'hi': 'amber'},
                                     {'text': 'Check: fresh issue or OFS?', 'y': 640, 'at': 'apply karne', 'size': 56},
                                     {'text': 'Got an IPO this year? *Yes or No?*', 'y': 820, 'at': 'comment', 'size': 58, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
