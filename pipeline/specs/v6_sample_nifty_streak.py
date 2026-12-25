# SUPERSEDED by v6_series1_part1.py (kept as a news-style example of khook/kstreak/kjourney/kgap/kcta; its voice take was not used).
# STYLE v6 SAMPLE (not for posting without approval): "Nifty ka 10 saal ka record khatre mein" (made 25 Dec 2026, market closed for Christmas).
# Facts (pages opened 25 Dec 2026):
# - Nifty 50 close 31 Dec 2025: 26,129.60 (+190.75) -- Business Standard capital-market news 31 Dec 2025; same level in marketcalls 2026 year review
#   and multibagg (21 Dec 2026) as "the 2025 close Nifty must beat".
# - 10 straight yearly gains 2016-2025, 2026 would be the 11th -- multibagg 21 Dec 2026 ("Nifty 50 Needs 401 Points to Extend 10-Year Gain Streak"),
#   Business Today 14 Dec 2026 ("eyeing an 11th consecutive year of gains").
# - 30 Mar 2026 close 22,331.40; 30 Sep 2026 close 22,620.45; 30 Nov 2026 close 26,150.55; November 2026 +13.44%;
#   March crash tied to the West Asia conflict from 28 Feb 2026, crude up -- HDFC Sky "Indian stock market 2026: the year in 10 charts" (19 Dec 2026).
# - 24 Dec 2026 close 25,280.40 (-245.60, -0.96%) -- Free Press Journal 24 Dec 2026, NationPress 25 Dec 2026.
# - Holidays: 25 Dec only holiday left in 2026 (Outlook Business 2026 list); trading resumes Monday 28 Dec (NationPress) -> 28, 29, 30, 31 Dec = 4 sessions.
# Maths (ILLUSTRATIVE, index level only, no dividends/costs): 1,00,000 x 25,280.40/26,129.60 = 96,750; x 22,331.40/26,129.60 = 85,464;
#   gap 26,129.60 - 25,280.40 = 849.20 points = +3.36% from 25,280.40.
SRC_BS = 'Source: Business Standard, NSE data (31 Dec 2025) · FPJ (24 Dec 2026)'
SPEC = {'slug': 'v6_sample_nifty_streak', 'tempo': 1.15, 'brand': False, 'engine': 'engine3.html', 'coverFn': 'renderCoverV6', 'style': 'v6',
 'images': [],
 'keywords': ['nifty', 'record', 'lakh', 'profit', 'minus', 'crude', 'november', 'christmas', 'december', 'points', 'percent', 'follow'],
 'cover': {'kicker': 'NIFTY 2026', 'big': '₹1,00,000', 'bigTo': '₹96,750', 'line1': '10 saal ka *record*', 'line2': '*khatre* mein?', 'date': '25 DEC 2026'},
 'beats': [
  {'tts': 'January में Nifty में एक लाख लगाए थे? आज वो बचे हैं ninety six thousand seven hundred fifty रुपये।',
   'roman': 'January mein Nifty mein ek lakh lagaaye the? Aaj wo bache hain ninety six thousand seven hundred fifty rupaye.',
   'cap': 'January mein Nifty mein ₹1 lakh lagaaye the? Aaj bache hain ₹96,750.',
   'scene': {'type': 'khook', 'kicker': 'NIFTY 2026 · ₹1 LAKH TEST', 'from': 100000, 'to': 96750, 'downAt': 'aaj', 'label': '1 Jan 2026 ko lagaaye', 'labelTo': 'Aaj ki value (24 Dec close)',
             'chg': '−3.25%', 'head1': '10 saal ka *record*', 'head2': '*khatre* mein?', 'stampAt': 'khatre', 'stamp': 'KHATRE MEIN!',
             'src': 'Illustrative: Nifty 50 level only · ' + SRC_BS}},
  {'tts': 'और Nifty का दस साल पुराना record, अब ख़तरे में है।',
   'roman': 'Aur Nifty ka das saal puraana record, ab khatre mein hai.'},
  {'tts': 'Two thousand sixteen से twenty twenty five तक, Nifty ने लगातार दस साल profit दिया। हर साल ऊपर बंद हुआ।',
   'roman': 'Two thousand sixteen se twenty twenty five tak, Nifty ne lagaataar das saal profit diya. Har saal upar band hua.',
   'cap': '2016 se 2025 tak, Nifty ne lagaataar 10 saal profit diya. Har saal upar band hua.',
   'scene': {'type': 'kstreak', 'title': '10 saal, *10 baar profit*', 'from': 2016, 'n': 10, 'at': 'sixteen', 'per': 0.22, 'lastAt': 'minus',
             'last': '2026', 'lastVal': '−3.25%', 'lastSub': 'so far (24 Dec)', 'src': 'Source: multibagg (21 Dec 2026), Business Today (14 Dec 2026)'}},
  {'tts': 'पर twenty twenty six, अभी तक minus में है।',
   'roman': 'Par twenty twenty six, abhi tak minus mein hai.',
   'cap': 'Par 2026, abhi tak minus mein hai.'},
  {'tts': 'पूरा साल roller coaster रहा। West Asia में जंग, crude महंगा, और thirty March को Nifty गिरकर twenty two thousand three hundred thirty one पर। आपका एक लाख, बस eighty five thousand।',
   'roman': 'Poora saal roller coaster raha. West Asia mein jung, crude mehenga, aur thirty March ko Nifty girkar twenty two thousand three hundred thirty one par. Aapka ek lakh, bas eighty five thousand.',
   'cap': 'Poora saal roller coaster raha. West Asia mein jung, crude mehenga, aur 30 March ko Nifty girkar 22,331 par. Aapka ₹1 lakh, bas ₹85,000.',
   'scene': {'type': 'kjourney', 'title': 'Nifty 2026: *roller coaster*', 'at': 'roller',
             'points': [{'l': '31 Dec 25', 'v': 26129.60}, {'l': '30 Mar', 'v': 22331.40, 'at': 'thirty march'}, {'l': '30 Sep', 'v': 22620.45, 'at': 'phir november'},
                        {'l': '30 Nov', 'v': 26150.55, 'at': 'thirteen'}, {'l': '24 Dec', 'v': 25280.40, 'at': 'christmas'}],
             'calls': [{'i': 1, 'at': 'jung', 'text': 'West Asia war · crude ↑', 'col': 'red', 'side': 'up'},
                       {'i': 1, 'at': 'bas eighty', 'text': '₹1 lakh → ₹85,464', 'col': 'red', 'side': 'down', 'big': True},
                       {'i': 3, 'at': 'thirteen', 'text': 'November +13.44%', 'col': 'green', 'side': 'up'},
                       {'i': 4, 'at': 'christmas', 'text': '25,280 · −0.96% on 24 Dec', 'col': 'red', 'side': 'down'}],
             'ref': {'v': 26129.60, 'text': '2025 close 26,129.60'},
             'src': 'Source: HDFC Sky (19 Dec 2026), Business Standard, FPJ · ₹ figures illustrative'}},
  {'tts': 'फिर November में ज़बरदस्त वापसी, एक महीने में thirteen percent ऊपर। पर Christmas से पहले फिर गिरावट, twenty five thousand two hundred eighty।',
   'roman': 'Phir November mein zabardast vaapsi, ek mahine mein thirteen percent upar. Par Christmas se pehle phir giraavat, twenty five thousand two hundred eighty.',
   'cap': 'Phir November mein zabardast vaapsi, ek mahine mein 13% upar. Par Christmas se pehle phir giraavat, 25,280.'},
  {'tts': 'Record बचाने के लिए, thirty one December को Nifty को twenty six thousand one hundred thirty के ऊपर बंद होना होगा।',
   'roman': 'Record bachaane ke liye, thirty one December ko Nifty ko twenty six thousand one hundred thirty ke upar band hona hoga.',
   'cap': 'Record bachaane ke liye, 31 December ko Nifty ko 26,130 ke upar band hona hoga.',
   'scene': {'type': 'kgap', 'title': 'Record bachaane ka *target*', 'now': 25280.40, 'target': 26129.60, 'at': 'bachaane', 'targetAt': 'twenty six',
             'gapAt': 'eight hundred', 'gap': 849.2, 'pct': '+3.36%', 'daysAt': 'chaar', 'days': ['MON 28', 'TUE 29', 'WED 30', 'THU 31'],
             'src': 'Source: NSE holiday list via Outlook Business · NationPress (25 Dec 2026)'}},
  {'tts': 'यानी सिर्फ़ चार trading दिन, और eight hundred forty nine points की छलांग, यानी three point four percent।',
   'roman': 'Yaani sirf chaar trading din, aur eight hundred forty nine points ki chhalaang, yaani three point four percent.',
   'cap': 'Yaani sirf 4 trading din, aur 849 points ki chhalaang, yaani 3.4%.'},
  {'tts': 'बचेगा या टूटेगा, कोई नहीं जानता। ये सिर्फ़ जानकारी है, advice नहीं। Thirty one December को result यहीं बताएँगे, तो follow करो Indian Market Uncovered। और comment करो, record बचेगा या टूटेगा?',
   'roman': 'Bachega ya tootega, koi nahi jaanta. Ye sirf jaankaari hai, advice nahi. Thirty one December ko result yahin bataayenge, to follow karo Indian Market Uncovered. Aur comment karo, record bachega ya tootega?',
   'cap': 'Bachega ya tootega, koi nahi jaanta. Ye sirf jaankaari hai, advice nahi. 31 December ko result yahin bataayenge, to follow karo Indian Market Uncovered. Aur comment karo, record bachega ya tootega?',
   'scene': {'type': 'kcta', 'q1': 'Record *bachega*', 'q2': 'ya *tootega?*', 'resultAt': 'result', 'result': 'Result: 31 Dec, yahin', 'followAt': 'follow',
             'commentAt': 'comment', 'note': 'Sirf jaankaari · koi advice nahi', 'src': 'For information only · Not investment advice'}}]}
