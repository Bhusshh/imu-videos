# STYLE v6 — "kinetic story" format (PROPOSAL, 25 Dec 2026 — waiting for Bhushan's yes; the daily run still uses RUNBOOK.md on main)

Why: owner analytics on the last 15 reels (vidIQ, 25 Dec): average watch 6–10 s of 126–154 s reels, skip rate 72–90 % on the last five.
Best reels were personal-money rules and IPOs (1,500+ views), the 86 s weekly update had the most likes. Breakout Hinglish finance reels this
month open on a specific ₹ amount, IPO or person in the first second, cut fast, use big captions and end with a save/follow reason.
Frames from our own reels show why people leave: 0.5 s static poster, then a small headline over a still photo, half the screen empty,
captions at y≈1585 (under Instagram's caption and buttons), "Point number one" cards that hold 2 s of nothing.

Everything below keeps the existing rules: natural Hinglish, every figure from a source opened that day, no buy/sell/hold advice, source line,
disclaimer, @indianmarketuncovered watermark, follow line at the end.

## 1. Length and pace
- 45–60 s (narration ≈ 150–170 words, tempo 1.1). Hard max 65 s.
- New visual every 2–4 s; inside a scene something moves every ~1 s (count-up, pop, line draw, punch zoom). Cuts are 0.2 s zoom/whip.
- No section cards, no "Point number one". Max 3 points per reel; if a story needs more, it becomes a series.

## 2. Hook (0–3 s) — formulas that fit this account
Frame 1 must already read like a poster (it is the Instagram cover): big ₹ number or a named IPO/company + 2-line question. Motion starts on frame 1.
Do NOT prepend the static thumbnail any more; YouTube still gets the poster via thumbnailImageId.
1. **Viewer's wallet**: "Ek January ko ₹1 lakh lagaaye the? Aaj ₹96,750." (count-down on screen)
2. **Story cold open**: "Ek January. Rahul ne apni poori saving Nifty mein daal di…" (character = EXAMPLE, numbers real)
3. **Named IPO / company + question**: "<IPO> Monday ko khul raha hai. Apply karne se pehle ye 3 baatein."
4. **Paradox**: "Market gira, phir bhi <X> upar kyun?"
5. **Deadline**: "31 December ke baad ye ₹5,000 ka late fee."
6. **Streak / record at risk**: "Nifty ka 10 saal ka record khatre mein."
First spoken sentence ≤ 10 words. Never open on the news source, a greeting or a definition.

## 3. Story arc (45–60 s)
HOOK (0–3) → STAKE: why this hits your money (3–10) → 2–3 beats, each one idea + one visual (10–40), each beat ends on a small question
("Phir ye hua kaise?", "Clue number two…") → PAYOFF / TURN (40–50) → CTA with an open loop (50–60): "Part 2 mein", "31 Dec ko result yahin".
Curiosity tools: clues, a countdown, a choice ("becha ya ruka?"), a hidden number ("₹?????"), a message on a phone, "aage jo hua…".

## 4. Series format (Bhushan, 25 Dec 2026)
- One story over several parts, posted on consecutive days. Every part: own hook in the first 3 s that works for a new viewer (one line
  recap), education inside the story, cliffhanger in the last 5 s ending "agle part mein".
- Bhushan, 25 Dec 2026: NEVER say or show how many parts there are (no "Part 1/4", no "4-part series") on the reel.
- Bhushan, 25 Dec 2026: no character name and no "example" label in on-screen text; tell the story with an ANIMATED CHARACTER on screen
  (code-drawn, like the lib.js rig, not AI pictures). Names may be spoken (pending his answer). The Instagram caption says the character is an example.
- Market numbers, dates and events are real and sourced. No real people as characters.
- Caption first line: "PART n/4 · <series name>". Pin Part 1 on the profile; each caption names the previous part.

## 5. Look (pipeline/v6.js, engine3.html)
- Navy grid background, gold/saffron accent, green = up, red = down. Huge numbers (150–200 px) and 2-line headlines (≤ 6 words a line).
- Scenes: khook (wallet hook), kpart (series hook + character card), kstreak (year tiles), kjourney (line through real closes with
  callouts), kfall (A→B fall + %), kgap (target meter), kdots (Nifty 50 basket), kflow (cause → effect clues), kchat (phone message),
  kcliff (choice + hidden number + PART n+1), kcta (question + follow). v5 scenes (tcandle, tlogo, tphoto) still work for real charts/logos/photos.
- SAFE ZONE: key content y 280–1180; captions centred at y 1300; nothing important below y 1440 or in the right 200 px below y 1100.
- Bhushan, 25 Dec 2026: on-screen sources go at the VERY BOTTOM of the frame (small line).
- Captions: 2–3 words, 76 px, active word on a saffron pill, numbers as digits ("₹85,464", "26,130") via the beat's `cap` field.
- Real photos and logos: use when they carry information (a company in the news, a building in the news). Not required on every reel.

## 6. Voice
- ElevenLabs eleven_v4, Kuber J (SiRcvhmFJsi75EjZ1Ord), one take; audio tags only at turns: [dramatic] at the hook, [curious] at the
  question, [suspenseful] before the cliffhanger.
- Dates spoken "ek January", "atthaais February", "tees March" (Hindi day + English month). Common English words people say:
  saving, invest, price, war, down, basket, result, interest rate (never "bachat", "byaaj dar"). Big figures in English
  ("eighty five thousand four hundred sixty four").

## 7. Topic priority
1. IPOs opening/listing this week (named, with dates and price band from the exchange/RHP; no GMP numbers, no apply/avoid calls).
2. Rules and deadlines that touch the viewer's own money (SEBI/NSE/RBI/Income Tax rules, ITR dates, MF rules, KYC).
3. Big market moves explained through the viewer's wallet (₹1 lakh test, SIP value, sector the viewer may hold).
4. Series stories (one a month): a real market episode told through an example character.
Macro (CPI, Fed, crude) only as the cause inside a wallet story, never as the topic.

## 8. Caption and CTA
- Instagram caption line 1 = the hook (with the ₹ number), line 2 = "PART n/4 · …" or "Save karo", 3–4 short lines, one question
  ("Rahul ko kya karna chahiye tha?"), Sources, disclaimer, 8–10 hashtags.
- One ask on screen: follow (series / open loop) OR save (rules, checklists). Comment question allowed as text.
- End card ≤ 2 s; no long brand card.

## 9. Quality gate for v6 (replaces the v5 photo rules for v6 reels)
[ ] Frame 1 readable as a cover; hook ≤ 3 s; total 45–65 s
[ ] Every figure sourced today (spec header lists source + date); illustrative maths labelled
[ ] Nothing important outside the safe zone; captions not overlapping content
[ ] Stills sheet checked; no tofu glyphs (₹ ▲ ▼ → render)
[ ] No advice wording; "koi advice nahi" said or shown; disclaimer in captions
