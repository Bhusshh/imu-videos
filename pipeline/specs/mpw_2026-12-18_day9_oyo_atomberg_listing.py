# DAY 9 — Ek din, do IPO listing: OYO +4% vs Atomberg +31%. Itna farak kyun? (18 Dec 2026) — v5 style, real photos. No advice.
# Facts (pages opened 18 Dec 2026):
# - Listing: OYO (Oravel Stays, PRISMOYO) Rs 13.50 on NSE+BSE vs issue Rs 13 (+3.85%) — Business Standard, Goodreturns, Upstox.
#   Atomberg Technologies Rs 166 NSE (+30.71%), Rs 164.90 BSE vs issue Rs 127 — Inc42, Univest.
# - Per lot: OYO 1,153 shares, Rs 14,989, listing gain Rs 576.50 (Goodreturns/Upstox); Atomberg 118 shares, Rs 14,986, Rs 4,602 (Univest).
# - Subscription: OYO 1.74x, retail 2.64x (Upstox, Business Standard; HDFC Sky counts 1.89x excluding anchors);
#   Atomberg 132.57x, retail 82.16x (ipoindex, Univest).
# - GMP: Atomberg last Rs 49 on 17 Dec (ipowiz) -> implied 176, actual 166. OYO GMP Rs 0 on 17 Dec (ipomarket) -> actual 13.50.
# - Intraday: see CANDLES below.
# - Business: OYO FY26 PAT 994.18 cr incl. ~678 cr deferred tax credit; Atomberg FY26 loss 148.88 cr (ipoindex, Univest).
# - STCG on listed shares sold within 12 months: 20% (sec 111A) — ClearTax.
SRC_L = 'Source: Business Standard · Inc42 · Univest (18 Dec 2026)'
SEC = 'IPO LISTING'
# CANDLES_START — intraday levels on NSE, NOT closing (no close published when the script was locked, ~4 PM IST)
# OYO: open 13.50, low 13.50 (Univest, till ~10:37 AM), high 16.20, last 15.29 at 1:47 PM (Daily Jagran).
# Atomberg: open 166, high 189.30, low 166, last 177.80 at 12:50 PM (Upstox live blog). Candle = % above IPO price (13 / 127).
# Index close 18 Dec: Sensex 83,654.40 (+0.08%), Nifty 25,728.55 (+0.27%) — Business Standard.
TICKER = [{'t': 'Sensex 18 Dec', 'v': '83,654.40 (+0.08%)', 'up': True}, {'t': 'Nifty 50 18 Dec', 'v': '25,728.55 (+0.27%)', 'up': True},
          {'t': 'OYO listing', 'v': '₹13.50 (+3.85%)', 'up': True}, {'t': 'Atomberg listing NSE', 'v': '₹166 (+30.71%)', 'up': True}]
pct = lambda v, i: round((v / i - 1) * 100, 2)
CANDLE_BEAT = {'tts': 'OYO धीमा खुला, पर दोपहर में sixteen rupees twenty paise तक पहुँचा, यानी IPO price से करीब twenty five percent ऊपर! और Atomberg one hundred eighty nine तक गया, करीब forty nine percent ऊपर। फिर दोनों अपने high से थोड़ा नीचे आए। यानी पहले दिन price बहुत तेज़ झूलता है, opening price आख़िरी सच नहीं।',
   'roman': 'OYO dheema khula, par dopahar mein sixteen rupees twenty paise tak pahuncha, yaani IPO price se kareeb twenty five percent upar! Aur Atomberg one hundred eighty nine tak gaya, kareeb forty nine percent upar. Phir dono apne high se thoda neeche aaye. Yaani pehle din price bahut tez jhoolta hai, opening price aakhri sach nahi.',
   'scene': {'type': 'tcandle', 'title': 'IPO price से *कितना ऊपर?*', 'at': 'oyo dheema', 'wmax': 130, 'axisUnit': '%', 'ref': {'v': 0, 'text': 'IPO price'}, 'step': '4/5', 'section': SEC,
   'candles': [{'l': 'OYO · 1:47 PM tak', 'o': pct(13.5, 13), 'h': pct(16.2, 13), 'l2': pct(13.5, 13), 'c': pct(15.29, 13)},
               {'l': 'Atomberg · 12:50 PM tak', 'o': pct(166, 127), 'h': pct(189.3, 127), 'l2': pct(166, 127), 'c': pct(177.8, 127)}],
   'stats': [{'label': 'OYO high', 'text': '₹16.20', 'col': 'green', 'at': 'sixteen rupees', 'sub': 'Khula ₹13.50 · 1:47 PM: ₹15.29'},
             {'label': 'Atomberg high', 'text': '₹189.30', 'col': 'green', 'at': 'one hundred eighty', 'sub': 'Khula ₹166 · 12:50 PM: ₹177.80'}],
   'src': 'NSE, din ke beech ke daam (closing nahi) · Source: Daily Jagran, Upstox, Univest'}}
