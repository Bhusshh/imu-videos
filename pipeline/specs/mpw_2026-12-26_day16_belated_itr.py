# DAY 16 — Belated ITR last date 31 December 2026 (AY 2026-27) — v5 style, real photos (Pexels), no advice.
# Facts (pages opened 26 Dec 2026):
# - Taxaj (2 Dec 2026) https://www.taxaj.com/learn/belated-revised-itr-ay-2026-27-section-234i-fee/ : belated return AY 2026-27 last date
#   31 December 2026 (Thursday), s.139(4); late fee s.234F Rs 1,000 if total income up to Rs 5 lakh, else Rs 5,000; revised return s.139(5)
#   till 31 March 2027 (Wednesday), from 1 January 2027 fee s.234-I Rs 1,000 / Rs 5,000; most losses other than house property loss cannot be
#   carried forward from a belated return; non-filers after 31 Dec only updated return s.139(8A): additional tax, cannot claim a refund.
# - Business Today (26 Nov 2026): belated deadline unchanged at 31 December 2026 "or earlier if your assessment is completed first";
#   revised return between 1 January and 31 March attracts fee; after that ITR-U with additional tax.
# - StudyCafe (12 Dec 2026): 234A interest 1% per month on outstanding tax; belated return cannot carry forward business/capital losses;
#   cannot switch to the old tax regime in a belated return.
# - Angel One (Aug 2026): refunds admissible through a belated return, processed later.
# - CareerIndia (9 Dec 2026): e-verify within 30 days of filing, else filing date becomes verification date.
# - NewsKarnataka (10 Dec 2026): ITR-U "cannot be used to claim a refund".
# Photos (Pexels free licence): 8962478 (tax deadline note), 14907338 (rupee notes+coins), 6863279 (tax letters), 6863337 (tax cards),
#   7873553 (phone stocks), 7821688 (calculator + magnifier). Cards dec_cal.png / itr_dates.png made by us (pipeline/extras/day16_cards.py).
SEC = 'INCOME TAX'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src, fy=0.5, **kw):
    d = {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
    d.update(kw); return d
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def mid(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1280, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
TAX = 'Source: Income-tax Act s.139(4), 234F · Taxaj (2 Dec 2026)'
SPEC = {'slug': 'mpw_2026-12-26_day16_belated_itr', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p8962478.jpg', 'p14907338.jpg', 'p6863279.jpg', 'p6863337.jpg', 'p7873553.jpg', 'p7821688.jpg', 'dec_cal.png', 'itr_dates.png'],
 'keywords': ['itr', 'return', 'late fee', 'refund', 'december', 'january', 'loss', 'revised', 'interest', 'tax'],
 'ticker': [{'t': 'Belated ITR last date', 'v': 'Thu 31 December 2026', 'up': False}, {'t': 'Late fee (income up to ₹5 lakh)', 'v': '₹1,000', 'up': False},
            {'t': 'Late fee (above ₹5 lakh)', 'v': '₹5,000', 'up': False}, {'t': 'Revised return (with fee)', 'v': 'till 31 March 2027', 'up': True},
            {'t': 'Days left', 'v': '5', 'up': False}],
 'beats': [
  {'tts': 'Income tax return अभी तक file नहीं किया? सिर्फ़ five दिन बचे हैं। इकत्तीस December के बाद ये रास्ता बंद, और refund का पैसा भी अटक सकता है। Share market investors के लिए एक extra बात भी है। Five ज़रूरी बातें, आसान भाषा में।',
   'roman': 'Income tax return abhi tak file nahi kiya? Sirf five din bache hain. Ikattees December ke baad ye raasta band, aur refund ka paisa bhi atak sakta hai. Share market investors ke liye ek extra baat bhi hai. Five zaroori baatein, aasaan bhasha mein.',
   'scene': {'type': 'tphoto', 'img': 'p8962478', 'fy': 0.6, 'title': 'ITR: only *5 days* left', 'sub': 'Belated return · AY 2026-27', 'cy': 770, 'h': 520,
             'stats': [{'label': 'Last date', 'text': '31 December', 'col': 'red', 'at': 'ikattees december', 'y': 1190, 'w': 480, 'x': 285},
                       {'label': 'After that', 'text': 'Refund stuck', 'col': 'gold', 'at': 'refund ka paisa', 'y': 1190, 'w': 480, 'x': 795}],
             'src': TAX + ' · Photo: Pexels'}},
  sect(1, 'Point number one, last date क्या है?', 'Point number one, last date kya hai?', 'Last date: *31 December*'),
  {'tts': 'Financial year twenty twenty-five twenty-six की income का return, जो time पर file नहीं हुआ, उसे belated return कहते हैं, यानी देर से भरा गया return। इसकी last date है इकत्तीस December, Thursday। और अगर income tax department ने आपका assessment पहले ही पूरा कर दिया, तो ये मौका उससे पहले ही ख़त्म।',
   'roman': 'Financial year twenty twenty-five twenty-six ki income ka return, jo time par file nahi hua, use belated return kehte hain, yaani der se bhara gaya return. Iski last date hai ikattees December, Thursday. Aur agar income tax department ne aapka assessment pehle hi poora kar diya, to ye mauka usse pehle hi khatam.',
   'scene': ph('dec_cal', 'Belated ITR: *Thursday 31 December*', 1, [mid('Or earlier', 'If your assessment is completed first', 'gold', 'assessment')],
               'Source: Income-tax Act s.139(4) · Taxaj, Business Today', fy=0.5, cy=780, w=820, h=712, zoom=0, nograd=True)},
  sect(2, 'Point number two, late fee कितनी लगेगी?', 'Point number two, late fee kitni lagegi?', 'Late fee: *how much?*'),
  {'tts': 'Late fee income के हिसाब से है। Total income five lakh rupaye तक है, तो one thousand rupaye। Five lakh से ज़्यादा है, तो five thousand rupaye। और अगर कोई tax बाकी है, तो उस पर one percent हर महीने interest भी लगेगा।',
   'roman': 'Late fee income ke hisaab se hai. Total income five lakh rupaye tak hai, to one thousand rupaye. Five lakh se zyaada hai, to five thousand rupaye. Aur agar koi tax baaki hai, to us par one percent har mahine interest bhi lagega.',
   'scene': ph('p14907338', 'Late fee: *₹1,000 or ₹5,000*', 2, [lft('Income up to ₹5 lakh', '₹1,000', 'gold', 'one thousand'),
             rgt('Income above ₹5 lakh', '₹5,000', 'red', 'five thousand rupaye'), top('Tax still unpaid?', '+1% interest per month', 'red', 'one percent')],
             'Source: s.234F, 234A · Taxaj, StudyCafe · Photo: Pexels', fy=0.4)},
  {'tts': 'Example लो। Rahul की income eight lakh rupaye है, और उसका ten thousand rupaye TDS ज़्यादा कट गया। अब return भरेगा तो five thousand late fee लगेगी, पर ten thousand का refund claim कर पाएगा। नहीं भरा, तो refund का रास्ता लगभग बंद।',
   'roman': 'Example lo. Rahul ki income eight lakh rupaye hai, aur uska ten thousand rupaye TDS zyaada kat gaya. Ab return bharega to five thousand late fee lagegi, par ten thousand ka refund claim kar paayega. Nahi bhara, to refund ka raasta lagbhag band.',
   'scene': ph('p6863279', 'Example: *Rahul*', 2, [top('Income ₹8 lakh · extra TDS cut', '₹10,000', 'gold', 'ten thousand rupaye', 'EXAMPLE · illustrative'),
             lft('Late fee', '₹5,000', 'red', 'late fee lagegi'), rgt('Refund he can claim', '₹10,000', 'green', 'refund claim')],
             'Illustrative example · not real data · Photo: Pexels', fy=0.5)},
  sect(3, 'Point number three, इकत्तीस December के बाद क्या?', 'Point number three, ikattees December ke baad kya?', 'After 31 December: *what?*'),
  {'tts': 'Belated return में refund claim कर सकते हो, बस थोड़ा late आता है। पर इकत्तीस December के बाद, जिसने return file ही नहीं किया, उसके पास सिर्फ़ updated return, यानी ITR-U बचेगा। उसमें extra tax देना पड़ता है, और refund claim नहीं कर सकते।',
   'roman': 'Belated return mein refund claim kar sakte ho, bas thoda late aata hai. Par ikattees December ke baad, jisne return file hi nahi kiya, uske paas sirf updated return, yaani ITR-U bachega. Usmein extra tax dena padta hai, aur refund claim nahi kar sakte.',
   'scene': ph('p6863337', 'Miss it = *no refund*', 3, [top('Till 31 December', 'Refund can be claimed', 'green', 'refund claim kar sakte'),
             mid('After 31 December', 'Only ITR-U: extra tax, no refund', 'red', 'itr-u')], 'Source: s.139(8A) · Taxaj, NewsKarnataka · Photo: Pexels', fy=0.5)},
  sect(4, 'Point number four, share market investors ध्यान दो।', 'Point number four, share market investors dhyaan do.', 'Investors: *your losses*'),
  {'tts': 'Shares या mutual funds में loss हुआ था, तो वो loss आगे के सालों में profit से adjust हो सकता है, पर तभी जब return due date तक file हुआ हो। Belated return में capital loss और business loss आगे carry forward नहीं होता। और belated return में old tax regime भी नहीं चुन सकते।',
   'roman': 'Shares ya mutual funds mein loss hua tha, to wo loss aage ke saalon mein profit se adjust ho sakta hai, par tabhi jab return due date tak file hua ho. Belated return mein capital loss aur business loss aage carry forward nahi hota. Aur belated return mein old tax regime bhi nahi chun sakte.',
   'scene': ph('p7873553', 'Late return: *loss is lost*', 4, [top('Capital loss · business loss', 'Not carried forward', 'red', 'carry forward nahi'),
             mid('Tax regime in a belated return', 'Old regime not allowed', 'gold', 'old tax regime')], 'Source: Taxaj, StudyCafe (December 2026) · Photo: Pexels', fy=0.5)},
  sect(5, 'Point number five, return भरा है पर गलती है?', 'Point number five, return bhara hai par galti hai?', 'Filed, but *a mistake?*'),
  {'tts': 'जिन्होंने return भर दिया है पर उसमें गलती है, वो revised return भर सकते हैं। इकत्तीस December तक कोई fee नहीं। एक January से इकत्तीस March तक भी revise कर सकते हो, पर fee लगेगी, one thousand या five thousand rupaye, income के हिसाब से। और return भरने के thirty दिन के अंदर e-verify ज़रूर करो।',
   'roman': 'Jinhone return bhar diya hai par usmein galti hai, wo revised return bhar sakte hain. Ikattees December tak koi fee nahi. Ek January se ikattees March tak bhi revise kar sakte ho, par fee lagegi, one thousand ya five thousand rupaye, income ke hisaab se. Aur return bharne ke thirty din ke andar e-verify zaroor karo.',
   'scene': ph('p7821688', 'Revised return: *fix it free*', 5, [top('Revise till 31 December', 'No fee', 'green', 'koi fee nahi'),
             lft('1 January to 31 March 2027', '₹1,000 / ₹5,000', 'red', 'fee lagegi', 'Section 234-I'), rgt('After filing', 'e-verify in 30 days', 'gold', 'e-verify')],
             'Source: s.139(5), 234-I · Taxaj, Business Today · CareerIndia · Photo: Pexels', fy=0.5)},
  {'tts': 'तो ये dates याद रखो। इकत्तीस December तक belated return, और बिना fee revised return। एक January से इकत्तीस March तक revised return, fee के साथ। ये सिर्फ़ information है, कोई tax advice नहीं, ज़रूरत हो तो किसी CA से बात करो।',
   'roman': 'To ye dates yaad rakho. Ikattees December tak belated return, aur bina fee revised return. Ek January se ikattees March tak revised return, fee ke saath. Ye sirf information hai, koi tax advice nahi, zaroorat ho to kisi CA se baat karo.',
   'scene': {'type': 'tphoto', 'img': 'itr_dates', 'fy': 0.5, 'title': 'Save these *dates*', 'cy': 860, 'w': 860, 'h': 746, 'zoom': 0, 'nograd': True, 'section': SEC,
             'stats': [], 'src': 'Source: Taxaj (2 Dec 2026), Business Today (26 Nov 2026) · Not tax advice'}},
  {'tts': 'ये reel उस दोस्त को भेजो जिसका return अभी तक pending है। Comment में बताओ, आपने ITR file कर दिया?',
   'roman': 'Ye reel us dost ko bhejo jiska return abhi tak pending hai. Comment mein bataao, aapne ITR file kar diya?',
   'scene': {'type': 'vcta', 'lines': [{'text': '*Send* this to a friend', 'y': 480, 'at': 'ye reel', 'size': 76, 'hi': 'amber'},
                                     {'text': 'whose ITR is still pending', 'y': 640, 'at': 'pending', 'size': 54},
                                     {'text': 'Have you *filed your ITR?*', 'y': 820, 'at': 'comment', 'size': 60, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not tax or investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
