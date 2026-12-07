END = {"type": "nend", "brand": "IndianMarketUncovered", "tag": "Paisa · Policy · Duniya — आसान भाषा में"}
# Sources (opened 7 Dec 2026):
#  Nasdaq 23/5 hub                https://www.nasdaq.com/23-5-trading
#  NYSE extended-hours FAQ        https://www.nyse.com/publicdocs/nyse/NYSE_Extended_Hours_Trading_FAQ.pdf
#  Quartz (NYSE Arca, pause)      https://qz.com/nasdaq-nyse-arca-overnight-stock-trading-sunday-120426
#  Technology.org (5 venues, 16h, 0.9%)  https://www.technology.org/2026/12/07/us-stocks-23-hour-trading-begins-nasdaq-nyse-arca-asia/
#  The Factum (close still 4 PM, <1%)    https://thefactum.ai/articles/58e195d3-cc3e-4dc1-9c3e-9e9f8bc65369
#  BeInCrypto (thin liquidity, spreads)  https://beincrypto.com/nasdaq-nyse-arca-23-5-trading/
#  Euronews (why: crypto/tokenised competition, overseas demand) https://euronews.com/business/2026/08/18/nasdaq-confirms-23-hour-trading-from-december-with-new-overnight-session
#  HDFC Sky (Indian investors, domestic hours via participating brokers) https://hdfcsky.com/news/nasdaq-23-5-trading-begins-december-6-extending-us-stock-market-access-for-indian-investors
#  News On AIR (GIFT Nifty 23.5 h)       https://newsonair.gov.in/nse-international-exchange-extends-trading-hours-to-facilitate-international-investors/
# IST: ET in Dec = UTC-5, IST = UTC+5:30 -> +10:30. 9 PM ET = 7:30 AM IST; 8 PM ET = 6:30 AM IST; 4 AM ET = 2:30 PM IST; 4 PM ET = 2:30 AM IST.
SPEC = {
 "slug": "mpw_2026-12-07b_us_23hr_trading", "tag": "MONEY · POLICY · WORLD", "tempo": 1.2,
 "cover": {"kicker": "NASDAQ · NYSE ARCA · DEC 2026", "lines": [{"text": "US Stocks अब", "y": 560, "size": 110}, {"text": "23 घंटे", "y": 760, "size": 230, "col": "amber"}, {"text": "India पर असर?", "y": 1500, "size": 140, "col": "red"}], "sticker": "NEW", "badge": "Money · Policy · World"},
 "keywords": ["nasdaq", "overnight", "crypto", "investors", "india", "nifty", "pharma", "volume", "liquidity", "spread"],
 "beats": [
  {"tts": "अब America के stocks, दिन में तेईस घंटे trade होंगे! और ये चलेंगे, India के दिन के समय में भी। पर क्यों? और हमारे market पर क्या असर?",
   "roman": "Ab America ke stocks din mein 23 ghante trade honge! Aur ye chalenge India ke din ke samay mein bhi. Par kyun? Aur hamare market par kya asar?",
   "scene": {"type": "mhook", "kicker": "US MARKET · 23/5 TRADING", "from": 16, "to": 23, "dec": 0, "unit": " hrs", "icon": "23/5",
             "label": "US STOCK TRADING · HOURS / DAY", "badge": "+7 hrs", "sub": "India पर असर?", "subAt": "kya asar"}},
  {"tts": "छह December, रविवार रात से, Nasdaq और NYSE Arca समेत, पाँच US exchanges पर, नया overnight session शुरू हुआ है। रात नौ से सुबह चार बजे तक, New York time। बीच में बस एक घंटे का break।",
   "roman": "6 December, Sunday raat se, Nasdaq aur NYSE Arca samet paanch US exchanges par naya overnight session shuru hua hai. Raat 9 se subah 4 baje tak, New York time. Beech mein bas ek ghante ka break.",
   "scene": {"type": "nlist", "kicker": "WHAT HAPPENED", "title": "US का नया Night Session",
             "items": [["Start: रविवार 6 Dec, 9 PM ET", "6 december", ""], ["Nasdaq, NYSE Arca + 3 और exchanges", "nasdaq", ""],
                       ["Overnight: 9 PM – 4 AM ET", "raat 9", ""], ["8–9 PM ET: 1 घंटे का pause", "break", "warn"]]}},
  {"tts": "पर क्यों? Crypto तो चौबीसों घंटे चलता है, और Asia, Europe के investors, US stocks अपने time पर खरीदना-बेचना चाहते हैं। यानी demand भी, और competition भी।",
   "roman": "Par kyun? Crypto toh 24 ghante chalta hai, aur Asia, Europe ke investors US stocks apne time par kharidna-bechna chahte hain. Yaani demand bhi, aur competition bhi.",
   "scene": {"type": "msplit", "kicker": "WHY", "title": "23 घंटे क्यों?",
             "cols": [{"icon": "24/7", "title": "Crypto", "col": "amber", "at": "crypto", "lines": ["चौबीसों घंटे market", "Competition"]},
                      {"icon": "ASIA", "title": "Global Investors", "col": "cyan", "at": "asia", "lines": ["Asia, Europe", "अपने time पर trade"]}],
             "foot": {"text": "Demand + Competition = 23/5", "at": "yaani demand"}}},
  {"tts": "India के time में देखें, तो पहले US stocks, दोपहर ढाई बजे के बाद ही trade होते थे। अब, सुबह साढ़े सात बजे से, अगली सुबह साढ़े छह बजे तक। यानी, हमारे market hours में भी।",
   "roman": "India ke time mein dekhein toh pehle US stocks dopahar 2:30 ke baad hi trade hote the. Ab subah 7:30 se agli subah 6:30 tak. Yaani hamare market hours mein bhi.",
   "scene": {"type": "msplit", "kicker": "IST MEIN", "title": "US Market · India Time",
             "cols": [{"icon": "16 hrs", "title": "पहले", "col": "red", "at": "pehle", "lines": ["2:30 PM – 6:30 AM", "(IST)"]},
                      {"icon": "23 hrs", "title": "अब", "col": "green", "at": "ab subah", "lines": ["7:30 AM – 6:30 AM", "(IST, अगली सुबह)"]}],
             "foot": {"text": "NSE (9:15 AM – 3:30 PM) के दौरान भी US live", "at": "hamare market"}}},
  {"tts": "जो Indian investors, apps से US stocks खरीदते हैं, उन्हें अब रात भर जागना ज़रूरी नहीं। दिन में ही, participating brokers के through trade हो सकेगा।",
   "roman": "Jo Indian investors apps se US stocks kharidte hain, unhe ab raat bhar jaagna zaroori nahi. Din mein hi participating brokers ke through trade ho sakega.",
   "scene": {"type": "mflow", "kicker": "INDIA ANGLE", "title": "Indian investors पर असर",
             "nodes": [{"label": "आप (India)", "sub": "Apps से US stocks", "col": "cyan", "at": "indian"},
                       {"label": "दिन में trade", "sub": "रात भर जागना नहीं", "col": "amber", "at": "raat bhar"},
                       {"label": "US Exchange", "sub": "Participating brokers के through", "col": "green", "at": "participating"}]}},
  {"tts": "Quick question! अभी, overnight session में, US के कुल volume का कितना हिस्सा trade होता है? A, एक percent से कम। B, दस percent। C, पचास percent।",
   "roman": "Quick question! Abhi overnight session mein US ke kul volume ka kitna hissa trade hota hai? A — 1% se kam. B — 10%. C — 50%.",
   "scene": {"type": "mquiz", "q": "Overnight session = US volume का कितना हिस्सा?", "correct": 0, "revealAt": "sahi", "answer": "A ✓ लगभग 0.9%",
             "options": [{"text": "1% से कम", "at": "1% se kam"}, {"text": "10%", "at": "b — 10%"}, {"text": "50%", "at": "c — 50%"}]}},
  {"tts": "सही जवाब, A। SEC के एक analysis के मुताबिक, लगभग शून्य दशमलव नौ percent। यानी, रात में liquidity कम।",
   "roman": "Sahi jawaab: A. SEC ke ek analysis ke mutaabik lagbhag 0.9%. Yaani raat mein liquidity kam."},
  {"tts": "अब हमारे market पर असर। US की बड़ी खबर का असर, अब हमारे market hours में ही, live US prices में दिख सकता है। तो IT और pharma जैसे, US से जुड़े sectors, global cues पर और तेज़ react कर सकते हैं।",
   "roman": "Ab hamare market par asar. US ki badi khabar ka asar ab hamare market hours mein hi live US prices mein dikh sakta hai. Toh IT aur pharma jaise US se jude sectors global cues par aur tez react kar sakte hain.",
   "scene": {"type": "nlist", "kicker": "INDIA MARKET", "title": "Nifty पर संभावित असर",
             "items": [["US cues: अब दिन में live", "badi khabar", ""], ["IT, Pharma: US से जुड़े sectors", "it aur pharma", ""],
                       ["GIFT Nifty पहले से 23.5 घंटे", "global cues", ""]]}},
  {"tts": "पर ध्यान रहे। रात में volume कम, तो spread चौड़ा, और कम trading में भी, दाम तेज़ी से हिल सकते हैं। और official closing price, अब भी New York time, शाम चार बजे ही तय होगा।",
   "roman": "Par dhyaan rahe. Raat mein volume kam, toh spread chauda, aur kam trading mein bhi daam tezi se hil sakte hain. Aur official closing price ab bhi New York time shaam 4 baje hi tay hoga.",
   "scene": {"type": "mtiles", "kicker": "RISK", "accent": "red", "title": "Night trading के ख़तरे",
             "tiles": [{"label": "OVERNIGHT VOLUME (SEC STAFF ANALYSIS)", "value": "≈ 0.9%", "col": "red", "at": "raat mein", "sub": "कम liquidity · चौड़ा spread"},
                       {"label": "OFFICIAL CLOSING PRICE", "value": "4 PM ET", "col": "amber", "at": "official", "sub": "= रात 2:30 AM IST"}],
             "src": "Sources: Nasdaq, NYSE, Reuters/SEC data via media · Dec 2026"}},
  {"tts": "क्या आप, US stocks में invest करते हो? हाँ या ना, comment में बताओ।",
   "roman": "Kya aap US stocks mein invest karte ho? Haan ya na — comment mein batao.",
   "scene": {"type": "mask", "kicker": "AAPKI BAARI",
             "lines": [{"text": "क्या आप", "y": 560, "at": "kya aap", "size": 90},
                       {"text": "US stocks में invest", "col": "amber", "y": 720, "at": "us stocks", "size": 100},
                       {"text": "करते हो?", "y": 880, "at": "karte", "size": 100},
                       {"text": "हाँ / ना → Comment", "col": "green", "y": 1120, "at": "haan", "size": 90}]}},
  {"tts": "पैसा, policy और दुनिया, आसान भाषा में। Follow करो, Indian Market Uncovered।",
   "roman": "Paisa, policy aur duniya — aasaan bhasha mein. Follow karo, IndianMarketUncovered!", "scene": END},
 ],
}