# CANDLES_END
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
SPEC = {'slug': 'mpw_2026-12-18_day9_oyo_atomberg_listing', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['duo.jpg', 'duocover.jpg', 'hotel.jpg', 'fan.jpg', 'notes.jpg', 'ticker.jpg', 'phone.jpg', 'coinbox.jpg', 'oyologo.png', 'atomname.png'],
 'cover': {'col': 'mint', 'day': 'DAY 9', 'bgImg': 'duocover', 'bgY': 960,
           'lines': [{'text': 'OYO *+4%*', 'y': 500, 'size': 120, 'hi': 'amber'},
                     {'text': 'Atomberg *+31%*', 'y': 670, 'size': 120, 'hi': 'mint'},
                     {'text': 'इतना फ़र्क *क्यों?*', 'y': 830, 'size': 100, 'hi': 'vred'}]},
 'keywords': ['oyo', 'atomberg', 'ipo', 'listing', 'profit', 'loss', 'gmp', 'lot', 'tax'],
 'ticker': TICKER,
 'beats': [
  {'tts': 'एक ही दिन, दो IPO की listing! Atomberg thirty one percent ऊपर खुला, और OYO सिर्फ़ four percent ऊपर। और twist सुनो, profit वाली company OYO है, और loss वाली Atomberg! ऐसा क्यों?',
   'roman': 'Ek hi din, do IPO ki listing! Atomberg thirty one percent upar khula, aur OYO sirf four percent upar. Aur twist suno, profit waali company OYO hai, aur loss waali Atomberg! Aisa kyon?',
   'scene': {'type': 'tphoto', 'img': 'duo', 'title': '1 दिन, *2 IPO*', 'sub': 'Friday, 18 December 2026', 'cy': 740, 'h': 500,
             'stats': [{'label': 'Atomberg · listing', 'text': '+31%', 'col': 'green', 'at': 'atomberg thirty', 'x': 285, 'y': 1130, 'w': 470},
                       {'label': 'OYO · listing', 'text': '+4%', 'col': 'gold', 'at': 'oyo sirf', 'x': 795, 'y': 1130, 'w': 470}],
             'stamp': {'text': 'Loss wali *jeeti?*', 'at': 'loss waali', 'col': 'red', 'y': 1330}, 'src': SRC_L + ' · Photo: Pexels'}},
  {'tts': 'पहले OYO, वही hotel वाली company। IPO में share thirteen rupees का मिला था, NSE और BSE पर खुला thirteen rupees fifty paise पर। यानी करीब four percent ऊपर।',
   'roman': 'Pehle OYO, wahi hotel waali company. IPO mein share thirteen rupees ka mila tha, NSE aur BSE par khula thirteen rupees fifty paise par. Yaani kareeb four percent upar.',
   'scene': {'type': 'tlogo', 'logo': 'oyologo', 'img': 'hotel', 'title': 'OYO *(Oravel Stays)*',
             'stats': [{'label': 'IPO price', 'text': '₹13', 'col': 'gold', 'at': 'thirteen rupees ka', 'y': 1180},
                       {'label': 'Listing price', 'text': '₹13.50', 'col': 'green', 'at': 'thirteen rupees fifty', 'y': 1180, 'sub': '+3.85%'}],
             'src': 'Source: Business Standard · Photo: Pexels · Logo sirf pehchaan ke liye'}},
  {'tts': 'अब Atomberg, जो पंखे और smart lock बनाती है। IPO में share one hundred twenty seven का था, NSE पर खुला one hundred sixty six पर। सीधा thirty one percent ऊपर!',
   'roman': 'Ab Atomberg, jo pankhe aur smart lock banati hai. IPO mein share one hundred twenty seven ka tha, NSE par khula one hundred sixty six par. Seedha thirty one percent upar!',
   'scene': {'type': 'tlogo', 'logo': 'atomname', 'img': 'fan', 'fy': 0.72, 'title': 'Atomberg *Technologies*',
             'stats': [{'label': 'IPO price', 'text': '₹127', 'col': 'gold', 'at': 'one hundred twenty', 'y': 1180},
                       {'label': 'Listing price (NSE)', 'text': '₹166', 'col': 'green', 'at': 'one hundred sixty', 'y': 1180, 'sub': '+30.71%'}],
             'src': 'Source: Inc42 · Univest · Photo: Pexels · Naam sirf pehchaan ke liye'}},
  sect(1, 'Point number one, एक lot पर कितना बना?', 'Point number one, ek lot par kitna bana?', '1 lot पर *कितना बना?*'),
  {'tts': 'दोनों में एक lot करीब fifteen thousand rupees का था। Listing price पर OYO के एक lot में बने करीब five hundred seventy six rupees, और Atomberg में four thousand six hundred two rupees। पर याद रखो, twelve महीने के अंदर share बेचा, तो profit पर twenty percent tax लगता है।',
   'roman': 'Dono mein ek lot kareeb fifteen thousand rupees ka tha. Listing price par OYO ke ek lot mein bane kareeb five hundred seventy six rupees, aur Atomberg mein four thousand six hundred two rupees. Par yaad rakho, twelve mahine ke andar share becha, to profit par twenty percent tax lagta hai.',
   'scene': {'type': 'tphoto', 'img': 'notes', 'fy': 0.45, 'title': '1 lot *≈ ₹15,000*', 'cy': 680, 'h': 400, 'step': '1/5', 'section': SEC,
             'stats': [{'label': 'OYO (1,153 shares)', 'text': '+₹576', 'col': 'gold', 'at': 'five hundred seventy', 'x': 285, 'y': 1060, 'w': 470},
                       {'label': 'Atomberg (118 shares)', 'text': '+₹4,602', 'col': 'green', 'at': 'four thousand six', 'x': 795, 'y': 1060, 'w': 470},
                       {'label': '12 mahine ke andar becha', 'text': 'Profit par 20% tax', 'col': 'red', 'at': 'twelve mahine', 'y': 1280, 'w': 820, 'x': 540}],
             'src': 'Source: Goodreturns · Univest · ClearTax · listing price par, charges alag'}},
  sect(2, 'Point number two, असली फ़र्क था demand का।', 'Point number two, asli farak tha demand ka.', 'असली फ़र्क: *demand*'),
  {'tts': 'OYO के हर एक share के लिए, करीब one point seven share की demand आई। और Atomberg में? One hundred thirty two! जैसे bus में एक seat, और one hundred thirty two लोग लाइन में। जब demand इतनी ज़्यादा हो, तो listing के दिन price ऊपर खुलने का chance बढ़ जाता है।',
   'roman': 'OYO ke har ek share ke liye, kareeb one point seven share ki demand aayi. Aur Atomberg mein? One hundred thirty two! Jaise bus mein ek seat, aur one hundred thirty two log line mein. Jab demand itni zyaada ho, to listing ke din price upar khulne ka chance badh jaata hai.',
   'scene': {'type': 'tphoto', 'img': 'ticker', 'title': '1 seat, *132 log*', 'cy': 680, 'h': 400, 'step': '2/5', 'section': SEC,
             'stats': [{'label': 'OYO subscription', 'text': '1.74x', 'col': 'gold', 'at': 'one point seven', 'x': 285, 'y': 1060, 'w': 470},
                       {'label': 'Atomberg subscription', 'text': '132.57x', 'col': 'green', 'at': 'one hundred thirty two', 'x': 795, 'y': 1060, 'w': 470},
                       {'label': 'Aam investor wala hissa', 'text': 'OYO 2.64x · Atomberg 82x', 'col': 'gold', 'at': 'line mein', 'y': 1280, 'w': 820, 'x': 540}],
             'src': 'Source: Upstox · IPO Index · Univest · Photo: Pexels'}},
  sect(3, 'Point number three, GMP दोनों में चूका।', 'Point number three, GMP dono mein chooka.', 'GMP *दोनों में चूका*'),
  {'tts': 'GMP यानी listing से पहले वाला unofficial भाव। Atomberg का GMP forty nine rupees ऊपर बता रहा था, असल में मिला thirty nine। OYO का GMP लगभग zero था, पर share fifty paise ऊपर खुला। यानी GMP इशारा है, guarantee नहीं।',
   'roman': 'GMP yaani listing se pehle waala unofficial bhaav. Atomberg ka GMP forty nine rupees upar bata raha tha, asal mein mila thirty nine. OYO ka GMP lagbhag zero tha, par share fifty paise upar khula. Yaani GMP ishaara hai, guarantee nahi.',
   'scene': {'type': 'tphoto', 'img': 'phone', 'title': 'GMP *vs* असली', 'cy': 680, 'h': 400, 'step': '3/5', 'section': SEC,
             'stats': [{'label': 'Atomberg: GMP → asli', 'text': '₹49 → ₹39', 'col': 'gold', 'at': 'forty nine', 'x': 285, 'y': 1060, 'w': 470},
                       {'label': 'OYO: GMP → asli', 'text': '~₹0 → ₹0.50', 'col': 'gold', 'at': 'gmp lagbhag', 'x': 795, 'y': 1060, 'w': 470},
                       {'label': 'GMP kya hai?', 'text': 'Ishaara, guarantee nahi', 'col': 'red', 'at': 'ishaara', 'y': 1280, 'w': 820, 'x': 540}],
             'src': 'Source: IPO Wiz · IPO Market (GMP 17 Dec, unofficial) · Photo: Pexels'}},
  sect(4, 'Point number four, दिन में खेल बदल गया।', 'Point number four, din mein khel badal gaya.', 'दिन में *खेल बदला*'),
  CANDLE_BEAT,
  sect(5, 'Point number five, listing gain का मतलब अच्छी company नहीं।', 'Point number five, listing gain ka matlab achhi company nahi.', 'Listing gain *≠ अच्छी company*'),
  {'tts': 'पिछले financial year में OYO ने nine hundred ninety four crore का profit दिखाया, हालाँकि इसमें करीब six hundred seventy eight crore tax adjustment का है। और Atomberg? One hundred forty nine crore का loss! पहले दिन का price demand बताता है, company की सेहत नहीं।',
   'roman': 'Pichhle financial year mein OYO ne nine hundred ninety four crore ka profit dikhaya, haalaanki ismein kareeb six hundred seventy eight crore tax adjustment ka hai. Aur Atomberg? One hundred forty nine crore ka loss! Pehle din ka price demand batata hai, company ki sehat nahi.',
   'scene': {'type': 'tphoto', 'img': 'coinbox', 'title': 'Profit *vs* Loss (FY26)', 'cy': 680, 'h': 400, 'step': '5/5', 'section': SEC,
             'stats': [{'label': 'OYO', 'text': '+₹994 Cr', 'col': 'green', 'at': 'nine hundred ninety', 'x': 285, 'y': 1070, 'w': 470, 'sub': '₹678 Cr = tax adjustment'},
                       {'label': 'Atomberg', 'text': '−₹149 Cr', 'col': 'red', 'at': 'one hundred forty', 'x': 795, 'y': 1070, 'w': 470, 'sub': 'Poore saal ka loss'},
                       {'label': 'Pehle din ka price =', 'text': 'Demand, sehat nahi', 'col': 'gold', 'at': 'pehle din', 'y': 1300, 'w': 820, 'x': 540}],
             'src': 'Source: Goodreturns · IPO Index · Univest (offer documents) · Photo: Pexels'}},
  {'tts': 'तो IPO में सिर्फ़ पहले दिन का percent मत देखो। Company की कमाई, loan और price भी देखो। ये सिर्फ़ जानकारी है, कोई सलाह नहीं। ये reel उस दोस्त को भेजो, जो हर IPO भरता है। और comment में बताओ, आपको allotment मिला, OYO या Atomberg?',
   'roman': 'To IPO mein sirf pehle din ka percent mat dekho. Company ki kamaai, loan aur price bhi dekho. Ye sirf jaankaari hai, koi salaah nahi. Ye reel us dost ko bhejo, jo har IPO bharta hai. Aur comment mein batao, aapko allotment mila, OYO ya Atomberg?',
   'scene': {'type': 'vcta', 'lines': [{'text': 'पहला दिन *≠ पूरी कहानी*', 'y': 480, 'at': 'to ipo', 'size': 76, 'hi': 'amber'},
                                     {'text': 'ये reel उस दोस्त को भेजो', 'y': 640, 'at': 'ye reel', 'size': 66},
                                     {'text': '*OYO* या *Atomberg?*', 'y': 820, 'at': 'comment', 'size': 76, 'hi': 'amber'}],
             'save': {'at': 'comment'}, 'src': 'सिर्फ़ जानकारी के लिए · निवेश सलाह नहीं'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend'}}]}
