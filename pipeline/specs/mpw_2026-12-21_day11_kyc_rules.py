# DAY 11 — SEBI ke naye KYC rules, 24 Dec 2026 se (21 Dec 2026) — v5 style, real photos (Pexels), English on-screen text. No advice.
# Facts (pages opened 21 Dec 2026):
# - SEBI circular HO/38/14/(25)2026-MIRSD-POD3, 25 Nov 2026 (sebi.gov.in PDF): in force 24 Dec 2026 (para 6).
#   Para 84: intermediary uploads KYC + income range, occupation, FATCA/CRS, PEP etc. to KRA within 3 working days.
#   Para 104B: mobile verification optional for the intermediary if KRA tags number as Aadhaar-seeded and verified.
#   Para 19A: name change with PAN + Aadhaar carrying the new name; no separate proof. Else marriage certificate / passport / gazette.
#   Para 89B/104C: account closure (non-MF) -> KRA told in 5 working days; KRA update/delink in 2 working days.
#   Para 89C/104D: MF zero balance 6 months -> KRA told in 5 working days, updates stop in 2 working days.
#   Para 100/101A: validated = current OR permanent address verified + PAN-Aadhaar linkage verified (plus attributes); portable.
#   Non-validated records: additional information may be asked. Para 89A: client gets option to confirm updates.
# - No re-KYC required by the circular: CalcGuru FAQ (26 Nov 2026).
# - 24.65 crore demat accounts at end-Nov 2026 (CDSL + NSDL): productgrowth.in, StartupLanes 16 Dec 2026.
# - 18 Dec closes: Nifty 25,728.55, Sensex 83,654.40 (DSIJ, Univest 21 Dec 2026).
# Photos (Pexels free licence): 7873553, 357514, 17018372, 11391947, 8382613, 36740854, 5717728, 7567443.
SEC = 'INVESTOR RULES'
CIRC = 'Source: SEBI circular, 25 Nov 2026 · Photo: Pexels'
def sect(n, tts, roman, title):
    return {'tts': tts, 'roman': roman, 'scene': {'type': 'tsect', 'n': n, 'title': title, 'step': f'{n}/5', 'section': SEC}}
def ph(img, title, n, stats, src=CIRC, fy=0.5):
    return {'type': 'tphoto', 'tsize': 62, 'img': img, 'fy': fy, 'title': title, 'cy': 680, 'h': 400, 'step': f'{n}/5', 'section': SEC, 'stats': stats, 'src': src}
