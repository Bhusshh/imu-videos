# SUNDAY WEEKLY UPDATE #1 — week 7–11 Dec 2026 (v5 style, real photos).
# Sources opened 13 Dec 2026:
# - Closes: Nifty 7 Dec 25,921.20 (DSIJ/Univest), 8 Dec 25,935.35 (Business Today), 9 Dec 25,963.35 (DSIJ), 11 Dec 25,921.80 (+202.35) => 10 Dec 25,719.45;
#   prev Fri 4 Dec = 25,921.80 - 222.90 = 25,698.90. Week: Nifty +222.90 (+0.9%), Sensex +808.25 (+1%) to 84,605.19 (Upstox/Zee Business weekly wrap).
# - JM Financial 11 Dec 2026: Brent Feb fut $85.25 (-5.46%); rupee 92.445 vs 92.73; MCX gold Rs 1,27,931; US stocks 10 Dec Dow -3.13% Nasdaq -3.03%;
#   Fed +25bp to 4-4.25% on 9 Dec; OYO (Oravel Stays) IPO band Rs 12-13 opened 11 Dec; TMC Transformers listed +19.94%.
# - Zee Business: rupee gained ~0.6% this week; FIIs on course to be net sellers. AIR News: 11 Dec FII -444.45 cr, DII +1,272.32 cr.
# - Nov CPI release 14 Dec 2026 (MoSPI schedule via PolicyEdge).
# Photos: BSE (Niyantha Shekhar, CC BY 2.0, Wikimedia); Fed building (Pexels 6534073); RBI Mumbai (Abhishek Pal, Pexels); rupee notes (Pexels).
SRC_W = "Source: Upstox / Zee Business weekly wrap (11 Dec 2026)"
SRC_J = "Source: JM Financial market report (11 Dec 2026)"
SPEC = {
 "slug": "weekly_2026-12-13", "tag": "", "tempo": 1.1, "brand": False, "engine": "engine2.html", "coverFn": "renderCoverV2",
 "images": ["bse.jpg", "fed.jpg", "rbi.jpg", "notes500.jpg", "notes100.jpg", "notes.jpg"],
 "ticker": [{"t": "NIFTY 50 (11 Dec)", "v": "25,921.80", "up": True}, {"t": "SENSEX", "v": "84,605.19", "up": True},
            {"t": "USD/INR", "v": "92.45", "up": True}, {"t": "BRENT", "v": "$85.25", "up": False}, {"t": "MCX GOLD", "v": "₹1,27,931", "up": False}],
 "cover": {"col": "vred", "day": "WEEKLY", "bgImg": "bse", "bgY": 1000,
           "lines": [{"text": "WEEKLY *UPDATE*", "y": 470, "size": 120, "hi": "amber"}, {"text": "7 – 11 Dec 2026", "y": 610, "size": 70},
                     {"text": "Market · Business · Economy", "y": 720, "size": 54, "hi": "amber"}]},
 "keywords": ["nifty", "sensex", "fed", "crude", "rupaya", "fii", "ipo", "oyo", "percent"],
 "beats": [
  {"tts": "इस हफ्ते market में क्या हुआ? दो minute में, आठ बड़ी updates। चलो शुरू करते हैं!", "roman": "Is hafte market mein kya hua? Do minute mein, aath badi updates. Chalo shuru karte hain!",
   "scene": {"type": "tphoto", "img": "bse", "title": "WEEKLY *UPDATE*", "sub": "7 – 11 December 2026", "cy": 800, "h": 600,
             "stamp": {"text": "8 BIG UPDATES · *2 MIN*", "at": "aath", "col": "green", "y": 1250}, "src": "Photo: BSE, Niyantha Shekhar · CC BY 2.0 (Wikimedia)"}},
  {"tts": "Number one. Nifty इस हफ्ते zero point nine percent चढ़ा, और twenty five thousand nine hundred twenty one पर बंद हुआ। Sensex भी one percent ऊपर, eighty four thousand six hundred five पर।", "roman": "Number one. Nifty is hafte zero point nine percent chadha, aur twenty five thousand nine hundred twenty one par band hua. Sensex bhi one percent upar, eighty four thousand six hundred five par.",
   "scene": {"type": "tline", "step": "1/8", "section": "STOCK MARKET", "title": "Nifty: *2nd green week*", "at": "nifty", "label": "NIFTY 50 close",
             "dec": 2, "change": "Week +222.90 pts (+0.9%) · Sensex 84,605 (+1%)",
             "points": [{"l": "4 Dec", "v": 25698.90}, {"l": "Mon", "v": 25921.20}, {"l": "Tue", "v": 25935.35}, {"l": "Wed", "v": 25963.35}, {"l": "Thu", "v": 25719.45}, {"l": "Fri", "v": 25921.80}],
             "src": "Source: NSE closes via DSIJ, Business Today, Upstox"}},
  {"tts": "Number two. पर रास्ता सीधा नहीं था। गुरुवार को Nifty लगभग two hundred forty points गिरा, और शुक्रवार को फिर two hundred points वापस आ गया।", "roman": "Number two. Par raasta seedha nahi tha. Guruvaar ko Nifty lagbhag two hundred forty points gira, aur Shukravaar ko phir two hundred points waapas aa gaya.",
   "scene": {"type": "tphoto", "img": "bse", "fy": 0.3, "title": "Roller *coaster* week", "cy": 700, "h": 480, "step": "2/8", "section": "STOCK MARKET",
             "stats": [{"label": "Guruvaar (10 Dec)", "num": 244, "pre": "-", "unit": " pts", "col": "red", "at": "guruvaar", "y": 1130},
                       {"label": "Shukravaar (11 Dec)", "num": 202, "pre": "+", "unit": " pts", "col": "green", "at": "shukravaar", "y": 1130}],
             "src": "Source: NSE closes via Business Standard, ETV Bharat"}},
  {"tts": "Number three. America के Fed ने interest rate quarter percent बढ़ाया, four point two five percent तक। और गुरुवार को US market करीब three percent गिर गए।", "roman": "Number three. America ke Fed ne interest rate quarter percent badhaya, four point two five percent tak. Aur guruvaar ko US market kareeb three percent gir gaye.",
   "scene": {"type": "tphoto", "img": "fed", "fy": 0.4, "title": "US Fed ne *rate badhaya*", "cy": 720, "h": 520, "step": "3/8", "section": "GLOBAL",
             "stats": [{"label": "Fed rate (9 Dec)", "text": "4.00–4.25%", "col": "red", "at": "quarter", "y": 1150},
                       {"label": "Nasdaq (10 Dec)", "num": 3.03, "dec": 2, "pre": "-", "unit": "%", "col": "red", "at": "us market", "y": 1150}],
             "src": SRC_J + " · Photo: Pexels"}},
  {"tts": "Number four. अच्छी खबर, crude oil शुक्रवार को five percent से ज़्यादा गिरा, eighty five dollar के पास। India ज़्यादातर तेल import करता है, इसलिए ये राहत की बात है।", "roman": "Number four. Achhi khabar, crude oil Shukravaar ko five percent se zyaada gira, eighty five dollar ke paas. India zyaadatar tel import karta hai, isliye ye raahat ki baat hai.",
   "scene": {"type": "tphoto", "title": "Crude oil *sasta*", "sub": "India ke liye raahat", "step": "4/8", "section": "COMMODITY",
             "stats": [{"label": "Brent crude (11 Dec)", "text": "$85.25", "col": "green", "at": "eighty five", "y": 760, "w": 820, "x": 540},
                       {"label": "Ek din mein", "num": 5.46, "dec": 2, "pre": "-", "unit": "%", "col": "green", "at": "five percent", "y": 990, "w": 820, "x": 540}],
             "stamp": {"text": "RAAHAT!", "at": "raahat", "col": "green", "y": 1230}, "src": SRC_J}},
  {"tts": "Number five. रुपया इस हफ्ते zero point six percent मज़बूत हुआ, ninety two point four four पर। और MCX gold, one lakh twenty eight thousand के आसपास रहा।", "roman": "Number five. Rupaya is hafte zero point six percent mazboot hua, ninety two point four four par. Aur MCX gold, one lakh twenty eight thousand ke aaspaas raha.",
   "scene": {"type": "tphoto", "img": "notes500", "title": "Rupaya *mazboot*", "cy": 720, "h": 500, "step": "5/8", "section": "CURRENCY & GOLD",
             "stats": [{"label": "USD/INR (11 Dec)", "num": 92.45, "dec": 2, "pre": "₹", "col": "green", "at": "ninety two", "sub": "Week: ~0.6% mazboot", "y": 1140},
                       {"label": "MCX Gold (10 g)", "num": 127931, "pre": "₹", "col": "gold", "at": "gold", "y": 1140}],
             "src": SRC_J + " · Zee Business · Photo: Pexels"}},
  {"tts": "Number six. Foreign investors इस हफ्ते बेचने वाले रहे। शुक्रवार को FII ने four hundred forty four crore के शेयर बेचे, और Indian funds ने twelve hundred seventy two crore के खरीदे।", "roman": "Number six. Foreign investors is hafte bechne waale rahe. Shukravaar ko FII ne four hundred forty four crore ke share beche, aur Indian funds ne twelve hundred seventy two crore ke khareede.",
   "scene": {"type": "tphoto", "img": "rbi", "fy": 0.12, "title": "FII *vs* DII", "cy": 700, "h": 460, "step": "6/8", "section": "MONEY FLOW",
             "stats": [{"label": "FII (11 Dec)", "num": 444.45, "dec": 2, "pre": "-₹", "unit": " Cr", "col": "red", "at": "fii ne", "y": 1110},
                       {"label": "DII (11 Dec)", "num": 1272.32, "dec": 2, "pre": "+₹", "unit": " Cr", "col": "green", "at": "indian funds", "y": 1110}],
             "src": "Source: AIR News / NSE provisional (11 Dec 2026) · Photo: Pexels"}},
  {"tts": "Number seven. IPO market गरम है। OYO की parent company का IPO खुला, price band twelve से thirteen रुपये। और TMC Transformers ने listing पर करीब twenty percent का फायदा दिखाया।", "roman": "Number seven. IPO market garam hai. OYO ki parent company ka IPO khula, price band twelve se thirteen rupaye. Aur TMC Transformers ne listing par kareeb twenty percent ka faayda dikhaya.",
   "scene": {"type": "tphoto", "img": "notes100", "title": "IPO market *garam*", "cy": 700, "h": 460, "step": "7/8", "section": "IPO",
             "stats": [{"label": "OYO parent IPO · band", "text": "₹12–13", "col": "gold", "at": "price band", "y": 1110},
                       {"label": "TMC Transformers listing", "num": 19.94, "dec": 2, "pre": "+", "unit": "%", "col": "green", "at": "listing", "y": 1110}],
             "src": SRC_J + " · Sirf jaankari, recommendation nahi"}},
  {"tts": "Number eight. अगले हफ्ते क्या देखना है? चौदह December को India की महंगाई का data आएगा।", "roman": "Number eight. Agle hafte kya dekhna hai? Chaudah December ko India ki mehngai ka data aayega.",
   "scene": {"type": "tphoto", "title": "Agle hafte *kya dekhein?*", "step": "8/8", "section": "NEXT WEEK",
             "stats": [{"label": "14 Dec (Mon)", "text": "India CPI (Nov)", "col": "gold", "at": "chaudah", "y": 820, "w": 820, "x": 540}],
             "src": "Source: MoSPI release calendar"}},
  {"tts": "हर Sunday ऐसा ही weekly update, follow करो, Indian Market Uncovered।", "roman": "Har Sunday aisa hi weekly update, follow karo, Indian Market Uncovered!",
   "scene": {"type": "vend"}},
 ],
}
