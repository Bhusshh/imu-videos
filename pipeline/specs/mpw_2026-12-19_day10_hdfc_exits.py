# DAY 10 — HDFC Bank: top officers ja rahe hain, phir bhi share +27%? (19 Dec 2026) — v5 style, real photos, real OHLC. No advice.
# Facts (pages opened 19 Dec 2026):
# - CEO Sashidhar Jagdishan: term ended 26 Oct 2026, did not seek reappointment (SEC 6-K, CNBC-TV18/TradingView).
# - Anup Bagchi MD & CEO from 27 Oct 2026, 3 yrs, RBI approval 1 Oct; ex MD&CEO ICICI Prudential Life; first outsider (Business Standard, 6-K).
# - CFO Srinivasan Vaidyanathan retired 30 Nov 2026; Puneet Sharma (ex Axis Bank CFO) from 1 Dec (Sahi, Kotak Neo).
# - Deputy MD Kaizad Bharucha exits 31 Dec 2026, filing gives no reason, no successor disclosed (Free Press Journal, BW Businessworld).
# - Rakesh Singh resigned "to pursue other interests", last day 28 Feb 2027; private banking ~Rs 7 lakh cr as of 31 May 2026 (Kotak Neo, FPJ).
# - Bank spokesperson: leadership transitions are routine (FPJ 7 Dec).
# - Prices: daily OHLC, NSE — Yahoo Finance, cross-checked with Twelve Data, Trendlyne, TickJournal. 26 Oct close 688.05 -> 18 Dec 876.45 = +27.4%.
#   Weekly candles below are built from those daily values (first open, highest high, lowest low, last close).
# - Weights 30 Nov 2026 factsheets: Nifty 50 11.09%, Nifty Bank 19.36% (NSE Indices).
# - Q2 FY27 standalone PAT 19,609.96 cr vs 18,641.28 cr (+5.2%); GNPA 1.11% vs 1.24% (ForgeUp summary of BSE filing, FPJ).
SEC = 'STOCK MARKET'
TICKER = [{'t': 'HDFC Bank 18 Dec', 'v': '₹876.45 (-0.12%)', 'up': False}, {'t': 'Nifty 50 18 Dec', 'v': '25,728.55 (+0.27%)', 'up': True},
          {'t': 'Sensex 18 Dec', 'v': '83,654.40 (+0.08%)', 'up': True}]
def k(l, o, h, lo, c): return {'l': l, 'o': o, 'h': h, 'l2': lo, 'c': c}
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def grid(stats):
    P = [(285, 985), (795, 985), (285, 1215), (795, 1215)]
    return [dict(s, x=x, y=y, w=480) for s, (x, y) in zip(stats, P)]
