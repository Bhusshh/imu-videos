# DAY 17 — 1 January 2027 se badlenge ye 5 money rules — v5 style, real photos (Pexels), no advice.
# Facts (pages opened 28 Dec 2026):
# - Goodreturns (21 Dec 2026): HDFC Bank stops SMS for UPI payments up to Rs 500 from 1 January 2027, ICICI from 7 January, Axis from 15 January;
#   email alerts continue; RBI has not ordered banks to stop SMS, Rs 500 or less is the bank's option.
# - RBI press release 2026-2027/827 (6 Aug 2026) + RBI Commercial Banks Responsible Business Conduct Fourth Amendment Directions 2026
#   (RBI/2026-27/223): effective 1 January 2027; recovery agent may contact/visit only between 08:00 and 19:00 hours; recovery agency
#   details intimated at least one day prior to the first visit.
# - Outlook Money (21 Dec 2026): digital fraud losses up to Rs 50,000 -> 85% of net loss or Rs 25,000 whichever is lower; report to bank and
#   cybercrime portal / 1930 within five calendar days (WellthRise 18 Dec 2026: applies to transactions on or after 1 January 2027).
#   SBI from 2 January 2027: annual charge on select RuPay debit cards linked to salary accounts converted to regular: Rs 800 + GST Platinum,
#   Rs 1,200 + GST Select. Revised ITR (AY 2026-27) after 31 December 2026: fee Rs 1,000 (income up to Rs 5 lakh) / Rs 5,000 (above).
# - Sunday Guardian (20 Dec 2026): "no confirmed universal new UPI transaction fee" for person-to-person payments from 1 January 2027.
# Photos (Pexels free licence): 12935064 (QR scan), 32944547 (phone notifications), 7580851 (man on phone), 35190583 (RBI Mumbai, Abhishek Pal),
#   4691470 (card in hand), 6863279 (tax forms), 14907337 (rupee notes). Cards jan_cal.png / jan_dates.png made by us (pipeline/extras/day17_cards.py).
SEC = 'NEW RULES · JANUARY 2027'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5, **kw):
    d = {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
    d.update(kw); return d
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
OM = 'Source: Outlook Money (21 Dec 2026)'
SPEC = {'slug': 'mpw_2026-12-28_day17_jan_rules', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p12935064.jpg', 'p32944547.jpg', 'p7580851.jpg', 'p35190583.jpg', 'p4691470.jpg', 'p6863279.jpg', 'p14907337.jpg', 'jan_cal.png', 'jan_dates.png'],
 'keywords': ['january', 'sms', 'upi', 'recovery', 'fraud', 'sbi', 'card', 'itr', 'fee', 'charge', 'rbi'],
 'ticker': [{'t': 'HDFC: UPI SMS up to ₹500', 'v': 'stops 1 January', 'up': False}, {'t': 'ICICI Bank', 'v': '7 January', 'up': False},
            {'t': 'Axis Bank', 'v': '15 January', 'up': False}, {'t': 'Recovery calls (RBI)', 'v': '8 AM–7 PM only', 'up': True},
            {'t': 'SBI RuPay card charge', 'v': 'from 2 January', 'up': False}],
 'beats': [
  {'tts': 'नया साल, नए rules! एक January से आपके bank, UPI और loan से जुड़े कुछ rules बदल रहे हैं। और एक बात जो WhatsApp पर घूम रही है, वो सच भी नहीं है। Five बदलाव, आसान भाषा में, आख़िर तक सुनो।',
   'roman': 'Naya saal, naye rules! Ek January se aapke bank, UPI aur loan se jude kuch rules badal rahe hain. Aur ek baat jo WhatsApp par ghoom rahi hai, wo sach bhi nahi hai. Five badlaav, aasaan bhasha mein, aakhir tak suno.',
   'scene': {'type': 'tphoto', 'img': 'p12935064', 'fy': 0.5, 'title': 'From *1 January*: new money rules', 'sub': 'Bank · UPI · Loan · Card · Tax', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Rules changing', 'text': '5', 'col': 'gold', 'at': 'rules badal', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'WhatsApp forward', 'text': 'Not true', 'col': 'red', 'at': 'sach bhi nahi', 'y': 1190, 'w': 480, 'x': 795}],
             'src': OM + ', Goodreturns, RBI · Photo: Pexels'}},
  sect(1, 'Point number one, UPI का SMS बंद?', 'Point number one, UPI ka SMS band?', 'UPI SMS: *stopping?*'),
  {'tts': 'HDFC Bank एक January से, five hundred rupaye तक के UPI payment पर SMS भेजना बंद कर रहा है। ICICI Bank सात January से, और Axis Bank पंद्रह January से। Email alert आते रहेंगे। तो bank app में notifications on रखो, और email ज़रूर register करो, ताकि हर rupee पर नज़र रहे।',
   'roman': 'HDFC Bank ek January se, five hundred rupaye tak ke UPI payment par SMS bhejna band kar raha hai. ICICI Bank saat January se, aur Axis Bank pandrah January se. Email alert aate rahenge. To bank app mein notifications on rakho, aur email zaroor register karo, taaki har rupee par nazar rahe.',
   'scene': ph('p32944547', 'UPI up to ₹500: *no SMS*', 1, [top('HDFC Bank · from 1 January', 'No SMS for UPI up to ₹500', 'red', 'sms bhejna band', 'Email alerts continue'),
             lft('ICICI Bank', '7 January', 'gold', 'icici bank'), rgt('Axis Bank', '15 January', 'gold', 'axis bank')],
             'Source: Goodreturns (21 Dec 2026), Outlook Money · Photo: Pexels', fy=0.5)},
  sect(2, 'Point number two, loan recovery वालों के calls।', 'Point number two, loan recovery waalon ke calls.', 'Loan recovery: *new rules*'),
  {'tts': 'Loan की EMI miss हो गई, तो recovery agent अब सिर्फ़ सुबह आठ बजे से शाम सात बजे के बीच ही call या visit कर सकता है। और पहली visit से कम से कम एक दिन पहले, bank को बताना होगा कि कौन सी agency आएगी। ये RBI के नए rules हैं, एक January से।',
   'roman': 'Loan ki EMI miss ho gayi, to recovery agent ab sirf subah aath baje se shaam saat baje ke beech hi call ya visit kar sakta hai. Aur pehli visit se kam se kam ek din pehle, bank ko batana hoga ki kaun si agency aayegi. Ye RBI ke naye rules hain, ek January se.',
   'scene': ph('p7580851', 'Recovery calls: *8 AM to 7 PM*', 2, [top('Calls or visits only between', '8 AM and 7 PM', 'green', 'aath baje'),
             mid('Before the first visit', 'Agency details 1 day before', 'gold', 'ek din pehle')],
             'Source: RBI press release 2026-2027/827 (6 August 2026) · Photo: Pexels', fy=0.4)},
  sect(3, 'Point number three, online fraud हुआ तो?', 'Point number three, online fraud hua to?', 'Online fraud: *money back?*'),
  {'tts': 'Online fraud में छोटा loss हुआ, fifty thousand rupaye तक, तो RBI के नए framework में loss का eighty-five percent, या twenty-five thousand rupaye, जो भी कम हो, वापस मिल सकता है। शर्त ये है, five दिन के अंदर bank को बताओ, और cyber helpline one nine three zero पर complaint करो।',
   'roman': 'Online fraud mein chhota loss hua, fifty thousand rupaye tak, to RBI ke naye framework mein loss ka eighty-five percent, ya twenty-five thousand rupaye, jo bhi kam ho, waapas mil sakta hai. Shart ye hai, five din ke andar bank ko bataao, aur cyber helpline one nine three zero par complaint karo.',
   'scene': ph('p35190583', 'Fraud loss: *85% back*', 3, [top('Report within', '5 days · call 1930', 'red', 'five din'),
             lft('Loss up to ₹50,000', '85% back', 'green', 'eighty-five'), rgt('Maximum', '₹25,000', 'gold', 'twenty-five thousand')],
             'Source: Outlook Money, WellthRise (Dec 2026) · Photo: Abhishek Pal, Pexels', fy=0.12)},
  sect(4, 'Point number four, SBI debit card वालों के लिए।', 'Point number four, SBI debit card waalon ke liye.', 'SBI RuPay card: *new charge*'),
  {'tts': 'SBI के कुछ RuPay debit cards, जो salary account से जुड़े थे, और अब वो account regular बन गया है, उन पर दो January से yearly charge लगेगा। Platinum card पर eight hundred rupaye plus GST, और Select card पर twelve hundred rupaye plus GST। अपना card type एक बार check कर लो।',
   'roman': 'SBI ke kuch RuPay debit cards, jo salary account se jude the, aur ab wo account regular ban gaya hai, un par do January se yearly charge lagega. Platinum card par eight hundred rupaye plus GST, aur Select card par twelve hundred rupaye plus GST. Apna card type ek baar check kar lo.',
   'scene': ph('p4691470', 'SBI RuPay card: *yearly charge*', 4, [top('From 2 January', 'Salary account turned regular', 'gold', 'do january'),
             lft('Platinum card', '₹800 + GST', 'red', 'eight hundred'), rgt('Select card', '₹1,200 + GST', 'red', 'twelve hundred')],
             OM + ' · Photo: Pexels', fy=0.4)},
  sect(5, 'Point number five, ITR में गलती रह गई?', 'Point number five, ITR mein galti reh gayi?', 'Revised ITR: *fee starts*'),
  {'tts': 'इस साल का income tax return भर दिया, पर उसमें गलती है, तो इकत्तीस December तक बिना fee सुधार लो। एक January के बाद revised return पर fee लगेगी। Five lakh तक की income पर one thousand rupaye, उससे ज़्यादा पर five thousand rupaye।',
   'roman': 'Is saal ka income tax return bhar diya, par usmein galti hai, to ikattees December tak bina fee sudhaar lo. Ek January ke baad revised return par fee lagegi. Five lakh tak ki income par one thousand rupaye, usse zyaada par five thousand rupaye.',
   'scene': ph('p6863279', 'Revised ITR: *fee from 1 January*', 5, [top('Till 31 December', 'Fix it free', 'green', 'bina fee'),
             lft('Income up to ₹5 lakh', '₹1,000', 'gold', 'one thousand'), rgt('Income above ₹5 lakh', '₹5,000', 'red', 'five thousand')],
             OM + ' · Photo: Pexels', fy=0.5)},
  {'tts': 'और वो WhatsApp वाली बात, कि एक January से हर UPI payment पर charge लगेगा? अभी तक आम लोगों के आपस के UPI payment पर ऐसा कोई नया charge confirm नहीं हुआ है। तो forward करने से पहले check करो।',
   'roman': 'Aur wo WhatsApp waali baat, ki ek January se har UPI payment par charge lagega? Abhi tak aam logon ke aapas ke UPI payment par aisa koi naya charge confirm nahi hua hai. To forward karne se pehle check karo.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p14907337', 'fy': 0.5, 'title': 'UPI fee from 1 January? *Not confirmed*', 'cy': 680, 'h': 400, 'section': 'FACT CHECK',
             'stats': [top('Person-to-person UPI', 'No new fee confirmed', 'green', 'koi naya charge'), mid('Before you forward', 'Check first', 'gold', 'forward karne')],
             'src': 'Source: Sunday Guardian (20 Dec 2026) · Photo: Pexels'}},
  {'tts': 'ये रही January की dates, एक, दो, सात और पंद्रह January।',
   'roman': 'Ye rahi January ki dates, ek, do, saat aur pandrah January.',
   'scene': {'type': 'tphoto', 'img': 'jan_cal', 'fy': 0.5, 'title': 'January 2027: *mark these*', 'cy': 800, 'w': 820, 'h': 683, 'zoom': 0, 'nograd': True, 'section': SEC,
             'stats': [], 'src': 'Source: Goodreturns, Outlook Money, RBI'}},
  {'tts': 'तो याद रखो। एक January को SMS, loan recovery, fraud और ITR वाले बदलाव। दो January को SBI card का charge। सात January को ICICI, और पंद्रह January को Axis का SMS बदलाव। ये सिर्फ़ information है, कोई advice नहीं।',
   'roman': 'To yaad rakho. Ek January ko SMS, loan recovery, fraud aur ITR waale badlaav. Do January ko SBI card ka charge. Saat January ko ICICI, aur pandrah January ko Axis ka SMS badlaav. Ye sirf information hai, koi advice nahi.',
   'scene': {'type': 'tphoto', 'img': 'jan_dates', 'fy': 0.5, 'title': 'Save these *dates*', 'cy': 860, 'w': 860, 'h': 821, 'zoom': 0, 'nograd': True, 'section': SEC,
             'stats': [], 'src': 'Source: Goodreturns, Outlook Money (21 Dec 2026), RBI · Not financial advice'}},
  {'tts': 'ये reel family group में भेजो, ताकि सबको पता रहे। Comment में बताओ, आपका bank कौन सा है?',
   'roman': 'Ye reel family group mein bhejo, taaki sabko pata rahe. Comment mein bataao, aapka bank kaun sa hai?',
   'scene': {'type': 'vcta', 'lines': [{'text': '*Send* this to your', 'y': 480, 'at': 'ye reel', 'size': 76, 'hi': 'amber'},
                                     {'text': 'family group', 'y': 640, 'at': 'family group', 'size': 60},
                                     {'text': 'Which is *your bank?*', 'y': 820, 'at': 'comment', 'size': 60, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not financial or investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
