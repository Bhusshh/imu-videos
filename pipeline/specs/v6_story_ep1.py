# STORY "Ek saal, ek lakh" · first part (made 25 Dec 2026). Files only; posting waits for Bhushan's ok.
# User rules (25 Dec 2026): animated character on screen; character names spoken only, never written on screen (captions too); no part count on the reel
# ("agle part" only); sources at the very bottom; "ek January"-style dates; common English words; real news behind each move.
# Facts (pages opened 25 Dec 2026):
# - Nifty 31 Dec 2025 close 26,129.60: Business Standard (31 Dec 2025).
# - 28 Feb 2026 US-Israel attack on Iran; Brent $72 -> over $110 in about two weeks: Trendlyne "War, oil and rate hikes: why the Nifty fell in 2026".
# - 4 Mar 2026 Iran shut the Strait of Hormuz: Upstox "2026 in review: a war, an oil shock and an AI frenzy".
# - FPIs withdrew more than ₹1 lakh crore in March 2026; Nifty close 30 Mar 2026 22,331.40: HDFC Sky (19 Dec 2026).
# - India imports heavily (HDFC Sky market report 8 Oct 2026). Correction = 10%+ fall (common term).
# Maths (ILLUSTRATIVE, index level only): ₹1,00,000 x 22,331.40/26,129.60 = ₹85,464 (−14.54%).
SRC_HS = 'Source: HDFC Sky (19 Dec 2026) · Business Standard (31 Dec 2025)'
SPEC = {'slug': 'v6_story_ep1', 'tempo': 1.25, 'brand': False, 'engine': 'engine3.html', 'coverFn': 'renderCoverV6c', 'style': 'v6',
 'images': [],
 'keywords': ['nifty', 'lakh', 'saving', 'clue', 'war', 'iran', 'crude', 'oil', 'march', 'hormuz', 'correction', 'follow', 'basket', 'india'],
 'cover': {'date': 'REAL STORY · 2026', 'tag': 'STOCK MARKET STORY', 'lines': ['War ne *₹14,536*', 'kha liye!'], 'sub': ['₹1 lakh Nifty mein lagaye the.', '90 din baad... phir kya hua?'], 'barR': 'Real Nifty data'},
 'beats': [
  {'tts': 'Ek January twenty twenty six. Rahul ने अपनी पूरी saving, एक लाख रुपये, Nifty में invest कर दी। लगभग नब्बे दिन बाद, उसने app खोला, और number देखकर उसके हाथ काँपने लगे।',
   'roman': 'Ek January twenty twenty six. Rahul ne apni poori saving, ek lakh rupaye, Nifty mein invest kar di. Lagbhag nabbe din baad, usne app khola, aur number dekhkar uske haath kaanpne lage.',
   'cap': 'Ek January 2026. Apni poori saving, ₹1 lakh, Nifty mein invest kar di. Lagbhag 90 din baad, app khola, aur number dekhkar haath kaanpne lage.',
   'scene': {'type': 'kchook', 'pill': 'NAYI KAHANI', 'kicker': '₹1 LAKH · NIFTY 2026', 'from': 100000, 'to': 85464, 'downAt': 'app khola',
             'label': 'Ek January 2026 ko invest', 'labelTo': '30 March 2026 ko value', 'chg': '−₹14,536 in 90 din', 'src': 'Illustrative: Nifty 50 level only · ' + SRC_HS}},
  {'tts': 'एक लाख, अब सिर्फ़ eighty five thousand four hundred sixty four।',
   'roman': 'Ek lakh, ab sirf eighty five thousand four hundred sixty four.', 'cap': '₹1 lakh, ab sirf ₹85,464.'},
  {'tts': 'पर रुको। Rahul ने कोई risky share नहीं खरीदा था। Nifty, यानी India की fifty सबसे बड़ी companies का basket। फिर ये हुआ कैसे? तीन clues हैं।',
   'roman': 'Par ruko. Rahul ne koi risky share nahi khareeda tha. Nifty, yaani India ki fifty sabse badi companies ka basket. Phir ye hua kaise? Teen clues hain.',
   'cap': 'Par ruko. Koi risky share nahi khareeda tha. Nifty, yaani India ki 50 sabse badi companies ka basket. Phir ye hua kaise? Teen clues hain.',
   'scene': {'type': 'kdots', 'title': 'NIFTY 50 = *basket*', 'sub': 'India ki 50 sabse badi companies (NSE)', 'at': 'par ruko', 'upAt': 'hua kaise', 'mystery': True,
             'src': 'Nifty 50: index of 50 large companies on NSE'}},
  {'tts': 'Clue number one: अट्ठाईस February. America और Israel ने Iran पर attack किया। War शुरू।',
   'roman': 'Clue number one: atthaais February. America aur Israel ne Iran par attack kiya. War shuru.',
   'cap': 'Clue #1: 28 February. America aur Israel ne Iran par attack kiya. War shuru.',
   'scene': {'type': 'kwar', 'date': 'CLUE 1 · 28 FEB 2026', 'title': 'US + Israel *attack Iran*', 'from': 'US · ISRAEL', 'at': 'america', 'warAt': 'war shuru',
             'src': 'Source: Trendlyne, "Why the Nifty fell in 2026"'}},
  {'tts': 'Clue number two: चार March को Iran ने Strait of Hormuz बंद कर दिया, दुनिया के तेल का सबसे बड़ा रास्ता। दो हफ़्ते में crude oil seventy two dollar से hundred ten dollar के पार। India अपना ज़्यादातर तेल बाहर से खरीदता है, तो ये सीधी हमारी जेब पर चोट थी।',
   'roman': 'Clue number two: chaar March ko Iran ne Strait of Hormuz band kar diya, duniya ke tel ka sabse bada raasta. Do hafte mein crude oil seventy two dollar se hundred ten dollar ke paar. India apna zyaadatar tel bahar se khareedta hai, to ye seedhi humari jeb par chot thi.',
   'cap': 'Clue #2: 4 March ko Iran ne Strait of Hormuz band kar diya, duniya ke tel ka sabse bada raasta. Do hafte mein crude oil $72 se $110 ke paar. India apna zyaadatar tel bahar se khareedta hai, to ye seedhi humari jeb par chot thi.',
   'scene': {'type': 'koil', 'date': 'CLUE 2 · 4 MAR 2026', 'title': 'Tel ka raasta *band*', 'closeAt': 'band kar diya', 'priceAt': 'do hafte', 'indiaAt': 'india apna',
             'src': 'Source: Upstox "2026 in review" · Trendlyne (Brent $72 → $110+)'}},
  {'tts': 'Clue number three: डरकर foreign investors ने सिर्फ़ March में, एक लाख करोड़ रुपये से ज़्यादा निकाल लिए।',
   'roman': 'Clue number three: darkar foreign investors ne sirf March mein, ek lakh crore rupaye se zyaada nikaal liye.',
   'cap': 'Clue #3: darkar foreign investors ne sirf March mein, ₹1 lakh crore se zyaada nikaal liye.',
   'scene': {'type': 'kmoney', 'date': 'CLUE 3 · MARCH 2026', 'title': 'Foreign paisa *bahar*', 'at': 'darkar', 'endAt': 'nikaal', 'src': SRC_HS}},
  {'tts': 'Result? तीस March तक Nifty, twenty six thousand one hundred thirty से गिरकर, twenty two thousand three hundred thirty one. Fourteen point five percent down. जब price ten percent से ज़्यादा गिर जाए, market उसे correction कहता है।',
   'roman': 'Result? Tees March tak Nifty, twenty six thousand one hundred thirty se girkar, twenty two thousand three hundred thirty one. Fourteen point five percent down. Jab price ten percent se zyaada gir jaaye, market use correction kehta hai.',
   'cap': 'Result? 30 March tak Nifty, 26,130 se girkar, 22,331. 14.5% down. Jab price 10% se zyaada gir jaaye, market use correction kehta hai.',
   'scene': {'type': 'kfall', 'title': 'Nifty: *31 Dec → 30 March*', 'from': 26129.60, 'to': 22331.40, 'fromL': '31 Dec 2025', 'toL': '30 Mar 2026', 'at': 'tees march', 'pct': '−14.5%', 'pctAt': 'fourteen',
             'defAt': 'correction', 'def': 'CORRECTION = 10%+ girawat', 'src': SRC_HS}},
  {'tts': 'उसी रात Rahul के phone पर best friend Aman का message आया: भाई, सब बेच दे, market और गिरेगा!',
   'roman': 'Usi raat Rahul ke phone par best friend Aman ka message aaya: bhai, sab bech de, market aur girega!',
   'cap': 'Usi raat phone par best friend ka message aaya: bhai, sab bech de, market aur girega!',
   'scene': {'type': 'kchat', 'from': 'Best friend', 'msg': 'Bhai, sab bech de!', 'msg2': 'Market aur girega', 'at': 'bhai', 'at2': 'market aur', 'title': '30 March, raat 11:48'}},
  {'tts': 'और सच कहूँ? आगे जो हुआ, वो Rahul ने सोचा भी नहीं था। Rahul ने बेचा, या रुका? Answer, अगले part में। Follow करो।',
   'roman': 'Aur sach kahoon? Aage jo hua, wo Rahul ne socha bhi nahi tha. Rahul ne becha, ya ruka? Answer, agle part mein. Follow karo.',
   'cap': 'Aur sach kahoon? Aage jo hua, wo socha bhi nahi tha. Becha, ya ruka? Answer, agle part mein. Follow karo.',
   'scene': {'type': 'kcliffc', 'a': 'BECHA?', 'b': 'RUKA?', 'q': 'Aage *kya hua?*', 'qAt': 'aage jo', 'next': 'AGLA PART →', 'nextAt': 'answer', 'tease': 'Becha ya ruka? Jawab agle part mein.', 'followAt': 'follow',
             'src': 'For information only · Not investment advice'}}]}