SPEC = {'slug': 'mpw_2026-12-19_day10_hdfc_exits', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['bse.jpg', 'p33813215.jpg', 'p7947742.jpg', 'p35190583.jpg', 'p14907311.jpg', 'p7873553.jpg', 'hdfclogo.png'],
 'keywords': ['hdfc', 'share', 'ceo', 'cfo', 'nifty', 'sip', 'profit', 'resign', 'investors'],
 'ticker': TICKER,
 'beats': [
  {'tts': 'HDFC Bank के top officers एक के बाद एक जा रहे हैं। फिर भी share, October के आख़िर से twenty seven percent ऊपर! ये चल क्या रहा है?',
   'roman': 'HDFC Bank ke top officers ek ke baad ek jaa rahe hain. Phir bhi share, October ke aakhir se twenty seven percent upar! Ye chal kya raha hai?',
   'scene': {'type': 'tlogo', 'logo': 'hdfclogo', 'img': 'bse', 'title': 'Officers *OUT*, share *UP?*',
             'stats': [{'label': 'Top officers', 'text': '4 exits', 'col': 'red', 'at': 'ek ke baad', 'y': 1180, 'sub': 'Oct 2026 – Feb 2027'},
                       {'label': 'Share (26 Oct → 18 Dec)', 'text': '+27%', 'col': 'green', 'at': 'twenty seven', 'y': 1180, 'sub': '₹688.05 → ₹876.45'}],
             'src': 'Source: NSE prices, Yahoo Finance · Photo: BSE, Wikimedia · Logo sirf pehchaan ke liye'}},
  sect(1, 'Point number one, कौन-कौन जा रहा है?', 'Point number one, kaun kaun jaa raha hai?', 'कौन-कौन *जा रहा है?*'),
  {'tts': 'CEO Sashidhar Jagdishan, twenty six October को गए। CFO, यानी पैसों का हिसाब देखने वाले, thirty November को retire हुए। Deputy MD Kaizad Bharucha का आख़िरी दिन है thirty one December। और अब Rakesh Singh, जो अमीर ग्राहकों का करीब seven lakh crore rupees संभालने वाला business देखते हैं, वो twenty eight February को जाएँगे।',
   'roman': 'CEO Sashidhar Jagdishan, twenty six October ko gaye. CFO, yaani paison ka hisaab dekhne waale, thirty November ko retire hue. Deputy MD Kaizad Bharucha ka aakhri din hai thirty one December. Aur ab Rakesh Singh, jo ameer graahakon ka kareeb seven lakh crore rupees sambhaalne waala business dekhte hain, wo twenty eight February ko jaayenge.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p33813215', 'title': '4 bade *exits*', 'cy': 650, 'h': 370, 'step': '1/5', 'section': SEC,
             'stats': grid([{'label': 'CEO · S. Jagdishan', 'text': '26 Oct', 'col': 'red', 'at': 'ceo sashidhar', 'sub': 'Term poora'},
                       {'label': 'CFO · S. Vaidyanathan', 'text': '30 Nov', 'col': 'red', 'at': 'cfo, yaani', 'sub': 'Retire'},
                       {'label': 'Deputy MD · K. Bharucha', 'text': '31 Dec', 'col': 'red', 'at': 'deputy md', 'sub': 'Aakhri din'},
                       {'label': 'Pvt banking · R. Singh', 'text': '28 Feb 2027', 'col': 'red', 'at': 'rakesh singh', 'sub': 'Resign kiya'}]),
             'src': 'Source: SEC filing · Kotak Neo · Free Press Journal'}},
  sect(2, 'Point number two, जा क्यों रहे हैं?', 'Point number two, jaa kyon rahe hain?', 'जा *क्यों रहे हैं?*'),
  {'tts': 'Official जवाब सुनो। CEO ने खुद दोबारा term नहीं माँगा। CFO retire हुए। Rakesh Singh ने कहा, दूसरे काम करने हैं। और Deputy MD के जाने की वजह, bank ने filing में बताई ही नहीं। Bank कहता है, बड़ी company में ऐसे बदलाव normal हैं। इससे ज़्यादा officially कुछ नहीं बताया।',
   'roman': 'Official jawaab suno. CEO ne khud dobara term nahi maanga. CFO retire hue. Rakesh Singh ne kaha, doosre kaam karne hain. Aur Deputy MD ke jaane ki wajah, bank ne filing mein bataayi hi nahi. Bank kehta hai, badi company mein aise badlaav normal hain. Isse zyaada officially kuchh nahi bataaya.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p7947742', 'title': 'Official *wajah*', 'cy': 650, 'h': 370, 'step': '2/5', 'section': SEC,
             'stats': grid([{'label': 'CEO', 'text': 'Naya term nahi', 'col': 'gold', 'at': 'ceo ne'},
                       {'label': 'CFO', 'text': 'Retirement', 'col': 'gold', 'at': 'cfo retire'},
                       {'label': 'Rakesh Singh', 'text': 'Other interests', 'col': 'gold', 'at': 'rakesh singh'},
                       {'label': 'Deputy MD', 'text': 'Wajah nahi batayi', 'col': 'red', 'at': 'deputy md'}]),
             'src': 'Source: exchange filings, via Free Press Journal, Kotak Neo'}},
  sect(3, 'Point number three, नए लोग कौन हैं?', 'Point number three, naye log kaun hain?', 'नए लोग *कौन हैं?*'),
  {'tts': 'नए CEO हैं Anup Bagchi, twenty seven October से, three साल के लिए। वो ICICI Prudential Life से आए हैं, और HDFC Bank के पहले बाहर वाले CEO हैं। नए CFO Puneet Sharma, Axis Bank से। जैसे cricket team में नया captain आए, तो team भी थोड़ी बदलती है। पर Deputy MD और Rakesh Singh की जगह कौन आएगा, ये अभी नहीं बताया।',
   'roman': 'Naye CEO hain Anup Bagchi, twenty seven October se, three saal ke liye. Wo ICICI Prudential Life se aaye hain, aur HDFC Bank ke pehle baahar waale CEO hain. Naye CFO Puneet Sharma, Axis Bank se. Jaise cricket team mein naya captain aaye, to team bhi thodi badalti hai. Par Deputy MD aur Rakesh Singh ki jagah kaun aayega, ye abhi nahi bataaya.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p35190583', 'fy': 0.3, 'title': 'Nayi *team*', 'cy': 650, 'h': 370, 'step': '3/5', 'section': SEC,
             'stats': grid([{'label': 'Naye CEO (27 Oct se)', 'text': 'Anup Bagchi', 'col': 'green', 'at': 'anup bagchi', 'sub': 'Pehle: ICICI Pru Life'},
                       {'label': 'Naye CFO (1 Dec se)', 'text': 'Puneet Sharma', 'col': 'green', 'at': 'puneet sharma', 'sub': 'Pehle: Axis Bank'},
                       {'label': 'Deputy MD ki jagah', 'text': 'Abhi nahi bataya', 'col': 'red', 'at': 'par deputy'},
                       {'label': 'Rakesh Singh ki jagah', 'text': 'Abhi nahi bataya', 'col': 'red', 'at': 'aur rakesh'}]),
             'src': 'Source: Business Standard · Kotak Neo · Photo: RBI Mumbai, Pexels'}},
  sect(4, 'Point number four, share ने क्या किया?', 'Point number four, share ne kya kiya?', 'Share ने *क्या किया?*'),
  {'tts': 'Chart देखो। पुराने CEO के आख़िरी दिन share था six hundred eighty eight rupees पर। Eighteen December को बंद हुआ eight hundred seventy six पर। पर पूरा साल देखो, तो share अब भी करीब twelve percent नीचे है। और share सिर्फ़ CEO से नहीं, पूरे market से भी चलता है।',
   'roman': 'Chart dekho. Puraane CEO ke aakhri din share tha six hundred eighty eight rupees par. Eighteen December ko band hua eight hundred seventy six par. Par poora saal dekho, to share ab bhi kareeb twelve percent neeche hai. Aur share sirf CEO se nahi, poore market se bhi chalta hai.',
   'scene': {'type': 'tcandle', 'title': 'HDFC Bank: *8 hafte*', 'at': 'chart dekho', 'step': '4/5', 'section': SEC,
             'candles': [k('30 Oct', 692.10, 695.50, 669.20, 692.80), k('6 Nov', 694.30, 788.25, 688.60, 788.25), k('13 Nov', 797.00, 817.85, 785.95, 804.00),
                         k('20 Nov', 804.00, 850.35, 802.40, 846.00), k('27 Nov', 855.00, 871.60, 814.05, 857.25), k('4 Dec', 866.00, 875.00, 846.00, 862.10),
                         k('11 Dec', 866.85, 877.95, 848.00, 867.65), k('18 Dec', 874.55, 886.30, 858.00, 876.45)],
             'stats': [{'label': '26 Oct → 18 Dec', 'text': '+27.4%', 'col': 'green', 'at': 'eighteen december', 'sub': '₹688.05 → ₹876.45'},
                       {'label': '2026 mein ab tak', 'text': '−11.7%', 'col': 'red', 'at': 'poora saal', 'sub': '18 Dec tak'}],
             'src': 'NSE, weekly candles · Source: Yahoo Finance, Trendlyne'}},
  {'tts': 'और Rakesh Singh वाली खबर पर? Eight December को share हल्का ऊपर बंद हुआ, nine December को half percent नीचे। यानी उस खबर पर कोई बड़ी गिरावट नहीं दिखी।',
   'roman': 'Aur Rakesh Singh waali khabar par? Eight December ko share halka upar band hua, nine December ko half percent neeche. Yaani us khabar par koi badi giraavat nahi dikhi.',
   'scene': {'type': 'tcandle', 'title': 'Khabar ke *baad ke din*', 'at': 'aur rakesh', 'step': '4/5', 'section': SEC,
             'candles': [k('7', 866.85, 870.65, 859.50, 869.00), k('8', 867.90, 877.95, 867.05, 870.90), k('9', 870.50, 873.20, 860.05, 866.50), k('10', 859.30, 869.05, 854.00, 854.00),
                         k('11', 849.00, 874.00, 848.00, 867.65), k('14', 874.55, 879.90, 865.05, 875.00), k('15', 878.00, 886.30, 874.10, 874.20), k('16', 869.30, 880.60, 868.45, 879.00),
                         k('17', 872.45, 878.05, 858.00, 877.50), k('18 Dec', 875.00, 882.85, 866.95, 876.45)],
             'stats': [{'label': '8 Dec (khabar ka din)', 'text': '+0.2%', 'col': 'green', 'at': 'halka upar', 'sub': 'Close: ₹870.90'},
                       {'label': '9 Dec', 'text': '−0.5%', 'col': 'red', 'at': 'half percent', 'sub': 'Close: ₹866.50'}],
             'src': 'NSE daily, December 2026 · Source: Yahoo Finance, Twelve Data'}},
  sect(5, 'Point number five, आप पर क्या असर?', 'Point number five, aap par kya asar?', 'आप पर *क्या असर?*'),
  {'tts': 'आपने HDFC Bank का share नहीं लिया? फिर भी सुनो। अगर Nifty fifty index fund में SIP है, तो हर hundred rupees में से करीब eleven rupees इसी bank में लगे हैं। Bank Nifty में तो करीब nineteen percent!',
   'roman': 'Aapne HDFC Bank ka share nahi liya? Phir bhi suno. Agar Nifty fifty index fund mein SIP hai, to har hundred rupees mein se kareeb eleven rupees isi bank mein lage hain. Bank Nifty mein to kareeb nineteen percent!',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p14907311', 'title': 'Aapki *SIP* mein bhi HDFC', 'cy': 680, 'h': 400, 'step': '5/5', 'section': SEC,
             'stats': [{'label': '₹100 ki Nifty 50 SIP mein', 'text': '≈ ₹11', 'col': 'gold', 'at': 'eleven rupees', 'x': 285, 'y': 1080, 'w': 480, 'sub': 'Weight 11.09%'},
                       {'label': 'Bank Nifty mein hissa', 'text': '19.36%', 'col': 'gold', 'at': 'nineteen percent', 'x': 795, 'y': 1080, 'w': 480, 'sub': 'Sabse bada'}],
             'src': 'Source: NSE Indices factsheet, 30 Nov 2026 · Photo: Pexels'}},
  {'tts': 'तो investor देखे क्या? पहला, खाली जगह पर कौन आता है। दूसरा, bank की कमाई। July से September में profit nineteen thousand six hundred ten crore rupees था, five percent ज़्यादा। तीसरा, फँसे हुए loan। वो एक साल में one point two four से घटकर one point one one percent हुए।',
   'roman': 'To investor dekhe kya? Pehla, khaali jagah par kaun aata hai. Doosra, bank ki kamaai. July se September mein profit nineteen thousand six hundred ten crore rupees tha, five percent zyaada. Teesra, phanse hue loan. Wo ek saal mein one point two four se ghatkar one point one one percent hue.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p7873553', 'title': '3 cheezein *dekho*', 'cy': 680, 'h': 400, 'step': '5/5', 'section': SEC,
             'stats': [{'label': '1 · Khaali jagah', 'text': 'Kaun aayega?', 'col': 'gold', 'at': 'pehla', 'x': 540, 'y': 1010, 'w': 820},
                       {'label': '2 · Profit (Jul–Sep 2026)', 'text': '₹19,610 Cr', 'col': 'green', 'at': 'nineteen thousand', 'x': 285, 'y': 1230, 'w': 480, 'sub': '+5.2% (1 saal mein)'},
                       {'label': '3 · Phanse loan (Gross NPA)', 'text': '1.11%', 'col': 'green', 'at': 'one point one one', 'x': 795, 'y': 1230, 'w': 480, 'sub': '1 saal pehle 1.24%'}],
             'src': 'Source: Q2 FY27 results filing · Photo: Pexels'}},
  {'tts': 'सीधी बात, officer का जाना खबर है, पर company की सेहत results बताते हैं। ये सिर्फ़ जानकारी है, कोई सलाह नहीं। ये reel उस दोस्त को भेजो, जिसकी Nifty में SIP है। और comment में बताओ, CEO बदलने से आपको फ़र्क पड़ता है, हाँ या ना?',
   'roman': 'Seedhi baat, officer ka jaana khabar hai, par company ki sehat results bataate hain. Ye sirf jaankaari hai, koi salaah nahi. Ye reel us dost ko bhejo, jiski Nifty mein SIP hai. Aur comment mein bataao, CEO badalne se aapko farak padta hai, haan ya na?',
   'scene': {'type': 'vcta', 'lines': [{'text': 'सेहत *results* बताते हैं', 'y': 480, 'at': 'seedhi baat', 'size': 76, 'hi': 'amber'},
                                     {'text': 'ये reel SIP वाले दोस्त को भेजो', 'y': 640, 'at': 'ye reel', 'size': 62},
                                     {'text': 'फ़र्क पड़ता है? *हाँ / ना*', 'y': 820, 'at': 'comment', 'size': 74, 'hi': 'amber'}],
             'save': {'at': 'comment'}, 'src': 'सिर्फ़ जानकारी के लिए · निवेश सलाह नहीं'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend'}}]}
