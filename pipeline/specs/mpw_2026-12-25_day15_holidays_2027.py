# DAY 15 — Stock market holidays 2027: NSE list (25 Dec 2026, Christmas, market closed) — v5 style, real photos (Pexels), no advice.
# Facts (pages opened 25 Dec 2026):
# - NSE circular 173/2026, NSE/CMTR/78111, 22 December 2026, "Trading holidays for the calendar year 2027"
#   https://nsearchives.nseindia.com/content/circulars/CMTR78111.pdf
#   Weekday holidays (10): 26 Jan Tue Republic Day; 10 Mar Wed Id-Ul-Fitr; 22 Mar Mon Holi; 26 Mar Fri Good Friday; 14 Apr Wed Ambedkar Jayanti;
#   15 Apr Thu Ram Navami; 19 Apr Mon Mahavir Jayanti; 17 May Mon Bakri Id; 16 Jun Wed Muharram; 29 Oct Fri Diwali Laxmi Pujan (Muhurat trading that day, timings later).
#   On Saturday/Sunday (9): 6 Mar, 1 May, 15 Aug, 4 Sep, 2 Oct, 9 Oct, 30 Oct, 14 Nov, 25 Dec (Saturday). 1 January 2027 (Friday) is not in the list.
# - INDmoney (22 Dec 2026): 10 weekday + 9 weekend holidays; applies to equity and equity derivatives; BSE calendar the same;
#   5 long weekends: Holi, Good Friday, Mahavir Jayanti, Bakri Eid, Diwali; March and April have 3 weekday holidays each.
# - Devdiscourse/ANI (22 Dec 2026): 19 holidays, 10 weekday + 9 weekend; Muhurat on Friday 29 October 2027.
# Photos (Pexels free licence): 41450034 (ticker), 7947742 (stock report), 5831339 (trading screen), 14907338 (coins+notes),
#   41449998 (screen), 7873553 (phone stocks).
SEC = 'STOCK MARKET'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
NSE = 'Source: NSE circular 173/2026 (22 Dec 2026)'
SPEC = {'slug': 'mpw_2026-12-25_day15_holidays_2027', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p41450034.jpg', 'p7947742.jpg', 'p5831339.jpg', 'p14907338.jpg', 'p41449998.jpg', 'p7873553.jpg'],
 'keywords': ['holiday', 'holidays', 'market', 'nse', 'diwali', 'muhurat', 'holi', 'long weekend', 'settlement', 'january'],
 'ticker': [{'t': 'Weekday holidays 2027', 'v': '10', 'up': False}, {'t': 'Holidays on Sat/Sun 2027', 'v': '9', 'up': True},
            {'t': 'First holiday 2027', 'v': 'Tue 26 January', 'up': False}, {'t': 'Muhurat trading', 'v': 'Fri 29 October 2027', 'up': True},
            {'t': 'Long weekends 2027', 'v': '5', 'up': True}],
 'beats': [
  {'tts': 'आज Christmas पर stock market बंद है। पर twenty twenty seven में market कितने दिन बंद रहेगा? NSE ने पूरी holiday list निकाल दी है, और इसमें कुछ बातें आपको चौंका देंगी। Five ज़रूरी बातें, आसान भाषा में।',
   'roman': 'Aaj Christmas par stock market band hai. Par twenty twenty seven mein market kitne din band rahega? NSE ne poori holiday list nikaal di hai, aur ismein kuch baatein aapko chaunka dengi. Five zaroori baatein, aasaan bhasha mein.',
   'scene': {'type': 'tphoto', 'img': 'p41450034', 'fy': 0.5, 'title': 'Market holidays *2027*', 'sub': 'NSE list out · 22 December 2026', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Total in the list', 'text': '19 holidays', 'col': 'gold', 'at': 'kitne din', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'Actually on weekdays', 'text': 'Only 10', 'col': 'red', 'at': 'chaunka', 'y': 1190, 'w': 480, 'x': 795}],
             'src': NSE + ' · Photo: Pexels'}},
  sect(1, 'Point number one, असली holidays कितने?', 'Point number one, asli holidays kitne?', 'Real holidays: *how many?*'),
  {'tts': 'NSE की list में कुल nineteen holidays हैं। पर इनमें से nine तो Saturday या Sunday को पड़ रहे हैं, जब market वैसे भी बंद रहता है। तो असली weekday holidays सिर्फ़ ten हैं। जैसे इस साल Christmas Friday को आया, पर अगले साल पच्चीस December Saturday को है, तो trading का एक भी दिन नहीं जाएगा।',
   'roman': 'NSE ki list mein kul nineteen holidays hain. Par inmein se nine to Saturday ya Sunday ko pad rahe hain, jab market waise bhi band rehta hai. To asli weekday holidays sirf ten hain. Jaise is saal Christmas Friday ko aaya, par agle saal pachchees December Saturday ko hai, to trading ka ek bhi din nahi jaayega.',
   'scene': ph('p7947742', 'Only *10* weekday holidays', 1, [top('Holidays in NSE list for 2027', '19', 'gold', 'nineteen'),
             lft('On Saturday / Sunday', '9', 'green', 'saturday ya sunday'), rgt('On weekdays', '10', 'red', 'sirf ten', 'Christmas 2027: Saturday')],
             src=NSE + ' · Photo: Pexels')},
  sect(2, 'Point number two, March और April में सबसे ज़्यादा holidays।', 'Point number two, March aur April mein sabse zyaada holidays', 'March, April: *most breaks*'),
  {'tts': 'Month के हिसाब से देखो। March और April, दोनों में three-three weekday holidays हैं। March में दस को Eid, बाईस को Holi, और छब्बीस को Good Friday। April में चौदह को Ambedkar Jayanti, पंद्रह को Ram Navami, और उन्नीस को Mahavir Jayanti।',
   'roman': 'Month ke hisaab se dekho. March aur April, dono mein three-three weekday holidays hain. March mein das ko Eid, baais ko Holi, aur chhabbees ko Good Friday. April mein chaudah ko Ambedkar Jayanti, pandrah ko Ram Navami, aur unnees ko Mahavir Jayanti.',
   'scene': {'type': 'tbars', 'title': '2027: holidays *per month*', 'at': 'month ke hisaab', 'per': 0.3, 'scale': 100, 'mid': 880, 'monthY': 1235,
             'posLabel': 'On weekdays (market shut)', 'negLabel': 'On Sat/Sun',
             'data': [{'m': 'Jan', 'pos': 1, 'neg': 0}, {'m': 'Feb', 'pos': 0, 'neg': 0}, {'m': 'Mar', 'pos': 3, 'neg': 1}, {'m': 'Apr', 'pos': 3, 'neg': 0},
                      {'m': 'May', 'pos': 1, 'neg': 1}, {'m': 'Jun', 'pos': 1, 'neg': 0}, {'m': 'Jul', 'pos': 0, 'neg': 0}, {'m': 'Aug', 'pos': 0, 'neg': 1},
                      {'m': 'Sep', 'pos': 0, 'neg': 1}, {'m': 'Oct', 'pos': 1, 'neg': 3}, {'m': 'Nov', 'pos': 0, 'neg': 1}, {'m': 'Dec', 'pos': 0, 'neg': 1}],
             'src': NSE + ' · counted from the list'}},
  {'tts': 'और सबसे अलग हफ़्ता: बाईस March, Monday को Holi, और छब्बीस March, Friday को Good Friday। यानी उस हफ़्ते market में सिर्फ़ three दिन trading होगी। फिर चौदह और पंद्रह April, Wednesday और Thursday, लगातार दो दिन market बंद।',
   'roman': 'Aur sabse alag hafta: baais March, Monday ko Holi, aur chhabbees March, Friday ko Good Friday. Yaani us hafte market mein sirf three din trading hogi. Phir chaudah aur pandrah April, Wednesday aur Thursday, lagaataar do din market band.',
   'scene': ph('p5831339', 'A *3-day* trading week', 2, [top('Week of 22 March 2027', 'Only 3 trading days', 'red', 'sirf three din', 'Holi (Monday) + Good Friday (Friday)'),
             mid('14 + 15 April 2027', 'Closed 2 days in a row', 'gold', 'lagaataar')], src=NSE + ' · Photo: Pexels')},
  sect(3, 'Point number three, कितने long weekends मिलेंगे?', 'Point number three, kitne long weekends milenge?', 'How many *long weekends?*'),
  {'tts': 'Five long weekends मिलेंगे, जहाँ holiday Monday या Friday को है और market तीन दिन लगातार बंद रहेगा: Holi, Good Friday, Mahavir Jayanti, सत्रह May को Bakri Id, और Diwali। तो ये dates अभी से अपने calendar में mark कर लो।',
   'roman': 'Five long weekends milenge, jahaan holiday Monday ya Friday ko hai aur market teen din lagaataar band rahega: Holi, Good Friday, Mahavir Jayanti, satrah May ko Bakri Id, aur Diwali. To ye dates abhi se apne calendar mein mark kar lo.',
   'scene': ph('p14907338', '*5* long weekends', 3, [top('Long weekends in 2027', '5', 'green', 'five long weekends', 'Market shut 3 days in a row'),
             mid('Which ones', 'Holi · Good Friday · Mahavir Jayanti · Bakri Id · Diwali', 'gold', 'holi, good friday')],
             src=NSE + ' · INDmoney (22 Dec 2026) · Photo: Pexels', fy=0.4)},
  sect(4, 'Point number four, Diwali पर क्या होगा?', 'Point number four, Diwali par kya hoga?', 'Diwali + *Muhurat*'),
  {'tts': 'उनतीस October, Friday को Diwali Laxmi Pujan की holiday है। पर उसी दिन Muhurat trading होगी, यानी शुभ मुहूर्त पर थोड़ी देर के लिए market खुलेगा। इसकी timing NSE बाद में बताएगा। और अगले दिन, तीस October, Balipratipada, Saturday को पड़ रहा है।',
   'roman': 'Untees October, Friday ko Diwali Laxmi Pujan ki holiday hai. Par usi din Muhurat trading hogi, yaani shubh muhurat par thodi der ke liye market khulega. Iski timing NSE baad mein bataayega. Aur agle din, tees October, Balipratipada, Saturday ko pad raha hai.',
   'scene': ph('p41449998', 'Diwali: *Muhurat trading*', 4, [top('Diwali holiday', 'Friday, 29 October 2027', 'gold', 'untees october'),
             mid('Muhurat trading', 'Same day · timing to be announced', 'green', 'muhurat trading hogi')], src=NSE + ' · Photo: Pexels')},
  sect(5, 'Point number five, investors के लिए इसका मतलब?', 'Point number five, investors ke liye iska matlab?', 'What it means *for you*'),
  {'tts': 'पहली बात, एक January, Friday को market खुला रहेगा, ये list में नहीं है। Twenty twenty seven की पहली holiday है छब्बीस January, Tuesday, Republic Day। दूसरी बात, holiday के दिन settlement नहीं होता, तो holiday से ठीक पहले बेचे गए shares का पैसा अगले working day पर ही आएगा।',
   'roman': 'Pehli baat, ek January, Friday ko market khula rahega, ye list mein nahi hai. Twenty twenty seven ki pehli holiday hai chhabbees January, Tuesday, Republic Day. Doosri baat, holiday ke din settlement nahi hota, to holiday se theek pehle beche gaye shares ka paisa agle working day par hi aayega.',
   'scene': ph('p7873553', 'Plan around *holidays*', 5, [lft('1 January 2027 (Friday)', 'Market open', 'green', 'khula rahega'),
             rgt('First holiday', '26 January (Tuesday)', 'red', 'pehli holiday'),
             {'label': 'Holiday = no settlement', 'text': 'Money comes next working day', 'col': 'gold', 'at': 'settlement', 'x': 540, 'y': 1040, 'w': 820}],
             src=NSE + ' · Photo: Pexels')},
  {'tts': 'तो ये list save कर लो, साल भर काम आएगी। ये सिर्फ़ information है, कोई advice नहीं। Comment में बताओ, आप Diwali की Muhurat trading देखते हो या नहीं?',
   'roman': 'To ye list save kar lo, saal bhar kaam aayegi. Ye sirf information hai, koi advice nahi. Comment mein bataao, aap Diwali ki Muhurat trading dekhte ho ya nahi?',
   'scene': {'type': 'vcta', 'lines': [{'text': '*Save* the 2027 list', 'y': 480, 'at': 'save kar lo', 'size': 76, 'hi': 'amber'},
                                     {'text': '10 weekday holidays · 5 long weekends', 'y': 640, 'at': 'saal bhar', 'size': 50},
                                     {'text': 'Do you watch *Muhurat trading?*', 'y': 820, 'at': 'comment', 'size': 60, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
