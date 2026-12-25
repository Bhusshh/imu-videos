# STYLE v6 SAMPLE · SERIES "Rahul ka ₹1 lakh: 2026 ki kahani" · PART 1 of 4 (made 25 Dec 2026). Not for posting without approval.
# Language (user, 25 Dec 2026): dates said as "ek January" (Hindi day + English month), common English words ("saving", not "bachat"), curiosity while listening.
# Rahul is an EXAMPLE character: named only in the voice/captions, not in on-screen graphics (user, 25 Dec 2026); the Instagram caption says he is an example. Every market number is real:
# - Nifty 50 close 31 Dec 2025: 26,129.60 -- Business Standard capital-market news (31 Dec 2025); also marketcalls 2026 review, multibagg 21 Dec 2026.
# - West Asia conflict began 28 Feb 2026 -> crude up, heavy foreign selling; FPIs withdrew more than ₹1 lakh crore in March 2026;
#   Nifty close 30 Mar 2026: 22,331.40 -- HDFC Sky "Indian stock market 2026: the year in 10 charts" (19 Dec 2026).
# - Nifty 50 = index of 50 large companies listed on NSE (NSE index definition). "Correction" = fall of 10% or more (common market term).
# Maths (ILLUSTRATIVE, index level only, no dividends/costs): 1,00,000 x 22,331.40 / 26,129.60 = 85,464 (−14.54%); 30 Mar is 89 days after 1 Jan ("lagbhag 90 din").
SRC_HS = 'Source: HDFC Sky (19 Dec 2026) · Business Standard (31 Dec 2025)'
SPEC = {'slug': 'v6_series1_part1', 'tempo': 1.2, 'brand': False, 'engine': 'engine3.html', 'coverFn': 'renderCoverV6', 'style': 'v6',
 'images': [],
 'keywords': ['rahul', 'nifty', 'lakh', 'saving', 'clue', 'war', 'crude', 'march', 'correction', 'becha', 'ruka', 'part', 'follow', 'basket'],
 'cover': {'part': 'PART 1/4', 'kicker': '2026 KI KAHANI', 'big': '₹1,00,000', 'bigTo': '₹85,464', 'line1': '₹1 lakh ki *saving*', 'line2': '90 din mein *kya hua?*', 'date': 'NIFTY 2026 · REAL DATA'},
 'beats': [
  {'tts': 'Ek January twenty twenty six. Rahul ने अपनी पूरी saving, एक लाख रुपये, Nifty में invest कर दी। लगभग नब्बे दिन बाद, उसने app खोला, और number देखकर उसके हाथ काँपने लगे।',
   'roman': 'Ek January twenty twenty six. Rahul ne apni poori saving, ek lakh rupaye, Nifty mein invest kar di. Lagbhag nabbe din baad, usne app khola, aur number dekhkar uske haath kaanpne lage.',
   'cap': 'Ek January 2026. Rahul ne apni poori saving, ₹1 lakh, Nifty mein invest kar di. Lagbhag 90 din baad, usne app khola, aur number dekhkar uske haath kaanpne lage.',
   'scene': {'type': 'kpart', 'part': 'PART 1/4', 'kicker': '2026 KI KAHANI · ₹1 LAKH SAVING',
             'from': 100000, 'to': 85464, 'downAt': 'app khola', 'label': 'Ek January 2026 ko invest', 'labelTo': '30 March 2026 ko value', 'chg': '−₹14,536 in 90 din',
             'src': 'Illustrative: Nifty 50 level only · ' + SRC_HS}},
  {'tts': 'एक लाख, अब सिर्फ़ eighty five thousand four hundred sixty four।',
   'roman': 'Ek lakh, ab sirf eighty five thousand four hundred sixty four.',
   'cap': '₹1 lakh, ab sirf ₹85,464.'},
  {'tts': 'पर रुको। Rahul ने कोई risky share नहीं खरीदा था। Nifty, यानी India की fifty सबसे बड़ी companies का basket। फिर ये हुआ कैसे?',
   'roman': 'Par ruko. Rahul ne koi risky share nahi khareeda tha. Nifty, yaani India ki fifty sabse badi companies ka basket. Phir ye hua kaise?',
   'cap': 'Par ruko. Rahul ne koi risky share nahi khareeda tha. Nifty, yaani India ki 50 sabse badi companies ka basket. Phir ye hua kaise?',
   'scene': {'type': 'kdots', 'title': 'NIFTY 50 = *basket*', 'sub': 'India ki 50 sabse badi companies (NSE)', 'at': 'risky', 'upAt': 'hua kaise', 'mystery': True,
             'src': 'Nifty 50: index of 50 large companies on NSE'}},
  {'tts': 'तीन clues हैं। Clue number one, अट्ठाईस February, West Asia में war शुरू हुई। Clue number two, crude oil का price ऊपर गया। और clue number three, डरकर foreign investors ने सिर्फ़ March में, एक लाख करोड़ रुपये से ज़्यादा निकाल लिए।',
   'roman': 'Teen clues hain. Clue number one, atthaais February, West Asia mein war shuru hui. Clue number two, crude oil ka price upar gaya. Aur clue number three, darkar foreign investors ne sirf March mein, ek lakh crore rupaye se zyaada nikaal liye.',
   'cap': 'Teen clues hain. Clue #1: 28 February, West Asia mein war shuru hui. Clue #2: crude oil ka price upar gaya. Aur clue #3: darkar foreign investors ne sirf March mein, ₹1 lakh crore se zyaada nikaal liye.',
   'scene': {'type': 'kflow', 'title': '*3 clues*', 'nodes': [{'t': 'CLUE 1 · West Asia war', 's': '28 February 2026 se', 'at': 'clue number one', 'col': 'red'},
             {'t': 'CLUE 2 · Crude oil ↑', 's': 'oil ka price upar', 'at': 'clue number two', 'col': 'saff'},
             {'t': 'CLUE 3 · FPI −₹1 lakh cr+', 's': 'sirf March 2026 mein nikaale', 'at': 'clue number three', 'col': 'red'}], 'src': SRC_HS}},
  {'tts': 'Result? तीस March तक Nifty, twenty six thousand one hundred thirty से गिरकर, twenty two thousand three hundred thirty one. Fourteen point five percent down. जब price ten percent से ज़्यादा गिर जाए, market उसे correction कहता है।',
   'roman': 'Result? Tees March tak Nifty, twenty six thousand one hundred thirty se girkar, twenty two thousand three hundred thirty one. Fourteen point five percent down. Jab price ten percent se zyaada gir jaaye, market use correction kehta hai.',
   'cap': 'Result? 30 March tak Nifty, 26,130 se girkar, 22,331. 14.5% down. Jab price 10% se zyaada gir jaaye, market use correction kehta hai.',
   'scene': {'type': 'kfall', 'title': 'Nifty: *31 Dec → 30 March*', 'from': 26129.60, 'to': 22331.40, 'fromL': '31 Dec 2025', 'toL': '30 Mar 2026', 'at': 'tees march', 'pct': '−14.5%', 'pctAt': 'fourteen',
             'defAt': 'correction', 'def': 'CORRECTION = 10%+ girawat', 'src': SRC_HS}},
  {'tts': 'उसी रात Rahul के phone पर best friend का message आया: भाई, सब बेच दे, market और गिरेगा!',
   'roman': 'Usi raat Rahul ke phone par best friend ka message aaya: bhai, sab bech de, market aur girega!',
   'scene': {'type': 'kchat', 'from': 'Best friend', 'msg': 'Bhai, sab bech de!', 'msg2': 'Market aur girega', 'at': 'bhai', 'at2': 'market aur', 'title': '30 March, raat 11:48'}},
  {'tts': 'और सच कहूँ? आगे जो हुआ, वो Rahul ने सोचा भी नहीं था। Rahul ने बेचा, या रुका? और आज उसके एक लाख कितने हैं? Answer, part two में। Follow करो, वरना ये कहानी अधूरी रह जाएगी।',
   'roman': 'Aur sach kahoon? Aage jo hua, wo Rahul ne socha bhi nahi tha. Rahul ne becha, ya ruka? Aur aaj uske ek lakh kitne hain? Answer, part two mein. Follow karo, warna ye kahaani adhoori reh jaayegi.',
   'cap': 'Aur sach kahoon? Aage jo hua, wo Rahul ne socha bhi nahi tha. Rahul ne becha, ya ruka? Aur aaj uske ₹1 lakh kitne hain? Answer, Part 2 mein. Follow karo, warna ye kahaani adhoori reh jaayegi.',
   'scene': {'type': 'kcliff', 'a': 'BECHA?', 'b': 'RUKA?', 'q': 'Aaj ₹1 lakh = *₹?????*', 'qAt': 'aaj uske', 'next': 'PART 2 →', 'nextAt': 'answer', 'followAt': 'follow',
             'note': 'Sirf jaankaari · koi advice nahi', 'src': 'For information only · Not investment advice'}}]}
