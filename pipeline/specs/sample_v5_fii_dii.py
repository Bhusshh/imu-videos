# v5 "market terminal + realistic photos + real-data charts" SAMPLE (user asked 12 Dec 2026, reference style: @FinFactsWithManoj DgNO5JWMcap — not copied).
# Data: Univest blog (published 9 Dec 2026, upd. 10 Dec) — NSE cash market FII/DII net, 1 Jan–26 Oct 2026; record SIP Rs 32,490 cr Sep 2026.
# Ticker: Nifty 25,963.35 close 9 Dec 2026 (Angel One); USD/INR 92.54 on 8 Dec 2026 (Deccan Herald/PTI); FII/DII 8 Dec 2026 (Univest).
D = [("Jan", 41435, 69221), ("Feb", 6641, 38423), ("Mar", 122540, 142960), ("Apr", 70135, 51064), ("May", 55963, 82669),
     ("Jun", 49029, 85800), ("Jul", 5779, 35099), ("Aug", 7532, 58268), ("Sep", 44013, 76030), ("Oct*", 52927, 61719)]
SRC = "Source: NSE cash data via Univest (9 Dec 2026) · Oct = 1–26 Oct"
SPEC = {
 "slug": "sample_v5_fii_dii", "tag": "", "tempo": 1.12, "brand": False, "engine": "engine2.html", "coverFn": "renderCoverV2",
 "images": ["bse.jpg", "sebi.jpg"],
 "ticker": [{"t": "NIFTY 50 (9 Dec)", "v": "25,963.35", "up": True}, {"t": "USD/INR (8 Dec)", "v": "92.54", "up": True},
            {"t": "FII (8 Dec)", "v": "-₹10,230 Cr", "up": False}, {"t": "DII (8 Dec)", "v": "+₹14,879 Cr", "up": True},
            {"t": "SIP (Sep 2026)", "v": "₹32,490 Cr", "up": True}],
 "cover": {"col": "vred", "lines": [{"text": "SAMPLE", "y": 600, "size": 100}]},
 "keywords": ["fii", "dii", "sip", "lakh", "crore", "record"],
 "beats": [
  {"tts": "Foreign investors ने इस साल, Indian market से four point five lakh crore रुपये निकाल लिए।",
   "roman": "Foreign investors ne is saal Indian market se four point five lakh crore rupaye nikaal liye.",
   "scene": {"type": "tphoto", "img": "bse", "title": "Videshi investors ne *nikale*", "sub": "Jan – Oct 2026, NSE cash market · Photo: BSE (CC BY 2.0)", "cy": 790, "h": 560,
             "stats": [{"label": "FII net selling", "num": 4.56, "dec": 2, "pre": "-₹", "unit": " L Cr", "col": "red", "at": "four point"}], "src": SRC}},
  {"tts": "फिर भी market डूबा क्यों नहीं? क्योंकि आपने बचाया!",
   "roman": "Phir bhi market dooba kyun nahi? Kyunki aapne bachaya!",
   "scene": {"type": "tphoto", "img": "bse", "title": "Phir bhi market *kyun nahi dooba?*", "cy": 820, "h": 640, "pan": 1,
             "stamp": {"text": "AAPNE *BACHAYA!*", "at": "aapne", "col": "green", "y": 1240}, "src": "Photo: BSE, Mumbai · Niyantha Shekhar, CC BY 2.0 (Wikimedia)"}},
  {"tts": "January से October तक, हर महीने foreign investors ने बेचा, और Indian funds ने उससे ज़्यादा खरीदा। Total, seven lakh crore!",
   "roman": "January se October tak, har mahine foreign investors ne becha, aur Indian funds ne usse zyaada khareeda. Total, seven lakh crore!",
   "scene": {"type": "tbars", "title": "Har mahine: *FII vs DII* (₹ Cr)", "at": "january", "per": 0.22, "scale": 0.0021, "mid": 880,
             "data": [{"m": m, "neg": n, "pos": p} for m, n, p in D],
             "posLabel": "DII ne khareeda", "negLabel": "FII ne becha",
             "totals": {"at": "total", "neg": 4.56, "pos": 7.01, "negLabel": "FII total", "posLabel": "DII total"}, "src": SRC}},
  {"tts": "और ये पैसा आया आपकी SIP से। September में SIP का record आया, thirty two thousand crore!",
   "roman": "Aur ye paisa aaya aapki SIP se. September mein SIP ka record aaya, thirty two thousand crore!",
   "scene": {"type": "tphoto", "img": "sebi", "title": "Asli hero: *aapki SIP*", "cy": 800, "h": 600,
             "stats": [{"label": "Record monthly SIP · Sep 2026", "num": 32490, "pre": "₹", "unit": " Cr", "col": "green", "at": "thirty", "sub": "Sep 2025: ₹29,361 Cr"}],
             "src": "Data: Univest (9 Dec 2026) · Photo: SEBI Bhavan, Jimmy vikas, CC BY-SA 3.0"}},
  {"tts": "ऐसे ही market updates के लिए, follow करो, Indian Market Uncovered।",
   "roman": "Aise hi market updates ke liye, follow karo, Indian Market Uncovered!",
   "scene": {"type": "vend"}},
 ],
}
