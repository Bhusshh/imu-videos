# DAY 2 — NSE/BSE Closing Auction Session (CAS), revised from 7 Dec 2026 (user-queued topic, v3 listicle style)
# Viral check (9 Dec 2026, vidIQ outlier search): @tradewithharishofficialll "CAS new changes" 342K (22.6x median, talking head, 6 Dec);
#   @jabalpur_share_bazar 132K (static infographics); @kingcryptocalls 60K (F&O-trader angle). All trader-focused, jargon-heavy.
#   Our angle: zero-jargon "mandi ki boli" story for ordinary investors — why the day's final price matters even for SIP/MF holders
#   (NAV), clear clock timetable, market vs limit order in plain words, random close explained. No trading strategies.
# Sources (opened 9 Dec 2026):
#  SEBI circular 16 Jan 2026 (CAS from 3 Aug 2026; old close = VWAP last 30 min; why: fair & transparent closing price, used for
#    derivatives settlement, index, MF NAV; globally major markets use CAS; +/-3% band; only limit & market orders; no stop-loss):
#    https://www.sebi.gov.in/sebi_data/attachdocs/jan-2026/1768576287344.pdf
#  Upstox 7 Dec 2026 (20 -> 10 min; 3:31-3:36 market+limit; 3:36-3:40 limit only; random close to stop anticipating cut-off;
#    3:40-3:45 matching; 3:50-4:00 post-close; F&O 3:45; SEBI circular 15 Oct 2026):
#    https://upstox.com/news/market-news/trading/nse-revises-closing-auction-market-timings-from-december-7-key-changes-traders-need-to-know/article-204585/
#  Moneylife 16 Oct 2026 (random close 3:38-3:40; expiring index contracts 3:30; settlement = VWAP last 30 min 3:00-3:30):
#    https://www.moneylife.in/article/sebi-introduces-10minute-closing-auction-session-revises-expiry-settlement-rules-for-stock-index-derivatives/81965.html
#  News On AIR 16 Oct 2026: https://newsonair.gov.in/sebi-revises-timings-and-operational-framework-of-closing-auction-session/
#  Kotak Neo (covers stocks with derivatives; 3% band; closing price = auction price with highest volume; stop-loss not allowed):
#    https://www.kotakneo.com/news/regulations/nse-new-closing-auction-and-f-and-o-trading-rules-from-7-december/
#  Business Today 3 Aug 2026 explainer (F&O-eligible stocks): https://www.businesstoday.in/amp/markets/story/bt-explainer-sebis-new-market-timings-kick-in-what-has-changed-and-why-it-matters-546903-2026-08-03
SPEC = {
 "slug": "mpw_2026-12-09_day2_closing_auction", "tag": "", "tempo": 1.2, "brand": False,
 "engine": "engine2.html", "coverFn": "renderCoverV2",
 "cover": {"col": "amber", "day": "DAY 2", "lines": [{"text": "3:30 के बाद", "y": 470, "size": 160}, {"text": "*नया नियम!*", "y": 650, "size": 150, "hi": "amber"}],
           "icons": ["clock", "chart", "bank", "rupee"], "iconsY": 860, "prop": "coins", "propCol": "amber", "propX": 720, "propY": 1250, "propScale": 3.4,
           "mascot": "thinking", "mx": -200, "my": 700, "ms": 0.85},
 "keywords": ["3:30", "3:40", "boli", "closing", "nav", "limit", "market order", "sebi", "nse", "f&o"],
 "beats": [
  {"tts": "शाम साढ़े तीन बजे, share market बंद? अब नहीं! सात December से, साढ़े तीन के बाद, दस मिनट की एक बोली लगती है, जो तय करती है, आज का final दाम।",
   "roman": "Shaam 3:30 baje share market band? Ab nahi! 7 December se 3:30 ke baad 10 minute ki ek boli lagti hai, jo tay karti hai aaj ka final daam.",
   "scene": {"type": "vclocks", "title": "3:30 के बाद *10 मिनट की बोली*",
             "clocks": [{"city": "INDIA · NSE", "h": 15, "m": 30, "from": 9, "at": "3:30", "col": "amber", "sub": "बोली: 3:30 – 3:40"}],
             "link": {"at": "boli"}}},
  {"tts": "इसे कहते हैं, Closing Auction Session. चाहे आप SIP करते हो, या shares रखते हो, ये पाँच बातें, आपके काम की हैं। Save कर लो।",
   "roman": "Ise kehte hain Closing Auction Session. Chaahe aap SIP karte ho ya shares rakhte ho, ye 5 baatein aapke kaam ki hain. Save kar lo.",
   "scene": {"type": "vhook", "col": "teal", "bigText": "*Closing Auction* = 5 बातें", "size": 96, "countDur": 0.6, "icon": "clock", "sub": "SIP हो या shares · *Save* करो", "subAt": "save"}},
  {"tts": "पहली बात, नया time table.", "roman": "Pehli baat, naya time table.",
   "scene": {"type": "vsection", "n": 1, "title": "नया *Time Table*", "icon": "clock", "col": "amber"}},
  {"tts": "सारे shares में, आम खरीद-बिक्री, साढ़े तीन बजे तक। फिर जिन shares में F and O होता है, उनमें, तीन चालीस तक बोली। तीन चालीस से तीन पैंतालीस तक, सौदे मिलाए जाते हैं। और तीन पचास से चार बजे तक, उसी final दाम पर, खरीद-बिक्री का एक और मौका।",
   "roman": "Saare shares mein aam khareed-bikri 3:30 baje tak. Phir jin shares mein F&O hota hai, unmein 3:40 tak boli. 3:40 se 3:45 tak saude milaaye jaate hain. Aur 3:50 se 4 baje tak usi final daam par khareed-bikri ka ek aur mauka.",
   "scene": {"type": "vgrid", "head": "#1 नया *Time Table*", "headCol": "amber", "title": "", "top": 620,
             "items": [{"text": "3:30 तक", "sub": "आम खरीद-बिक्री", "at": "saare shares", "col": "mint"},
                       {"text": "3:30–3:40", "sub": "बोली (F&O वाले shares)", "at": "3:40 tak boli", "col": "amber"},
                       {"text": "3:40–3:45", "sub": "सौदे मिलाना", "at": "milaaye", "col": "teal"},
                       {"text": "3:50–4:00", "sub": "Final दाम पर सौदा", "at": "3:50", "col": "mint"}],
             "src": "SEBI circular 15 Oct 2026 · लागू 7 Dec 2026"}},
  {"tts": "दूसरी बात, बोली होती कैसे है?", "roman": "Doosri baat, boli hoti kaise hai?",
   "scene": {"type": "vsection", "n": 2, "title": "बोली *कैसे* लगती है?", "icon": "users", "col": "teal"}},
  {"tts": "मंडी जैसा समझो। शाम को, सब खरीदने और बेचने वाले, अपना-अपना दाम बोलते हैं। जिस एक दाम पर, सबसे ज़्यादा सौदा हो सके, वही बन जाता है, उस share का, दिन का final दाम। और दाम, ज़्यादा उछल न जाए, इसलिए, ऊपर नीचे, तीन percent की सीमा है।",
   "roman": "Mandi jaisa samjho. Shaam ko sab khareedne aur bechne waale apna-apna daam bolte hain. Jis ek daam par sabse zyada sauda ho sake, wahi ban jaata hai us share ka din ka final daam. Aur daam zyada uchhal na jaaye, isliye upar neeche 3 percent ki seema hai.",
   "scene": {"type": "vflow", "head": "#2 *मंडी* जैसी बोली", "headCol": "teal",
             "nodes": [{"icon": "users", "label": "सब अपना दाम बोलते हैं", "sub": "खरीदने + बेचने वाले", "at": "mandi", "col": "teal"},
                       {"icon": "check", "label": "सबसे ज़्यादा सौदा", "sub": "जिस एक दाम पर", "at": "sabse zyada", "col": "mint"},
                       {"icon": "rupee", "label": "= दिन का final दाम", "sub": "Closing price", "at": "final daam", "col": "amber"}],
             "foot": {"text": "सीमा: *±3%* ऊपर-नीचे", "at": "3 percent", "col": "amber"}}},
  {"tts": "तीसरी बात, order के नियम।", "roman": "Teesri baat, order ke niyam.",
   "scene": {"type": "vsection", "n": 3, "title": "Order के *नियम*", "icon": "doc", "col": "vred"}},
  {"tts": "तीन इकत्तीस से तीन छत्तीस तक, दोनों तरह के order चलेंगे। Market order, यानी जो दाम बनेगा, उसी पर। और limit order, यानी अपना दाम खुद लिखो। तीन छत्तीस के बाद, सिर्फ़ limit order. और stop loss order, बोली में नहीं चलता।",
   "roman": "3:31 se 3:36 tak dono tarah ke order chalenge. Market order, yaani jo daam banega usi par. Aur limit order, yaani apna daam khud likho. 3:36 ke baad sirf limit order. Aur stop loss order boli mein nahi chalta.",
   "scene": {"type": "vcards", "head": "#3 Order के *नियम*", "headCol": "vred",
             "items": [{"icon": "clock", "text": "3:31–3:36: दोनों order", "at": "3:31", "col": "mint", "size": 46},
                       {"icon": "rupee", "text": "Market = जो दाम बने", "at": "market order", "col": "teal", "size": 46},
                       {"icon": "doc", "text": "Limit = अपना दाम लिखो", "sub": "3:36 के बाद सिर्फ़ यही", "at": "limit order", "col": "amber", "size": 46},
                       {"icon": "cross", "text": "Stop loss: बोली में नहीं", "at": "stop loss", "col": "vred", "size": 46}]}},
  {"tts": "और सबसे मज़ेदार नियम, बोली कब बंद होगी, किसी को पता नहीं! तीन अड़तीस से तीन चालीस के बीच, किसी भी पल। ताकि कोई, आखिरी second का खेल न कर सके।",
   "roman": "Aur sabse mazedaar niyam, boli kab band hogi kisi ko pata nahi! 3:38 se 3:40 ke beech kisi bhi pal. Taaki koi aakhri second ka khel na kar sake.",
   "scene": {"type": "vprop", "prop": "lock", "col": "amber", "scale": 3.0, "head": "#3 बंद होने का *time: random*", "headCol": "amber", "title": "कब बंद? *किसी को पता नहीं*",
             "tags": [{"text": "3:38 – 3:40 के बीच", "at": "3:38", "col": "amber"}, {"text": "आखिरी second का खेल बंद", "at": "aakhri", "col": "mint"}]}},
  {"tts": "चौथी बात, आपको क्यों फ़र्क पड़ता है?", "roman": "Chauthi baat, aapko kyun farak padta hai?",
   "scene": {"type": "vsection", "n": 4, "title": "आपको *क्यों* फ़र्क?", "icon": "users", "col": "mint"}},
  {"tts": "Example लो। Rahul, shares नहीं खरीदता, बस mutual fund में SIP करता है। पर SEBI के मुताबिक, यही closing price, mutual fund का NAV, यानी एक unit का दाम, और Nifty जैसे index तय करने में use होता है। मतलब ये final दाम, Rahul के fund का हिसाब भी बनाता है।",
   "roman": "Example lo. Rahul shares nahi khareedta, bas mutual fund mein SIP karta hai. Par SEBI ke mutabik yahi closing price mutual fund ka NAV, yaani ek unit ka daam, aur Nifty jaise index tay karne mein use hota hai. Matlab ye final daam Rahul ke fund ka hisaab bhi banata hai.",
   "scene": {"type": "vstory", "name": "Rahul (example)", "tag": "SIP करता है", "col": "mint",
             "moods": [[0, "happy"], ["par sebi", "thinking"], ["nav", "shocked"], ["matlab", "excited"]],
             "bubbles": [{"text": "मैं तो बस *SIP* करता हूँ", "icon": "rupee", "at": "sip", "until": "par sebi", "side": "right", "col": "teal"},
                         {"text": "Closing price → *NAV*, Nifty", "icon": "chart", "at": "nav", "until": "matlab", "side": "left", "col": "amber"},
                         {"text": "मेरे fund का *हिसाब* भी!", "icon": "check", "at": "matlab", "side": "right", "col": "mint"}]}},
  {"tts": "इसीलिए SEBI चाहता है, कि ये दाम, सबके सामने, साफ़ तरीके से बने। पहले ये दाम, आखिरी आधे घंटे का, औसत दाम होता था। दुनिया के बड़े बाज़ारों में, बोली वाला तरीका पहले से चलता है।",
   "roman": "Isiliye SEBI chahta hai ki ye daam sabke saamne saaf tareeke se bane. Pehle ye daam aakhri aadhe ghante ka ausat daam hota tha. Duniya ke bade baazaaron mein boli waala tareeka pehle se chalta hai.",
   "scene": {"type": "vversus", "head": "#4 SEBI ने *क्यों* किया?", "headCol": "mint",
             "left": {"label": "पहले", "value": "औसत", "noCount": True, "size": 84, "icon": "chart", "col": "amber", "at": "pehle", "lines": ["आखिरी आधे घंटे का", "औसत दाम"]},
             "right": {"label": "अब", "value": "बोली", "noCount": True, "size": 84, "icon": "globe", "col": "mint", "at": "duniya", "lines": ["सबके सामने, साफ़", "बड़े बाज़ारों जैसा"]},
             "foot": {"text": "SEBI: *fair और transparent* closing price", "at": "saaf"}}},
  {"tts": "पाँचवीं बात, F and O वालों के लिए।", "roman": "Paanchvi baat, F&O waalon ke liye.",
   "scene": {"type": "vsection", "n": 5, "title": "*F&O* वालों के लिए", "icon": "bolt", "col": "vred"}},
  {"tts": "F and O में, सौदे अब, तीन पैंतालीस तक चलेंगे। पर जिस दिन index का contract खत्म होता है, यानी expiry, उस दिन वो contract, साढ़े तीन बजे ही बंद। और expiry का हिसाब, तीन से साढ़े तीन बजे के, औसत दाम से होगा, बोली के दाम से नहीं।",
   "roman": "F&O mein saude ab 3:45 tak chalenge. Par jis din index ka contract khatam hota hai, yaani expiry, us din wo contract 3:30 baje hi band. Aur expiry ka hisaab 3 se 3:30 baje ke ausat daam se hoga, boli ke daam se nahi.",
   "scene": {"type": "vcards", "head": "#5 F&O: *3:45 तक*", "headCol": "vred",
             "items": [{"icon": "clock", "text": "F&O सौदे: 3:45 तक", "at": "3:45", "col": "mint"},
                       {"icon": "warn", "text": "Expiry वाला index contract: 3:30 बंद", "at": "expiry", "col": "vred", "size": 44},
                       {"icon": "chart", "text": "हिसाब: 3:00–3:30 का औसत दाम", "sub": "बोली का दाम नहीं", "at": "hisaab", "col": "amber", "size": 44}]}},
  {"tts": "तो सीधी बात, आम निवेशक को घबराने की ज़रूरत नहीं। बस, अगर साढ़े तीन के बाद order डालो, तो अपने app में, timing और order type ज़रूर check करो। आपको ये बोली वाला तरीका, कैसा लगा? Comment में बताओ।",
   "roman": "Toh seedhi baat, aam niveshak ko ghabraane ki zaroorat nahi. Bas agar 3:30 ke baad order daalo, toh apne app mein timing aur order type zaroor check karo. Aapko ye boli waala tareeka kaisa laga? Comment mein batao.",
   "scene": {"type": "vcta", "lines": [{"text": "घबराओ मत", "y": 520, "at": "ghabraane", "size": 96},
                                        {"text": "App में *timing check* करो", "y": 680, "at": "app mein", "size": 86, "hi": "amber"},
                                        {"text": "बोली वाला तरीका कैसा लगा? *Comment*", "y": 880, "at": "comment", "size": 56}],
             "save": {"at": "comment"}, "src": "सिर्फ़ जानकारी · कोई trading सलाह नहीं · नियम NSE/broker से confirm करें"}},
  {"tts": "ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।", "roman": "Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!",
   "scene": {"type": "vend"}},
 ],
}