def top(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 540, 'y': 1040, 'w': 820}
def lft(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 285, 'y': 1280, 'w': 480}
def rgt(label, text, col, at, sub=''): return {'label': label, 'text': text, 'col': col, 'at': at, 'sub': sub, 'x': 795, 'y': 1280, 'w': 480}
SPEC = {'slug': 'mpw_2026-12-21_day11_kyc_rules', 'tag': '', 'tempo': 1.2, 'brand': False, 'engine': 'engine2.html', 'coverFn': 'renderCoverV2',
 'images': ['p7873553.jpg', 'p357514.jpg', 'p17018372.jpg', 'p11391947.jpg', 'p8382613.jpg', 'p36740854.jpg', 'p5717728.jpg', 'p7567443.jpg'],
 'keywords': ['kyc', 'sebi', 'demat', 'mutual', 'pan', 'aadhaar', 'broker', 'validated', 'investors', 'delink'],
 'ticker': [{'t': 'New KYC rules from', 'v': '24 Dec 2026', 'up': True}, {'t': 'Demat accounts (Nov 2026)', 'v': '24.65 crore', 'up': True},
            {'t': 'Nifty 50 18 Dec', 'v': '25,728.55 (+0.27%)', 'up': True}, {'t': 'Sensex 18 Dec', 'v': '83,654.40 (+0.08%)', 'up': True}],
 'beats': [
  {'tts': 'Demat account है, या mutual fund? तो twenty four December से आपके KYC के rules बदल रहे हैं। पर tension मत लो, SEBI ने सबको दोबारा KYC करने को नहीं बोला है।',
   'roman': 'Demat account hai, ya mutual fund? To twenty four December se aapke KYC ke rules badal rahe hain. Par tension mat lo, SEBI ne sabko dobara KYC karne ko nahi bola hai.',
   'scene': {'type': 'tphoto', 'img': 'p7873553', 'title': 'New *KYC rules*', 'sub': 'For demat and mutual fund investors', 'cy': 770, 'h': 520,
             'stats': [{'label': 'SEBI rules start from', 'text': '24 Dec 2026', 'col': 'gold', 'at': 'twenty four', 'y': 1150, 'w': 820, 'x': 540},
                       {'label': 'Fresh KYC for everyone?', 'text': 'NO', 'col': 'green', 'at': 'sebi ne', 'y': 1340, 'w': 820, 'x': 540}],
             'src': CIRC}},
  {'tts': 'India में twenty four crore से ज़्यादा demat accounts हैं। और हर नए broker के पास वही form, वही details, फिर से। जैसे हर नई class में teacher पूछे, बेटा अपना introduction दो!',
   'roman': 'India mein twenty four crore se zyaada demat accounts hain. Aur har naye broker ke paas wahi form, wahi details, phir se. Jaise har nayi class mein teacher poochhe, beta apna introduction do!',
   'scene': {'type': 'tphoto', 'img': 'p357514', 'title': 'Same form, *again and again*', 'tsize': 64, 'cy': 770, 'h': 520,
             'stats': [{'label': 'Demat accounts in India', 'text': '24.65 crore', 'col': 'gold', 'at': 'twenty four crore', 'y': 1190, 'w': 820, 'x': 540, 'sub': 'End of November 2026'}],
             'src': 'Source: CDSL + NSDL data via ProductGrowth · Photo: Pexels'}},
  sect(1, 'Point number one, details एक बार, काम बार-बार।', 'Point number one, details ek baar, kaam baar-baar.', 'Fill once, *use again*'),
  {'tts': 'आपका KYC record एक agency के पास रहता है, नाम है KRA। अब broker को आपकी income range और occupation जैसी details भी, three working days में वहाँ डालनी होंगी। Example: Rahul अगले हफ्ते दूसरा demat खोले, तो नया broker ये details वहीं से ले सकता है।',
   'roman': 'Aapka KYC record ek agency ke paas rehta hai, naam hai KRA. Ab broker ko aapki income range aur occupation jaisi details bhi, three working days mein wahaan daalni hongi. Example: Rahul agle hafte doosra demat khole, to naya broker ye details wahin se le sakta hai.',
   'scene': ph('p17018372', 'One *central record*', 1, [top('KRA = KYC Registration Agency', 'Keeps your KYC record', 'gold', 'ek agency'),
             lft('Broker must upload in', '3 working days', 'red', 'three working', 'Income range, occupation...'), rgt('EXAMPLE: Rahul, 2nd demat', 'Details reused', 'green', 'example')])},
  sect(2, 'Point number two, mobile number का check।', 'Point number two, mobile number ka check.', 'Mobile *number check*'),
  {'tts': 'अगर आपका mobile number Aadhaar से linked है, और KRA के record में verified है, तो नए broker के लिए उसे फिर से verify करना optional है। Optional मतलब, broker चाहे तो OTP फिर भी माँग सकता है।',
   'roman': 'Agar aapka mobile number Aadhaar se linked hai, aur KRA ke record mein verified hai, to naye broker ke liye use phir se verify karna optional hai. Optional matlab, broker chaahe to OTP phir bhi maang sakta hai.',
   'scene': ph('p7567443', 'Verify again? *Optional*', 2, [top('Number linked to Aadhaar + verified', 'Re-check is optional', 'green', 'verified hai'),
             {'label': 'But the broker', 'text': 'Can still ask for OTP', 'col': 'gold', 'at': 'broker chaahe', 'x': 540, 'y': 1280, 'w': 820}])},
  sect(3, 'Point number three, नाम बदला है?', 'Point number three, naam badla hai?', 'Changed your *name?*'),
  {'tts': 'शादी के बाद नाम बदला? अगर PAN और Aadhaar, दोनों में नया नाम आ चुका है, तो बस इन दोनों की copy काफ़ी है। अलग से proof नहीं। और अगर वहाँ नाम update नहीं है, तो marriage certificate, passport, या gazette notification जैसा document लगेगा।',
   'roman': 'Shaadi ke baad naam badla? Agar PAN aur Aadhaar, dono mein naya naam aa chuka hai, to bas in dono ki copy kaafi hai. Alag se proof nahi. Aur agar wahaan naam update nahi hai, to marriage certificate, passport, ya gazette notification jaisa document lagega.',
   'scene': ph('p8382613', 'Name change: *less paper*', 3, [top('New name on PAN + Aadhaar', 'No extra proof', 'green', 'copy kaafi'),
             {'label': 'Not updated there yet?', 'text': 'Certificate / Gazette', 'col': 'red', 'at': 'marriage certificate', 'x': 540, 'y': 1280, 'w': 820, 'sub': 'Marriage certificate, passport or gazette'}])},
  sect(4, 'Point number four, पुराना account बंद, तो link भी बंद।', 'Point number four, puraana account band, to link bhi band.', 'Old account closed? *Link cut*'),
  {'tts': 'ये सबसे काम की बात है। आपने demat account बंद किया, तो broker को five working days में KRA को बताना होगा। फिर KRA, two working days में आपका record उस broker से अलग करेगा। और mutual fund में, six months तक zero balance रहा, तो उस fund company को भी आपके KYC updates जाना बंद।',
   'roman': 'Ye sabse kaam ki baat hai. Aapne demat account band kiya, to broker ko five working days mein KRA ko bataana hoga. Phir KRA, two working days mein aapka record us broker se alag karega. Aur mutual fund mein, six months tak zero balance raha, to us fund company ko bhi aapke KYC updates jaana band.',
   'scene': ph('p11391947', 'Your data, *more control*', 4, [dict(top('Broker tells KRA in', '5 working days', 'gold', 'five working'), x=285, w=480),
             dict(top('KRA delinks in', '2 working days', 'green', 'two working'), x=795, w=480),
             {'label': 'Mutual fund: zero balance for', 'text': '6 months = updates stop', 'col': 'red', 'at': 'six months', 'x': 540, 'y': 1280, 'w': 820}])},
  sect(5, 'Point number five, अब आप क्या check करो?', 'Point number five, ab aap kya check karo?', 'What to *check now*'),
  {'tts': 'पहला, KRA की website पर PAN डालकर अपना KYC status देखो। Validated लिखा है, तो बढ़िया, वही record हर broker के पास चलेगा। दूसरा, PAN और Aadhaar linked होने चाहिए। Validated नहीं है, तो नया broker extra details माँग सकता है।',
   'roman': 'Pehla, KRA ki website par PAN daalkar apna KYC status dekho. Validated likha hai, to badhiya, wahi record har broker ke paas chalega. Doosra, PAN aur Aadhaar linked hone chahiye. Validated nahi hai, to naya broker extra details maang sakta hai.',
   'scene': ph('p5717728', '2 things to *check*', 5, [top('1 · KYC status on KRA website', 'VALIDATED = good', 'green', 'validated likha'),
             lft('2 · PAN + Aadhaar', 'Linked?', 'gold', 'doosra'), rgt('Not validated?', 'Extra details', 'red', 'validated nahi', 'New broker may ask')], fy=0.6)},
  {'tts': 'और हाँ, कोई call या message आए, कि KYC update करो वरना account बंद, link पर click मत करना। हमेशा अपने broker की official app या website पर ही जाओ।',
   'roman': 'Aur haan, koi call ya message aaye, ki KYC update karo warna account band, link par click mat karna. Hamesha apne broker ki official app ya website par hi jaao.',
   'scene': {'type': 'tphoto', 'tsize': 62, 'img': 'p36740854', 'fy': 0.35, 'title': 'Beware of *fake KYC links*', 'cy': 720, 'h': 480, 'step': '5/5', 'section': SEC,
             'stats': [{'label': '"Update KYC or account closed"', 'text': "Don't click the link", 'col': 'red', 'at': 'link par click', 'x': 540, 'y': 1100, 'w': 820},
                       {'label': 'Always use', 'text': 'Official app / website', 'col': 'green', 'at': 'official app', 'x': 540, 'y': 1310, 'w': 820}],
             'src': 'Safety reminder · Photo: Pexels'}},
  {'tts': 'ये सिर्फ़ information है, कोई advice नहीं। ये reel उस दोस्त को भेजो, जिसका demat account है। और comment में बताओ, आपके कितने demat accounts हैं, एक या ज़्यादा?',
   'roman': 'Ye sirf information hai, koi advice nahi. Ye reel us dost ko bhejo, jiska demat account hai. Aur comment mein bataao, aapke kitne demat accounts hain, ek ya zyaada?',
   'scene': {'type': 'vcta', 'lines': [{'text': 'Rules start *24 December*', 'y': 480, 'at': 'ye sirf', 'size': 76, 'hi': 'amber'},
                                     {'text': 'Send to a friend with a demat', 'y': 640, 'at': 'ye reel', 'size': 62},
                                     {'text': 'How many demats? *1 or more*', 'y': 820, 'at': 'comment', 'size': 62, 'hi': 'amber'}],
             'save': {'at': 'comment', 'text': 'SAVE THIS'}, 'src': 'For information only · Not investment advice'}},
  {'tts': 'ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।',
   'roman': 'Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!',
   'scene': {'type': 'vend', 'tagline': 'Money · Markets · *in simple words*'}}]}
